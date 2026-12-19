/* Insert page logic */
const setTxt = t => { $('#txt').innerHTML = t };
function stats() { $('#la').textContent = S.disk ? 'Disk blocks read' : 'Nodes accessed'; $('#sa').textContent = P.stats.a; $('#sc').textContent = P.stats.c; $('#sh').textContent = H(S.root); $('#mv').textContent = S.m; $('#m2').textContent = S.m }
function stage() { const s = P.st[P.i]; draw($('#svg'), s.t, s.hl); $('#stp').textContent = `Step ${P.i + 1} of ${P.st.length}`; setTxt(s.txt); stats() }
function nav(d) { RUN++; if (!P.st.length) return; P.i = Math.min(P.st.length - 1, Math.max(0, P.i + d)); stage() }
async function play() { if (!P.st.length) return; const id = ++RUN; if (P.i >= P.st.length - 1) P.i = 0; stage(); while (P.i < P.st.length - 1) { await sleep(1300); if (id != RUN) return; P.i++; stage() } }
function doInsert(k) {
    RUN++; if (isNaN(k)) return setTxt('Enter a number first.'); if (S.keys.includes(k)) return setTxt(`${k} is already in the tree. Keys here are unique.`);
    const r = ins(S.root, k, S.m, true); S.root = r.root; S.keys.push(k); P.st = r.st; P.i = 0; P.stats = { a: r.reads, c: r.cmp }; $('#k').value = ''; play()
}
function rnd() { let k; do { k = Math.floor(Math.random() * 99) + 1 } while (S.keys.includes(k)); doInsert(k) }
function load(keys) { RUN++; S.keys = [...keys]; S.root = build(S.keys, S.m); P.st = []; P.stats = { a: '—', c: '—' }; redraw(keys.length ? `Loaded ${keys.length} keys. Insert one more to watch it split.` : 'Tree cleared. Insert a key to begin.') }
function setM(v) { RUN++; S.m = +v; S.root = build(S.keys, S.m); P.st = []; redraw(`Rebuilt the same ${S.keys.length} keys with up to ${S.m} keys per node. Compare the height.`) }
function redraw(msg) { if (location.hash == '#/compare') return renderCmp(); RUN++; P.st = []; draw($('#svg'), S.root, {}); $('#stp').textContent = 'Ready'; setTxt(msg || 'Insert a key to start. Each step will be explained here.'); stats() }
async function doSearch() {
    const key = parseInt($('#fk').value); if (isNaN(key)) return; const id = ++RUN; P.st = []; const r = bSearch(S.root, key), ids = []; $('#out').innerHTML = '';
    for (const n of r.nodes) {
        if (id != RUN) return; ids.push(n.id); draw($('#svg'), S.root, { path: ids }); const j = n.k.findIndex(x => key <= x);
        $('#stp').textContent = `Reading node ${ids.length} of ${r.nodes.length}`;
        setTxt(j >= 0 && n.k[j] == key ? `Found <b>${key}</b> in this node.` : !n.c.length ? `${key} is not in this leaf, so it is not in the tree.` : `Node [${n.k.join(', ')}]: ${key} is ${j < 0 ? 'bigger than every key' : 'smaller than ' + n.k[j]}, so follow child ${(j < 0 ? n.k.length : j) + 1}.`); await sleep(1100)
    }
    if (id != RUN) return; P.stats = { a: r.nodes.length, c: r.cmp }; stats(); draw($('#svg'), S.root, { path: ids, hit: r.found ? key : null }); $('#stp').textContent = r.found ? 'Found' : 'Not found'
}
async function doTrav() {
    const id = ++RUN; P.st = []; const o = [], w = n => { n.k.forEach((k, i) => { if (n.c.length) w(n.c[i]); o.push(k) }); if (n.c.length) w(n.c[n.c.length - 1]) }; w(S.root); $('#out').innerHTML = ''; const vis = [];
    for (const k of o) { if (id != RUN) return; draw($('#svg'), S.root, { cur: k, vis: [...vis] }); vis.push(k); $('#stp').textContent = `Visited ${vis.length} of ${o.length}`; setTxt(`Visit <b>${k}</b>. The child on its left was finished first, so the output stays sorted.`); $('#out').innerHTML += `<span class="pill">${k}</span>`; await sleep(500) }
    if (id != RUN) return; P.stats = { a: o.length ? cnt(S.root) : '—', c: '—' }; stats(); draw($('#svg'), S.root, { vis: o }); setTxt('Traversal done. Every node was read once, and the keys came out in ascending order.')
}


