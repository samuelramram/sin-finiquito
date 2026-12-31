/* Cuántas corridas tarda cada mejora: node eco.js [err] */
const E = require('./sim.js'), { juega } = require('./bal.js');
for (const err of [.32, .22]) { const N = 14, hitos = {}; for (let s = 0; s < N; s++) { const M = { ob: 0, t: {}, sellos: 0 }; let n = 0, tot = 0;
  while (n < 120) { n++; const r = juega(err, { tienda: M.t, r: Math.min(8, M.sellos), sellos: M.sellos }); M.ob += r.ob; tot += r.ob; if (r.g) M.sellos = Math.min(9, M.sellos + 1);
    for (;;) { const k = Object.keys(E.TIENDA).filter(k => (M.t[k] || 0) < E.TIENDA[k].max).sort((a, b) => E.precio(a, M.t[a] || 0) - E.precio(b, M.t[b] || 0))[0]; if (!k || E.precio(k, M.t[k] || 0) > M.ob) break; M.ob -= E.precio(k, M.t[k] || 0); M.t[k] = (M.t[k] || 0) + 1; }
    const niv = Object.values(M.t).reduce((a, b) => a + b, 0); for (const c of [1, 5, 10, 20, 30, 40]) if (niv >= c && !hitos[c + '_' + s]) hitos[c + '_' + s] = n; if (M.sellos && !hitos['fuga_' + s]) hitos['fuga_' + s] = n; if ([5, 15, 30, 60].includes(n)) hitos['ob' + n + '_' + s] = Math.round(tot / n); if (n === 120) hitos['sellos_' + s] = M.sellos; } }
  const med = c => { const a = []; for (let s = 0; s < N; s++) a.push(hitos[c + '_' + s] || 999); return a.sort((x, y) => x - y)[N >> 1]; };
  console.log('puntería', err, '| corrida en que llega a N mejoras:', [1, 5, 10, 20, 30, 40].map(c => c + '→' + med(c)).join('  '), '| 1a fuga', med('fuga'), '| ób/corrida a las 5,15,30,60:', [5, 15, 30, 60].map(c => med('ob' + c)).join(' '), '| sellos a 120:', med('sellos')); }
