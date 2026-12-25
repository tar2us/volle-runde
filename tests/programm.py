"""Startet das fertige Programm und prüft Seiten, Foto und WebSocket: python tests/programm.py <Programmdatei>"""
import os, socket, subprocess, sys, time, urllib.request

PORT = 8097


def hole(pfad):
    with urllib.request.urlopen(f'http://localhost:{PORT}{pfad}', timeout=5) as r:
        return r.read()


p = subprocess.Popen([os.path.abspath(sys.argv[1]), '--still'], env={**os.environ, 'PORT': str(PORT)})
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
    assert hole('/bilder/matterhorn.webp')[8:12] == b'WEBP', 'Foto fehlt'
    assert hole('/looks/studio-symbole.webp')[8:12] == b'WEBP', 'Look fehlt'
    assert hole('/schriften/besley.woff2')[:4] == b'wOF2', 'Schrift fehlt'
    assert b'const THEMEN' in hole('/fragen/themen.js') and b"fragen('quiz'" in hole('/fragen/schweiz.js'), 'Fragenpakete fehlen'
    with socket.create_connection(('localhost', PORT), 5) as s:
        s.sendall(f'GET /ws/handy HTTP/1.1\r\nHost: localhost:{PORT}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode())
        assert b' 101 ' in s.recv(300).split(b'\r\n')[0], 'WebSocket geht nicht'
    print('Programm läuft: Seiten, Foto und Handyverbindung in Ordnung.')
finally:
    # Das Programm besteht aus Starter und eigentlichem Server, unter Windows beide beenden
    if os.name == 'nt':
        subprocess.run(['taskkill', '/F', '/T', '/PID', str(p.pid)], capture_output=True)
    else:
        p.terminate()
