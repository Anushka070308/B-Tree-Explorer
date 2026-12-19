/* One free-build practice workspace. Every inserted value comes from the user's input. */
let PR = { before: null, answer: null, correct: null, key: null, m: 3, history: [], attempts: 0, correctCount: 0, submitted: false, challenge: 0, tileCreated: false, tilePlaced: false, activeKey: null, plannedKeys: [], pendingKeys: [], insertedKeys: [] };
function prClone(n) { return n ? { id: nid(), k: [...n.k], c: n.c.map(prClone) } : null }
function prEqual(a, b) { if (!a || !b) return a === b; return a.k.join(',') === b.k.join(',') && a.c.length === b.c.length && a.c.every((c, i) => prEqual(c, b.c[i])) }
function prTreeFromKeys(keys, m) { let root = { id: nid(), k: [], c: [] }; keys.forEach(k => root = ins(root, k, m, false).root); return root }
function prNodes(root, out = [], path = 'root') { if (!root) return out; out.push({ node: root, path, label: `${path}: [${root.k.join(', ')}]` }); root.c.forEach((c, i) => prNodes(c, out, `${path}.${i + 1}`)); return out }
function prExpected() { PR.correct = prTreeFromKeys(PR.insertedKeys, PR.m) }
function prRefresh() {
  if (!$('#prYourTree')) return;

  draw($('#prYourTree'), PR.answer || { id: nid(), k: [], c: [] }, {});
  const ns = prNodes(PR.answer || { id: 'empty', k: [], c: [] }, []);
  const optHtml = ns.map(x => `<option value="${x.path}">${x.label}</option>`).join('');
  ['#prNode', '#prSplitNode'].forEach(sel => { const el = $(sel); if (el) el.innerHTML = optHtml });
  const splitSel = $('#prSplitNode'), promoteSel = $('#prPromoteKey');
  if (splitSel && promoteSel) {
    const selectedPath = splitSel.value || 'root', splitNode = prFind(selectedPath);
    const oldValue = promoteSel.value;
    const promoteChoices = (splitNode && splitNode.k.length > PR.m) ? [splitNode.k[Math.floor(splitNode.k.length / 2)]] : [];
    promoteSel.innerHTML = promoteChoices.map(k => `<option value="${k}">${k} (median)</option>`).join('');
    if ([...promoteSel.options].some(o => o.value === oldValue)) promoteSel.value = oldValue;
  }
  const tray = $('#prTileTray');
  if (tray) tray.innerHTML = PR.tileCreated ? `<span class="pr-tile ready" title="Key to place">${PR.activeKey}</span><span class="dim">This is the exact number you entered. Choose its destination node.</span>` : `<span class="dim">${PR.pendingKeys.length ? 'Click “Create key tile” to use the next queued key.' : 'No queued key. Type a number above to add one.'}</span>`;
  const queue = $('#prQueueStatus');
  if (queue) queue.textContent = `Queued: [${PR.pendingKeys.join(', ')}] · Inserted: [${PR.insertedKeys.join(', ')}]`;
  const keyEl = $('#prKey'); if (keyEl) keyEl.textContent = PR.pendingKeys.length ? PR.pendingKeys.join(', ') : 'Enter your own keys';
  const maxEl = $('#prMax'); if (maxEl) maxEl.textContent = PR.m; const maxInput = $('#prMaxInput'); if (maxInput && document.activeElement !== maxInput) maxInput.value = PR.m;
  $('#prCorrect').textContent = PR.correctCount; $('#prAttempts').textContent = PR.attempts;
  $('#prAccuracy').textContent = PR.attempts ? Math.round(PR.correctCount / PR.attempts * 100) + '%' : '—';
}
function practiceReset() {
  traceStop();
  const maxInput = $('#prMaxInput');
  const selected = Number(maxInput?.value);
  PR.m = Number.isInteger(selected) && selected >= 2 && selected <= 8 ? selected : 3;
  PR.before = { id: nid(), k: [], c: [] }; PR.answer = prClone(PR.before); PR.correct = prClone(PR.before);
  PR.history = []; PR.submitted = false; PR.challenge = 0; PR.tileCreated = false; PR.tilePlaced = false; PR.activeKey = null;
  PR.plannedKeys = []; PR.pendingKeys = []; PR.insertedKeys = []; PR.key = null;
  const input = $('#prCustomKey'); if (input) input.value = '';
  $('#prFeedbackCard').style.display = 'none';
  $('#prStatus').textContent = `Fresh start! Empty tree. Maximum keys per node: ${PR.m}. Type a key to begin.`;
  prRefresh();
}
function practiceSetMax() {
  const input = $('#prMaxInput'), value = Number(input?.value);
  if (!Number.isInteger(value) || value < 2 || value > 8) { $('#prStatus').textContent = 'Choose a whole number from 2 to 8 for maximum keys per node.'; return; }
  if (PR.insertedKeys.length || PR.pendingKeys.length || PR.tileCreated) {
    $('#prStatus').textContent = 'Reset from scratch before changing the maximum, so the tree can be rebuilt consistently.';
    return;
  }
  PR.m = value;
  $('#prStatus').textContent = `Maximum keys per node set to ${value}. Start adding keys!`;
  prRefresh();
}
function practiceNew() { practiceReset() }
function practiceQueueKey() {
  const input = $('#prCustomKey'), raw = input ? input.value.trim() : '', value = raw === '' ? NaN : Number(raw);
  if (!Number.isFinite(value) || !Number.isInteger(value)) { $('#prStatus').textContent = 'Enter a whole-number key first.'; return; }
  if (PR.plannedKeys.includes(value) || PR.insertedKeys.includes(value) || PR.pendingKeys.includes(value) || PR.answer && prNodes(PR.answer, []).some(x => x.node.k.includes(value))) { $('#prStatus').textContent = `Key ${value} already exists in this tree or queue. Choose a different key.`; return; }
  if (PR.submitted) { $('#prStatus').textContent = 'Reset from scratch before starting a new attempt.'; return; }
  PR.plannedKeys.push(value); PR.pendingKeys.push(value); input.value = '';
  $('#prStatus').textContent = `Key ${value} queued. Click “Create key tile”; the tile will show ${value}.`;
  prRefresh();
}
function practiceSnapshot() { PR.history.push({ answer: prClone(PR.answer), insertedKeys: PR.insertedKeys.slice(), pendingKeys: PR.pendingKeys.slice(), activeKey: PR.activeKey, tileCreated: PR.tileCreated, plannedKeys: PR.plannedKeys.slice() }); PR.submitted = false; $('#prFeedbackCard').style.display = 'none' }
function prFind(path) { let n = PR.answer; for (const bit of path.split('.').slice(1)) { n = n?.c[+bit - 1]; if (!n) return null } return n }
function practiceCreateTile() {
  if (PR.tileCreated) return $('#prStatus').textContent = 'Place the current key tile before creating another.';
  if (!PR.pendingKeys.length) return $('#prStatus').textContent = 'Type and queue a key first.';
  PR.activeKey = PR.pendingKeys[0]; PR.pendingKeys.shift(); PR.tileCreated = true; PR.tilePlaced = false;
  $('#prStatus').textContent = `Tile created for ${PR.activeKey}. The tile value matches the number you typed.`;
  prRefresh();
}
function practicePlaceTile() {
  if (!PR.tileCreated || PR.activeKey === null) return $('#prStatus').textContent = 'Queue a key and click “Create key tile” first.';
  const path = $('#prNode').value, n = prFind(path);
  if (!n) return $('#prStatus').textContent = 'Choose a destination node.';
  if (n.k.includes(PR.activeKey)) return $('#prStatus').textContent = `Node already contains ${PR.activeKey}. Choose the correct destination node.`;
  practiceSnapshot();
  n.k.push(PR.activeKey); n.k.sort((a, b) => a - b);
  PR.insertedKeys.push(PR.activeKey); PR.tilePlaced = true; PR.tileCreated = false; PR.activeKey = null;
  prExpected();
  $('#prStatus').textContent = n.k.length > PR.m ? 'Key placed. This node overflows — select it and click “Split node”.' : `Key placed. ${PR.pendingKeys.length ? 'Create the next tile to continue.' : 'Type another key or check your answer.'}`;
  prRefresh();
}
function practiceUpdatePromoteOptions() {
  const path = $('#prSplitNode')?.value || 'root', n = prFind(path), sel = $('#prPromoteKey');
  if (!sel) return;
  const previous = sel.value;
  const choices = (n && n.k.length > PR.m) ? [n.k[Math.floor(n.k.length / 2)]] : [];
  sel.innerHTML = choices.map(k => `<option value="${k}">${k} (median)</option>`).join('');
  if ([...sel.options].some(o => o.value === previous)) sel.value = previous;
}
function practiceSplit() {
  const path = $('#prSplitNode').value, n = prFind(path);
  if (!n || n.k.length <= PR.m) return $('#prStatus').textContent = `That node has ${n ? n.k.length : 0} keys. Only nodes with more than ${PR.m} keys can be split.`;
  const median = Number($('#prPromoteKey')?.value);
  const mid = n.k.indexOf(median);
  if (mid < 0) return $('#prStatus').textContent = 'Choose the median key from the selected node.';
  if (mid !== Math.floor(n.k.length / 2)) return $('#prStatus').textContent = 'This B-Tree insertion model promotes the median key. Select the median option.';
  practiceSnapshot();
  const left = { id: nid(), k: n.k.slice(0, mid), c: n.c.slice(0, mid + 1) }, right = { id: nid(), k: n.k.slice(mid + 1), c: n.c.slice(mid + 1) };
  if (path === 'root') { PR.answer = { id: nid(), k: [median], c: [left, right] }; }
  else {
    const bits = path.split('.').slice(1), last = +bits.pop() - 1; let parent = PR.answer; for (const bit of bits) parent = parent.c[+bit - 1];
    parent.k.splice(last, 0, median); parent.c.splice(last, 1, left, right);
  }
  $('#prStatus').textContent = `You promoted ${median}. If the parent now overflows, select that parent and choose another key to promote.`;
  prRefresh();
}
function practiceUndo() {
  if (!PR.history.length) return;
  const previous = PR.history.pop();
  PR.answer = previous.answer; PR.insertedKeys = previous.insertedKeys; PR.pendingKeys = previous.pendingKeys; PR.activeKey = previous.activeKey; PR.tileCreated = previous.tileCreated; PR.plannedKeys = previous.plannedKeys || PR.plannedKeys;
  PR.submitted = false; prExpected(); $('#prFeedbackCard').style.display = 'none'; $('#prStatus').textContent = 'Last change undone.'; prRefresh();
}
function practiceSubmit() {
  if (!$('#prYourTree')) return;
  if (PR.tileCreated) { $('#prStatus').textContent = 'Place the current key tile before checking.'; return; }
  if (PR.pendingKeys.length) { $('#prStatus').textContent = `Create and place every queued key first. Waiting: ${PR.pendingKeys.join(', ')}.`; return; }
  if (!PR.insertedKeys.length) { $('#prStatus').textContent = 'Insert at least one key before checking your answer.'; return; }
  PR.attempts++; PR.submitted = true; prExpected();
  const good = prEqual(PR.answer, PR.correct);
  if (good) PR.correctCount++;
  $('#prFeedbackCard').style.display = 'block';
  $('#prFeedbackTitle').textContent = good ? 'Correct — nicely done!' : 'Not quite yet — compare with the correct tree';
  $('#prFeedback').className = 'practice-result ' + (good ? 'good' : 'bad');
  $('#prFeedback').innerHTML = good ? `<b>Correct.</b><br>Your tree matches the expected B-Tree for keys ${PR.insertedKeys.join(', ')}.` : `<b>Not correct yet.</b><br>Compare node keys, child ranges, and median promotion with the correct tree below.`;
  draw($('#prCorrectTree'), PR.correct, {});
  $('#prAnswerExplain').textContent = `Correct result for inserted keys ${PR.insertedKeys.join(', ')}: keys are sorted within nodes. When a node exceeds ${PR.m} keys, split it and promote the middle key; continue upward if necessary.`;
  $('#prStatus').textContent = good ? 'Answer checked: correct.' : 'Answer checked: compare your tree with the correct tree below.';
  prRefresh();
}
