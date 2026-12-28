"""Startet das fertige Programm oder server.py und prüft, ob jede Datei der Show ankommt und die Handyleitung steht:
python tests/programm.py <Programmdatei>"""
import json, os, socket, subprocess, sys, time, urllib.error, urllib.parse, urllib.request

PORT = 8097
SHOW = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'show')


# Die Zahl statt «localhost»: Windows versucht es dort zuerst über IPv6 und verliert zwei Sekunden pro Datei
def hole(pfad):
    with urllib.request.urlopen(f'http://127.0.0.1:{PORT}{pfad}', timeout=5) as r:
        return r.read()


def frage(pfad, kopf=None, art='GET'):
    """Wie hole(), liefert aber auch bei Fehlern den Status statt einer Ausnahme"""
    try:
        with urllib.request.urlopen(urllib.request.Request(f'http://127.0.0.1:{PORT}{pfad}', headers=kopf or {}, method=art), timeout=5) as r:
            return r.status, r.headers, r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.headers, e.read()


def musik():
    """Eigene Musik: Ordner neben dem Programm, Liste, Bereiche, und kein Weg hinaus"""
    liste = json.loads(hole('/musik'))
    ordner = os.path.join(os.path.dirname(ziel), 'Musik')
    assert liste['da'] and os.path.isdir(ordner) and os.path.samefile(liste['pfad'], ordner), f'Musikordner fehlt neben dem Programm: {liste}'
    name = 'Prüf & Co - 100% Test #1.wav'
    datei, inhalt = os.path.join(ordner, name), bytes(range(256)) * 40
    try:
        with open(datei, 'wb') as f:
            f.write(inhalt)
        songs = json.loads(hole('/musik'))['songs']
        d = [s['d'] for s in songs if s['g'] == len(inhalt) and s['d'].endswith('Test #1.wav')]
        assert d, f'Testsong fehlt in der Liste: {songs[:5]}'
        weg = '/musik/' + urllib.parse.quote(d[0])
        st, k, b = frage(weg)
        assert st == 200 and b == inhalt and k['Content-Type'] == 'audio/wav' and k['Accept-Ranges'] == 'bytes', 'Song kommt nicht ganz an'
        for bereich, soll in (('bytes=0-1', inhalt[:2]), ('bytes=100-', inhalt[100:]), ('bytes=-50', inhalt[-50:]), ('bytes=5-999999', inhalt[5:])):
            st, k, b = frage(weg, {'Range': bereich})
            assert st == 206 and b == soll and k['Content-Range'].endswith(f'/{len(inhalt)}'), f'Bereich {bereich} stimmt nicht'
        assert frage(weg, {'Range': 'bytes=999999-'})[0] == 416, 'Bereich hinter dem Ende'
        assert frage(weg, art='HEAD')[2] == b'', 'HEAD liefert Inhalt'
        for boese in ('/musik/../server.py', '/musik/..%2Fserver.py', '/musik/..%5Cserver.py', '/musik/%2Fetc%2Fpasswd', '/musik/So%20gehts.txt', '/musik/', '/musik/C%3A%5CWindows%5Cwin.ini'):
            assert frage(boese)[0] == 404, f'{boese} ist erreichbar'
        for kopf in ({'Host': f'192.168.1.5:{PORT}'}, {'Host': 'boese.example'}, {'Origin': 'http://boese.example'}, {'Sec-Fetch-Site': 'cross-site'}):
            assert frage(weg, kopf)[0] == 403 and frage('/musik', kopf)[0] == 403, f'Musik ist erreichbar mit {kopf}'
        assert frage('/musik/oeffnen', art='POST')[0] == 403, 'Ordner öffnen geht ohne Herkunft'
        assert frage('/musik/oeffnen', {'Origin': 'http://boese.example'}, 'POST')[0] == 403, 'Fremde Seite öffnet den Ordner'
    finally:
        if os.path.exists(datei):
            os.remove(datei)


ziel = os.path.abspath(sys.argv[1])
p = subprocess.Popen([*([sys.executable] if ziel.endswith('.py') else []), ziel, '--still'], env={**os.environ, 'PORT': str(PORT)})
try:
    for _ in range(80):
        if p.poll() is not None:
            sys.exit(f'Programm hat sich beendet, Code {p.returncode}')
        try:
            start = hole('/')
            break
        except OSError:
            time.sleep(.5)
    else:
        sys.exit('Programm antwortet nicht')
    assert b'start.js' in start, 'Startseite fehlt'
    assert b'telefon.js' in hole('/handy'), 'Handyseite fehlt'
    # Jede Datei einzeln, ohne feste Namen: Fotos, Looks, Schriften und Fragen kommen und gehen
    alle = [os.path.relpath(os.path.join(o, d), SHOW).replace(os.sep, '/') for o, _, l in os.walk(SHOW) for d in l if not d.startswith('.')]
    fehlt = []
    for name in alle:
        try:
            with open(os.path.join(SHOW, name), 'rb') as f:
                if hole('/' + name) != f.read():
                    fehlt.append(name + ' (anderer Inhalt)')
        except OSError as e:
            fehlt.append(f'{name} ({e})')
    assert len(alle) > 200 and not fehlt, f'{len(fehlt)} von {len(alle)} Dateien fehlen: {fehlt[:8]}'
    with socket.create_connection(('127.0.0.1', PORT), 5) as s:
        s.sendall(f'GET /ws/handy HTTP/1.1\r\nHost: localhost:{PORT}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode())
        assert b' 101 ' in s.recv(300).split(b'\r\n')[0], 'WebSocket geht nicht'
    musik()
    print(f'Programm läuft: {len(alle)} Dateien, Handyverbindung und eigene Musik in Ordnung.')
finally:
    # Das Programm besteht aus Starter und eigentlichem Server, unter Windows beide beenden
    if os.name == 'nt':
        subprocess.run(['taskkill', '/F', '/T', '/PID', str(p.pid)], capture_output=True)
    else:
        p.terminate()
