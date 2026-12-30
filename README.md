# Sin Finiquito

Te moriste, te contrataron en el Infierno y te fugas en silla de oficina. Lanzador roguelike con humor negro.

- `juego/`: código fuente. `sim.js` son las reglas, sin pantalla. `bal.js` es el bot que mide la dificultad (`node juego/bal.js 200`).
- `web/`: juego compilado que baja la app. `lista.txt` trae la versión y el sha256 de cada archivo.
- `android/`: código de la app, que se actualiza sola desde `web/`.

Para sacar versión nueva: editar `juego/`, correr `python3 android/web.py N` (N mayor que la actual) y subir `web/`.
La firma de la app (`.jks`) nunca se sube aquí.
