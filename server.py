#!/usr/bin/env python3
"""Volle Runde: kleiner Server für den Spieleabend im eigenen WLAN.
Braucht nur Python 3.8 oder neuer, keine Zusatzpakete, kein Internet.
Der PC zeigt die Show, die Handys verbinden sich mit derselben Adresse.
Alles bleibt im WLAN. Beenden: dieses Fenster schliessen oder Ctrl+C."""
import base64, hashlib, json, os, queue, re, socket, struct, subprocess, sys, threading, urllib.parse, urllib.request, webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ORDNER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'show')
TYP = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.woff2': 'font/woff2'}
# Eigene Musik für den Ohrwurm: liegt neben dem Programm, damit man den Ordner auch findet
MUSIK = os.path.join(os.path.dirname(os.path.abspath(sys.executable if getattr(sys, 'frozen', False) else __file__)), 'Musik')
MTYP = {'.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.wav': 'audio/wav'}
MHILFE = '''Hier kommen eure eigenen Songs hinein.

1. Musikdateien (mp3, m4a, ogg oder wav) in diesen Ordner kopieren, direkt und ohne Unterordner.
2. Am besten so benennen: Interpret - Titel.mp3
3. Fertig. Der Ohrwurm spielt ab jetzt auch eure Songs.

Songs aus Spotify, Apple Music und Co. gehen nicht, die sind geschützt.
Eure Musik bleibt auf diesem PC. Diese Datei könnt ihr löschen.
'''
MAXI = 200_000          # grösste erlaubte Nachricht in Bytes
STILLE = 14             # Sekunden ohne Lebenszeichen, dann gilt ein Gerät als weg
sperre = threading.RLock()
pult = None             # Verbindung der Show auf dem PC
handys = {}             # id -> Verbindung
zaehler = 0
# Kennung dieser Installation: So merkt ein zweiter Start, dass dieselbe Show schon läuft
STAND = hashlib.sha1((sys.executable if getattr(sys, 'frozen', False) else ORDNER).encode('utf-8', 'replace')).hexdigest()[:12]


def adressen():
    """Adressen dieses PCs im Heimnetz, die wahrscheinlichste zuerst."""
    gef = []
    for ziel in ('192.168.1.1', '10.0.0.1', '172.16.0.1', '8.8.8.8'):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
                s.connect((ziel, 9))        # verschickt nichts, fragt nur den Weg ab
                gef.append(s.getsockname()[0])
        except OSError:
            pass
    try:
        gef += socket.gethostbyname_ex(socket.gethostname())[2]
    except OSError:
        pass
    ein = [a for a in dict.fromkeys(gef) if not a.startswith(('127.', '169.254.', '0.'))]
    return sorted(ein, key=lambda a: 0 if a.startswith('192.168.') else 1 if a.startswith('10.') else 2)


def musikordner():
    """Legt den Ordner an, falls er fehlt. Geht das nicht, läuft die Show einfach ohne eigene Musik"""
    try:
        os.mkdir(MUSIK)
        with open(os.path.join(MUSIK, 'So gehts.txt'), 'w', encoding='utf-8-sig', newline='\r\n') as f:
            f.write(MHILFE)
    except OSError:
        pass
    return os.path.isdir(MUSIK)


def musikliste():
    """Was im Ordner liegt: spielbare Songs, andere Dateien und wie viele Unterordner"""
    songs, anders, ordner = [], [], 0
    try:
        with os.scandir(MUSIK) as alle:
            for e in alle:
                # Verknüpfungen könnten aus dem Ordner hinausführen
                if e.name.startswith('.') or e.is_symlink():
                    continue
                if e.is_dir():
                    ordner += 1
                    continue
                endung = os.path.splitext(e.name)[1].lower()
                if endung in MTYP and e.is_file():
                    songs.append({'d': e.name, 'g': e.stat().st_size})
                elif endung not in ('.txt', '.jpg', '.jpeg', '.png', '.ini', '.db', '.m3u', '.m3u8', '.nfo'):
                    anders.append(e.name)
    except OSError:
        pass
    songs.sort(key=lambda x: x['d'].lower())
    return {'pfad': MUSIK, 'da': os.path.isdir(MUSIK), 'songs': songs, 'anders': sorted(anders)[:50], 'ordner': ordner}


class Leitung:
    """Eine WebSocket-Verbindung. Gesendet wird in einem eigenen Thread, damit ein totes Handy niemanden aufhält"""
    def __init__(self, sock, lesen):
        self.sock, self.lesen, self.offen, self.post = sock, lesen, True, queue.Queue(400)
        threading.Thread(target=self._schreiber, daemon=True).start()

    def _genau(self, n):
        d = self.lesen.read(n)
        if d is None or len(d) < n:
            raise ConnectionError
        return d

    def empfang(self):
        """Nächste Textnachricht oder None am Ende"""
        teile = b''
        while True:
            a, b = self._genau(2)
            fin, op, n = a & 128, a & 15, b & 127
            if n == 126:
                n = struct.unpack('>H', self._genau(2))[0]
            elif n == 127:
                n = struct.unpack('>Q', self._genau(8))[0]
            if not b & 128 or n + len(teile) > MAXI:
                return None
            maske, d = self._genau(4), self._genau(n)
            d = bytes(x ^ maske[i & 3] for i, x in enumerate(d))
            if op == 8:
                return None
            if op == 9:
                self._einwerfen(10, d)
                continue
            if op in (0, 1):
                teile += d
                if fin:
                    return teile.decode('utf-8', 'replace')

    def _rahmen(self, op, d):
        n = len(d)
        kopf = bytes([128 | op]) + (bytes([n]) if n < 126 else b'\x7e' + struct.pack('>H', n) if n < 65536 else b'\x7f' + struct.pack('>Q', n))
        self.sock.sendall(kopf + d)

    def _schreiber(self):
        try:
            while True:
                brief = self.post.get()
                if brief is None:
                    break
                self._rahmen(*brief)
        except OSError:
            pass
        self._trennen()

    def _einwerfen(self, op, d):
        try:
            self.post.put_nowait((op, d))
        except queue.Full:          # nimmt schon lange nichts mehr an
            self._trennen()

    def senden(self, obj):
        # Halbe Emojis kommen vor, wenn Text gekürzt wird. Als \u-Schreibweise verschickt stören sie nicht
        self._einwerfen(1, obj.encode('utf-8', 'replace') if isinstance(obj, str) else json.dumps(obj).encode())

    def _trennen(self):
        self.offen = False
        try:
            self.sock.shutdown(socket.SHUT_RDWR)
        except OSError:
            pass

    def zu(self):
        """Schickt noch alles ab, was wartet, und trennt dann"""
        self.offen = False
        try:
            self.post.put_nowait(None)
        except queue.Full:
            self._trennen()


class Anfrage(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = STILLE
    disable_nagle_algorithm = True  # Antworten sofort senden, sonst warten Bilder unnötig

    def log_message(self, *a):
        pass

    def lokal(self):
        """Nur der PC selbst darf die Show steuern"""
        name = (self.headers.get('Host') or '').rsplit(':', 1)[0]
        return self.client_address[0] == '127.0.0.1' and name in ('localhost', '127.0.0.1')

    def eigene(self):
        """Musik gibt es nur für die Show auf diesem PC, nicht für Handys und nicht für fremde Webseiten im selben Browser"""
        her = self.headers.get('Origin')
        return self.lokal() and self.headers.get('Sec-Fetch-Site', 'none') in ('none', 'same-origin') and (not her or her.split('//')[-1] == self.headers.get('Host'))

    def musik(self, pfad):
        if not self.eigene():
            return self.antwort(403, 'text/plain; charset=utf-8', b'Nicht erlaubt')
        if pfad == '/musik':
            musikordner()
            return self.antwort(200, 'application/json', json.dumps(musikliste()).encode())
        name = urllib.parse.unquote(pfad[len('/musik/'):], errors='replace')
        # Nur was wirklich in der Liste steht. So führt kein Name aus dem Ordner hinaus
        if not any(x['d'] == name for x in musikliste()['songs']):
            return self.antwort(404, 'text/plain; charset=utf-8', b'Nicht gefunden')
        try:
            f = open(os.path.join(MUSIK, name), 'rb')
        except OSError:
            return self.antwort(404, 'text/plain; charset=utf-8', b'Nicht lesbar')
        with f:
            gross = os.fstat(f.fileno()).st_size
            von, bis, status = 0, gross - 1, 200
            m = re.fullmatch(r'bytes=(\d{0,18})-(\d{0,18})', (self.headers.get('Range') or '').strip())
            if m and (m[1] or m[2]):
                status = 206
                if m[1]:
                    von, bis = int(m[1]), min(int(m[2]) if m[2] else bis, bis)
                else:               # die letzten n Bytes
                    von = max(0, gross - int(m[2]))
                if von > bis:
                    self.send_response(416)
                    self.send_header('Content-Range', f'bytes */{gross}')
                    self.send_header('Content-Length', '0')
                    self.end_headers()
                    return
            self.send_response(status)
            self.send_header('Content-Type', MTYP[os.path.splitext(name)[1].lower()])
            self.send_header('Content-Length', str(bis - von + 1))
            self.send_header('Accept-Ranges', 'bytes')
            self.send_header('Cache-Control', 'no-store')
            if status == 206:
                self.send_header('Content-Range', f'bytes {von}-{bis}/{gross}')
            self.end_headers()
            if self.command == 'HEAD':
                return
            f.seek(von)
            rest = bis - von + 1
            while rest > 0:
                d = f.read(min(65536, rest))
                if not d:           # Datei wurde inzwischen kürzer
                    self.close_connection = True
                    return
                self.wfile.write(d)
                rest -= len(d)

    def do_POST(self):
        self.close_connection = True    # Ein mitgeschickter Text wird nicht gelesen
        # Öffnet den Musikordner auf diesem PC. Der Pfad steht fest, von aussen kommt nichts dazu
        if self.path != '/musik/oeffnen' or not self.eigene() or not self.headers.get('Origin'):
            return self.antwort(403, 'text/plain; charset=utf-8', b'Nicht erlaubt')
        ok = musikordner()
        if ok:
            try:
                if os.name == 'nt':
                    os.startfile(MUSIK)
                else:
                    subprocess.Popen(['open' if sys.platform == 'darwin' else 'xdg-open', MUSIK], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            except OSError:
                ok = False
        self.antwort(200, 'application/json', json.dumps({'ok': ok}).encode())

    def antwort(self, status, typ, d):
        marke = None
        if typ in ('image/webp', 'font/woff2') and status == 200:   # Bilder darf der Browser behalten, er fragt nur nach, ob sie noch stimmen
            marke = '"' + hashlib.sha1(d).hexdigest()[:16] + '"'
            if self.headers.get('If-None-Match') == marke:
                status, d = 304, b''
        self.send_response(status)
        self.send_header('Content-Type', typ)
        self.send_header('Content-Length', str(len(d)))
        self.send_header('Cache-Control', 'no-cache' if marke else 'no-store')
        if marke:
            self.send_header('ETag', marke)
        self.end_headers()
        if self.command != 'HEAD':
            self.wfile.write(d)

    def do_GET(self):
        pfad = self.path.split('?')[0]
        if pfad in ('/ws/show', '/ws/handy'):
            return self.leitung(pfad == '/ws/show')
        if pfad == '/musik' or pfad.startswith('/musik/'):
            return self.musik(pfad)
        if pfad == '/info':
            return self.antwort(200, 'application/json', json.dumps({'adressen': adressen(), 'port': self.server.server_port, 'stand': STAND}).encode())
        name = {'/': 'index.html' if self.lokal() else 'handy.html', '/handy': 'handy.html'}.get(pfad, pfad.lstrip('/'))
        endung = os.path.splitext(name)[1]
        # Fotos, Looks und Fragenpakete liegen in je einem eigenen Ordner, tiefer geht es nicht
        ordner, _, rest = name.partition('/')
        voll = os.path.join(ORDNER, name)
        if rest and {'bilder': '.webp', 'looks': '.webp', 'fragen': '.js', 'schriften': '.woff2'}.get(ordner) == endung:
            voll, name = os.path.join(ORDNER, ordner, rest), rest
        if '/' in name or '\\' in name or ':' in name or endung not in TYP or not os.path.isfile(voll):
            return self.antwort(404, 'text/plain; charset=utf-8', b'Nicht gefunden')
        with open(voll, 'rb') as f:
            self.antwort(200, TYP[endung], f.read())

    do_HEAD = do_GET

    def leitung(self, show):
        global pult, zaehler
        key, her = self.headers.get('Sec-WebSocket-Key'), self.headers.get('Origin')
        fremd = her and her.split('//')[-1] != self.headers.get('Host')
        if not key or fremd or (show and not self.lokal()):
            return self.antwort(403, 'text/plain; charset=utf-8', b'Nicht erlaubt')
        self.send_response(101)
        self.send_header('Upgrade', 'websocket')
        self.send_header('Connection', 'Upgrade')
        self.send_header('Sec-WebSocket-Accept', base64.b64encode(hashlib.sha1((key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').encode()).digest()).decode())
        self.end_headers()
        self.wfile.flush()
        self.close_connection = True
        self.connection.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
        if show:                    # im Hintergrund meldet sich das Fenster nur einmal pro Minute
            self.connection.settimeout(300)
        l = Leitung(self.connection, self.rfile)
        with sperre:
            if show:
                alt, pult = pult, l
                if alt:
                    alt.senden({'ev': 'ersetzt'})
                    alt.zu()
                for i in handys:
                    l.senden({'id': i, 'ev': 'da'})
            else:
                if len(handys) >= 60:
                    return
                zaehler += 1
                ich = zaehler
                handys[ich] = l
                if pult:
                    pult.senden({'id': ich, 'ev': 'da'})
        try:
            while l.offen:
                t = l.empfang()
                if t is None:
                    break
                if t == 'p':            # Lebenszeichen
                    l.senden('p' if show or pult else 'x')
                    continue
                m = json.loads(t)
                if show:
                    z = handys.get(m.get('an'))
                    if z:
                        z.senden(m.get('m'))
                elif pult:
                    pult.senden({'id': ich, 'm': m})
        except (OSError, ValueError, AttributeError, TypeError):
            pass
        finally:
            l.zu()
            with sperre:
                if show:
                    if pult is l:
                        pult = None
                else:
                    handys.pop(ich, None)
                    if pult:
                        pult.senden({'id': ich, 'ev': 'weg'})


class Server(ThreadingHTTPServer):
    daemon_threads = True
    request_queue_size = 64         # nach einem WLAN-Aussetzer melden sich alle Handys gleichzeitig
    allow_reuse_address = os.name != 'nt'   # unter Windows sonst zwei Server auf einem Port

    def handle_error(self, *a):
        pass


def schon_offen():
    """Läuft diese Show schon? Ein zweiter Server hätte eine andere Adresse, und der Spielstand wäre scheinbar weg"""
    for port in range(8080, 8084):
        try:
            with urllib.request.urlopen(f'http://127.0.0.1:{port}/info', timeout=.4) as r:
                if json.loads(r.read()).get('stand') == STAND:
                    return port
        except (OSError, ValueError, AttributeError):
            pass
    return None


def main():
    if '--still' not in sys.argv and 'PORT' not in os.environ:
        port = schon_offen()
        if port:
            print('\n  Volle Runde laeuft schon. Das Fenster im Browser oeffnet sich.\n', flush=True)
            webbrowser.open(f'http://localhost:{port}')
            return
    for port in range(int(os.environ.get('PORT', 8080)), 8100):
        try:
            srv = Server(('0.0.0.0', port), Anfrage)
            break
        except OSError:
            continue
    else:
        if getattr(sys, 'frozen', False):       # als fertiges Programm ginge das Fenster sonst sofort zu
            input('Kein freier Port gefunden. Bitte den PC neu starten. Enter schliesst das Fenster.')
        sys.exit('Kein freier Port gefunden. Bitte den PC neu starten.')
    musikordner()
    print('\n  VOLLE RUNDE laeuft.\n')
    print(f'  Auf diesem PC:   http://localhost:{port}')
    for a in adressen()[:3]:
        print(f'  Auf den Handys:  http://{a}:{port}')
    print('\n  Dieses Fenster offen lassen. Schliessen beendet die Show.\n', flush=True)
    if '--still' not in sys.argv:
        threading.Timer(.6, webbrowser.open, [f'http://localhost:{port}']).start()
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
