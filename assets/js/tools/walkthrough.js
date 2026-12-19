/* Synchronized walkthrough using the same default SAMPLE sequence and max-key setting. */
let TRACE = { steps: [], i: 0, timer: null, keys: [...SAMPLE], m: 3, speed: 1500 };
function traceBuild() {
  traceStop(); TRACE.steps = [];
  let r = { id: nid(), k: [], c: [] };
  const take = (key, action, detail, lines, hl = {}) => TRACE.steps.push({ root: cl(r), key, action, detail, lines, hl });
  TRACE.keys.forEach(key => {
    take(key, 'Begin insertion', `Start inserting ${key}. Begin at the root.`, [7, 8, 10, 11]);
    const path = []; let n = r;
    while (true) {
      path.push(n);
      if (!n.c.length) break;
      let i = 0; while (i < n.k.length && key > n.k[i]) i++;
      take(key, 'Choose child range', `Compare ${key} with [${n.k.join(', ')}] and follow child ${i + 1}.`, [22, 23], { path: path.map(x => x.id) });
      n = n.c[i];
    }
    let i = 0; while (i < n.k.length && key > n.k[i]) i++;
    n.k.splice(i, 0, key);
    take(key, 'Insert into sorted position', `Insert ${key} into the leaf. Its keys are now [${n.k.join(', ')}].`, [18, 19, 20], { key });
    for (let d = path.length - 1; d >= 0; d--) {
      const x = path[d]; if (x.k.length <= TRACE.m) break;
      take(key, 'Overflow detected', `This node has ${x.k.length} keys, exceeding the limit of ${TRACE.m}. It must split.`, [24, 25], { over: x.id });
      const mid = x.k.length >> 1, med = x.k[mid];
      take(key, 'Select the median', `The middle key is ${med}. It will be promoted to separate the smaller and larger ranges.`, [30, 31], { med: [x.id, mid] });
      const right = { id: nid(), k: x.k.slice(mid + 1), c: x.c.slice(mid + 1) };
      x.k = x.k.slice(0, mid); x.c = x.c.slice(0, mid + 1);
      if (d === 0) {
        r = { id: nid(), k: [med], c: [x, right] };
        take(key, 'Create a new root', `The old root split. Promote ${med} into a new root with two children. The tree grows one level.`, [12, 13, 28, 31, 35, 36], { prom: med, nw: [x.id, right.id] });
      } else {
        const parent = path[d - 1], j = parent.c.indexOf(x);
        parent.k.splice(j, 0, med); parent.c.splice(j + 1, 0, right);
        take(key, 'Promote into parent', `Promote ${med} into the parent. The split creates left and right key ranges.`, [28, 29, 30, 31, 32, 33, 34, 35, 36], { prom: med, nw: [x.id, right.id] });
      }
    }
    take(key, 'Insertion complete', `Key ${key} is inserted. The key limit is restored and all leaves remain at the same depth.`, [14, 15, 26, 37], { key });
  });
}
function traceRender() {
  if (!$('#traceTree')) return;
  const s = TRACE.steps[TRACE.i]; if (!s) return;
  draw($('#traceTree'), s.root, s.hl || {});
  $('#traceTitle').textContent = `Inserting ${s.key} · ${s.action}`;
  $('#traceAction').textContent = s.action; $('#traceDetail').textContent = s.detail;
  $('#traceExplain').innerHTML = `<b>Why this matters:</b> ${s.detail}`;
  $('#traceKeyStat').textContent = s.key; $('#traceHeight').textContent = H(s.root); $('#traceMax').textContent = TRACE.m;
  $('#traceProgress').textContent = `Step ${TRACE.i + 1} of ${TRACE.steps.length} · Key ${s.key} · insertion ${TRACE.keys.indexOf(s.key) + 1} of ${TRACE.keys.length}`;
  document.querySelectorAll('.cpp-line').forEach(el => el.classList.toggle('active', s.lines.includes(+el.dataset.line)));
  $('#traceKeys').innerHTML = TRACE.keys.map((k, i) => `<span class="pill" style="${i === TRACE.keys.indexOf(s.key) ? 'background:var(--ac);color:#fff' : ''}">${k}</span>`).join('');
}
function traceStop() { if (TRACE.timer) { clearInterval(TRACE.timer); TRACE.timer = null } }
function traceReset() { traceStop(); TRACE.i = 0; traceRender() }
function tracePrev() { traceStop(); TRACE.i = Math.max(0, TRACE.i - 1); traceRender() }
function traceNext() { traceStop(); TRACE.i = Math.min(TRACE.steps.length - 1, TRACE.i + 1); traceRender() }
function traceSetSpeed(v) { TRACE.speed = +v || 1500; if (TRACE.timer) traceRun() }
function traceRun() { traceStop(); if (TRACE.i >= TRACE.steps.length - 1) TRACE.i = 0; traceRender(); TRACE.timer = setInterval(() => { if (TRACE.i >= TRACE.steps.length - 1) { traceStop(); return } TRACE.i++; traceRender() }, TRACE.speed) }


