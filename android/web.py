# python3 android/web.py N : compila juego/ en web/ con la versión N y su lista.txt (sha256 por archivo)
import sys, subprocess, hashlib, os, re, shutil
v = int(sys.argv[1]); R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'; A = R + 'web/'; S = R + 'juego/'; H = os.environ.get('HERR', '/home/claude/apk')
JS = ['sim', 'art', 'textos', 'sonido', 'ui']; os.makedirs(A + 'fonts', exist_ok=True)
for f in JS: subprocess.run(['npx', 'esbuild', S + f + '.js', '--target=chrome74', '--charset=utf8', '--outfile=' + A + f + '.js', '--allow-overwrite', '--log-level=error'], check=True, cwd=H)
F = [('Chango', 400, 'chango'), ('Barlow', 500, 'barlow'), ('Barlow', 700, 'barlow'), ('Barlow', 800, 'barlow')]; css = ''
for n, w, d in F: a = f'{d}-latin-{w}-normal.woff2'; shutil.copy(f'{H}/node_modules/@fontsource/{d}/files/{a}', A + 'fonts/' + a); css += f"@font-face{{font-family:{n};font-weight:{w};src:url(fonts/{a})}}"
b = open(S + 'index.html').read(); b, n = re.subn(r'<link rel="stylesheet" href="https://fonts[^>]*>', lambda m: f'<style>{css}</style>', b); assert n == 1
b = re.sub(r'(?<![-\w])inset:0(?=[;}])', 'top:0;right:0;bottom:0;left:0', b).replace('inset:0 auto 0 0', 'top:0;bottom:0;left:0')
assert b.count('<script src="sim.js">') == 1; b = b.replace('<script src="sim.js">', f'<script>window.__VER={v}</script><script src="sim.js">'); open(A + 'index.html', 'w').write(b)
fs = sorted(os.path.relpath(os.path.join(d, f), A) for d, _, x in os.walk(A) for f in x if f != 'lista.txt')
open(A + 'lista.txt', 'w').write(f'{v}\n' + ''.join(hashlib.sha256(open(A + f, 'rb').read()).hexdigest() + ' ' + f + '\n' for f in fs)); print('versión', v, fs)
