/* Compare page logic */
function renderCmp() {
    T.s = bst(S.keys); draw($('#bt'), S.root, {}); draw($('#bs'), bG(T.s), {});
    const n = S.keys.length, bA = S.keys.map(k => bSearch(S.root, k).nodes.length), sA = S.keys.map(k => bS(T.s, k).ids.length);
    const av = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0, mx = a => Math.max(0, ...a), bh = H(S.root), sh = bH(T.s), ba = av(bA), sa = av(sA), top = Math.max(ba, sa, 1), L = S.disk ? 'disk reads' : 'nodes accessed';
    const R = (l, a, b) => `<tr><td>${l}</td><td>${a}</td><td>${b}</td></tr>`;
    $('#mv').textContent = S.m;
    $('#tb').innerHTML = `<table><tr><th></th><th>B-Tree</th><th>Binary tree</th></tr>${R('Height (levels)', bh, sh)}${R('Nodes', n ? cnt(S.root) : 0, n)}${R('Keys per node', 'up to ' + S.m, '1')}${R('Avg ' + L + ' per search', `${ba.toFixed(1)}<div class="bar" style="width:${ba / top * 100}%"></div>`, `${sa.toFixed(1)}<div class="bar s" style="width:${sa / top * 100}%"></div>`)}${R('Worst case ' + L, mx(bA), mx(sA))}</table>
 <p style="margin:12px 0 0">${n ? `With ${n} keys the binary tree is <b>${sh}</b> levels tall and the B-Tree is <b>${bh}</b>. Every extra level is another ${S.disk ? 'disk read' : 'node visit'}, so a search averages ${sa.toFixed(1)} against ${ba.toFixed(1)}.${sh >= n && n > 4 ? ' On sorted input the binary tree collapses into a chain, while the B-Tree stays balanced.' : ''}` : 'Load some keys to compare the two trees.'}</p>`
}
async function cSearch() {
    const key = parseInt($('#fk').value); if (isNaN(key)) return; const id = ++RUN, b = bSearch(S.root, key), s = bS(T.s, key), mx = Math.max(b.nodes.length, s.ids.length), bi = b.nodes.map(x => x.id);
    for (let i = 0; i < mx; i++) { if (id != RUN) return; draw($('#bt'), S.root, { path: bi.slice(0, i + 1) }); draw($('#bs'), bG(T.s), { path: s.ids.slice(0, i + 1) }); await sleep(700) }
    if (id != RUN) return; draw($('#bt'), S.root, { path: bi, hit: b.found ? key : null }); draw($('#bs'), bG(T.s), { path: s.ids, hit: s.found ? key : null });
    $('#rd').textContent = `B-Tree: ${b.nodes.length} ${S.disk ? 'disk reads' : 'nodes'}, ${b.cmp} comparisons. Binary tree: ${s.ids.length} ${S.disk ? 'disk reads' : 'nodes'}, ${s.ids.length} comparisons.`
}

