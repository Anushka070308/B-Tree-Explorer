
const $ = s => document.querySelector(s), sleep = ms => new Promise(r => setTimeout(r, ms));
let U = 0, RUN = 0; const nid = () => 'n' + U++;
const S = { m: 3, keys: [], disk: 0, root: { id: nid(), k: [], c: [] } }, P = { st: [], i: 0, stats: { a: '—', c: '—' } }, T = {};
const SAMPLE = [42, 17, 65, 8, 25, 51, 76, 3, 12, 30, 47, 60, 90, 22, 55];
const cl = n => ({ id: n.id, k: [...n.k], c: n.c.map(cl) });
const H = n => { if (!n.k.length) return 0; let h = 1; while (n.c.length) { h++; n = n.c[0] } return h };
const cnt = n => 1 + n.c.reduce((a, x) => a + cnt(x), 0);

/* B-Tree: insert, then split upward while a node overflows */
function ins(root, key, m, rec) {
    const st = [], snap = (txt, hl = {}) => { if (rec) st.push({ t: cl(root), txt, hl }) };
    const path = []; let n = root, cmp = 0;
    for (; ;) { path.push(n); let i = 0; while (i < n.k.length) { cmp++; if (key > n.k[i]) i++; else break } if (!n.c.length) break; n = n.c[i] }
    const ids = path.map(p => p.id), np = path.length;
    snap(`Walk down from the root to find where ${key} belongs. That reads ${np} node${np > 1 ? 's' : ''} and makes ${cmp} comparison${cmp > 1 ? 's' : ''}.`, { path: ids });
    let i = 0; while (i < n.k.length && key > n.k[i]) i++; n.k.splice(i, 0, key);
    snap(`${key} lands in the leaf, in sorted position.`, { path: ids, key });
    let split = 0;
    for (let d = np - 1; d >= 0; d--) {
        const x = path[d]; if (x.k.length <= m) break; split = 1;
        const mid = x.k.length >> 1, med = x.k[mid];
        snap(`This node now holds ${x.k.length} keys, but the limit is ${m}. It overflows.`, { over: x.id });
        snap(`Pick the median, the middle key: <b>${med}</b>. Smaller keys stay on its left, larger keys go to its right.`, { over: x.id, med: [x.id, mid] });
        const r = { id: nid(), k: x.k.slice(mid + 1), c: x.c.slice(mid + 1) }; x.k = x.k.slice(0, mid); x.c = x.c.slice(0, mid + 1);
        if (d == 0) root = { id: nid(), k: [med], c: [x, r] }; else { const p = path[d - 1], j = p.c.indexOf(x); p.k.splice(j, 0, med); p.c.splice(j + 1, 0, r) }
        snap(`Split into two nodes. <b>${med}</b> is promoted ${d ? 'into the parent' : 'into a brand new root, so the tree grows one level'}.${d && path[d - 1].k.length > m ? ' The parent is now too full as well, so the same thing repeats one level up.' : ''}`, { nw: [x.id, r.id], prom: med });
    }
    snap(split ? 'Every node is back within its limit. All leaves are still at the same depth.' : 'The leaf still had room, so nothing needed to split.', { key });
    return { root, st, reads: np, cmp };
}
const build = (keys, m) => { let r = { id: nid(), k: [], c: [] }; keys.forEach(k => { r = ins(r, k, m, false).root }); return r };
function bSearch(root, key) { const nodes = []; let n = root, cmp = 0; for (; ;) { nodes.push(n); let i = 0; while (i < n.k.length) { cmp++; if (key > n.k[i]) i++; else break } if (i < n.k.length && n.k[i] == key) return { nodes, cmp, found: 1 }; if (!n.c.length) return { nodes, cmp, found: 0 }; n = n.c[i] } }

/* Plain BST */
function bst(keys) { let r = null; keys.forEach(k => { const n = { key: k, l: null, r: null }; if (!r) { r = n; return } let c = r; for (; ;) { if (k < c.key) { if (c.l) c = c.l; else { c.l = n; break } } else { if (c.r) c = c.r; else { c.r = n; break } } } }); return r }
const bH = n => n ? 1 + Math.max(bH(n.l), bH(n.r)) : 0;
const bG = n => n ? { id: 'b' + n.key, k: [n.key], c: [n.l, n.r].filter(Boolean).map(bG) } : { id: 'e', k: [], c: [] };
function bS(r, key) { const ids = []; let n = r; while (n) { ids.push('b' + n.key); if (n.key == key) return { ids, found: 1 }; n = key < n.key ? n.l : n.r } return { ids, found: 0 } }

/* Layout + drawing */
const KW = 24, KH = 27, GP = 10, RH = 60;
function lay(n, d) { n.d = d; n.cw = n.c.map(c => lay(c, d + 1)); const kids = n.cw.reduce((a, b) => a + b, 0) + Math.max(0, n.c.length - 1) * GP; return n.w = Math.max(Math.max(1, n.k.length) * KW + 10, kids) }
function pos(n, x) { if (!n.c.length) { n.x = x + n.w / 2; return } const t = n.cw.reduce((a, b) => a + b, 0) + (n.c.length - 1) * GP; let cx = x + (n.w - t) / 2; n.c.forEach((c, i) => { pos(c, cx); cx += n.cw[i] + GP }); n.x = (n.c[0].x + n.c[n.c.length - 1].x) / 2 }
function draw(el, root, hl = {}) {
    if (!root.k.length && !root.c.length) { el.setAttribute('viewBox', '0 0 320 90'); el.style.width = '100%'; el.innerHTML = '<text x="160" y="48" text-anchor="middle" style="font:14px DM Sans,sans-serif;fill:var(--dim)">Empty tree. Insert a key to begin.</text>'; return }
    const t = cl(root); lay(t, 0); pos(t, 10); let md = 0, E = '', N = '';
    const walk = n => {
        md = Math.max(md, n.d); const y = n.d * RH + 16, w = n.k.length * KW, x0 = n.x - w / 2;
        n.c.forEach(c => { E += `<path class="ed" d="M${n.x} ${y + KH}L${c.x} ${c.d * RH + 16}"/>` });
        const nc = hl.over === n.id ? 'o' : hl.nw && hl.nw.includes(n.id) ? 'g' : hl.path && hl.path.includes(n.id) ? 'p' : '';
        N += `<rect class="nd ${nc}" x="${x0 - 4}" y="${y - 4}" width="${w + 8}" height="${KH + 8}" rx="9"/>`;
        n.k.forEach((k, i) => {
            const m = hl.med && hl.med[0] === n.id && hl.med[1] === i || hl.prom === k || hl.cur === k;
            const cc = m ? 'm' : hl.hit === k ? 'h' : hl.key === k ? 'i' : hl.vis && hl.vis.includes(k) ? 'v' : '';
            N += `<rect class="ch ${cc}" x="${x0 + i * KW}" y="${y}" width="${KW}" height="${KH}" rx="6"/><text class="kt ${cc == 'm' || cc == 'h' ? 'w' : ''}" x="${x0 + i * KW + KW / 2}" y="${y + KH / 2}">${k}</text>`
        });
        n.c.forEach(walk)
    };
    walk(t); const W = t.w + 20;
    el.setAttribute('viewBox', `0 0 ${W} ${(md + 1) * RH + 10}`); el.style.width = W + 'px'; el.style.minWidth = '100%'; el.innerHTML = E + N
}

/* Views */
const tg = () => `<label class="tg"><input type="checkbox" ${S.disk ? 'checked' : ''} onchange="S.disk=this.checked?1:0;redraw()"><span>Treat each node as one disk block</span></label>`;
