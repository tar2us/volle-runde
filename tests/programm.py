"""Startet das fertige Programm oder server.py und prüft, ob jede Datei der Show ankommt und die Handyleitung steht:
python tests/programm.py <Programmdatei>"""
import os, socket, subprocess, sys, time, urllib.request

PORT = 8097
SHOW = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'show')


# Die Zahl statt «localhost»: Windows versucht es dort zuerst über IPv6 und verliert zwei Sekunden pro Datei
def hole(pfad):
    with urllib.request.urlopen(f'http://127.0.0.1:{PORT}{pfad}', timeout=5) as r:
        return r.read()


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
    print(f'Programm läuft: {len(alle)} Dateien und Handyverbindung in Ordnung.')
finally:
    # Das Programm besteht aus Starter und eigentlichem Server, unter Windows beide beenden
    if os.name == 'nt':
        subprocess.run(['taskkill', '/F', '/T', '/PID', str(p.pid)], capture_output=True)
    else:
        p.terminate()
