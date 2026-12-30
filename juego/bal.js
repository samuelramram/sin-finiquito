/* Bot de balance: node bal.js [corridas]. "err" es el error de puntería en segundos. */
const E = require('./sim.js'), N = +process.argv[2] || 120;
function juega(err, o) {
  const R = E.corrida(o); let n = 0, max = 0; while (Math.abs(E.aguja(R) - E.PERFECTA) > .15 + err) E.paso(R, 1 / 120); E.lanza(R, .75 + (Math.random() - .5) * err);
  while (R.fase !== 'fin' && R.fase !== 'gana' && R.t < 900) {
    if (R.fase === 'aduana') { const q = E.opciones(R); E.sigue(R, q[Math.random() * q.length | 0]); }
    E.paso(R, 1 / 120); R.ev.length = 0;
    if (R.fase === 'vuela' && !R.slam && R.en >= 1 && R.y > 110 && R.ride <= 0 && R.vy < 350 && ++n % 6 === 0) {
      const px = E.caida(R) + (Math.random() - .5) * err * R.vx, j = R.jefe;
      if (j) { if (!j.esc && Math.abs(j.x - px) < 80) E.toca(R); else if (R.en > 2 && R.foes.some(f => !f.m && !f.y && f.k !== 'fosa' && Math.abs(f.x - px) < 45)) E.toca(R); }
      else if (R.foes.some(f => !f.m && f.y === 0 && f.k !== 'fosa' && Math.abs(f.x - px) < 45)) E.toca(R);
    }
  }
  return { c: R.fase === 'gana' ? 9 : R.c, g: R.fase === 'gana', t: R.t, ob: R.ob, k: R.kills, cb: R.maxCombo };
}
const T = n => ({ liga: n, termo: n, suela: n, lic: n, caja: Math.min(5, n) });
const casos = [['novato', .4, {}], ['normal', .25, {}], ['normal, tienda 3', .25, { tienda: T(3) }], ['normal, tienda 6', .25, { tienda: T(6) }], ['bueno', .13, {}], ['bueno, tienda 4', .13, { tienda: T(4) }], ['bueno, tienda 8, reinc. 4', .13, { tienda: T(8), r: 4, sellos: 4 }], ['bueno, tienda 8, reinc. 8', .13, { tienda: T(8), r: 8, sellos: 8 }]];
for (const [l, e, o] of casos) { const r = []; for (let i = 0; i < N; i++) r.push(juega(e, o)); const md = k => r.map(x => x[k]).sort((a, b) => a - b)[N >> 1], h = Array(10).fill(0); r.forEach(x => h[x.c]++);
  console.log(l.padEnd(27), 'fuga', String(Math.round(r.filter(x => x.g).length / N * 100)).padStart(3) + '%', '| círculo', h.join(' ').padEnd(30), '|', md('t').toFixed(0) + 's', 'ob', md('ob').toFixed(0), 'kills', md('k'), 'combo', md('cb')); }
