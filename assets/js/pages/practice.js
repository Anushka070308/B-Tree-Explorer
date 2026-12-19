const vPractice=()=>`<div class="pg">
<div class="eb">Practice lab · Your turn</div>
<h1>You make the move.</h1>
<p class="sub">Build a B-Tree from an empty canvas using only the keys you choose. Set the node capacity, place each key, split overflowing nodes, and check your result.</p>
<div class="cg">
  <div class="card"><div class="section-kicker">One practice workspace</div><h3>Build your own B-Tree</h3><p id="prPrompt">Type the exact key you want to insert. You control every key and can insert as many as you like.</p><div class="row" style="align-items:end;gap:10px"><label class="dim">Maximum keys per node
  <input id="prMaxInput" type="number" min="2" max="8" step="1" value="3" style="display:block;width:100px;padding:8px;border:1px solid var(--ln);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit;margin-top:5px">
</label><button class="b" onclick="practiceSetMax()">Apply max keys</button><span class="dim">Choose 2–8</span></div><span class="practice-key" id="prMax" style="display:none">3</span><div class="row"><button class="b" onclick="practiceReset()">Reset from scratch</button></div></div>
  <div class="card"><div class="section-kicker">Your score</div><div class="st"><div><small>Correct checks</small><b id="prCorrect">0</b></div><div><small>Attempts checked</small><b id="prAttempts">0</b></div><div><small>Accuracy</small><b id="prAccuracy">—</b></div></div><p class="dim" style="margin-top:10px">Check your tree after you finish inserting and splitting your keys.</p></div>
</div>
<div class="practice-layout">
  <div>
    <div class="card"><div class="section-kicker">Your B-Tree</div><h3>Build your tree</h3>
      <p class="dim">Enter a number and queue it. The tile will show exactly that number. Place keys in leaf nodes in sorted order. When a node overflows, select it and promote its median; if its parent overflows, repeat the process.</p>
      <div class="row" style="align-items:end">
        <label class="dim">Type the key to insert
          <input id="prCustomKey" type="number" placeholder="e.g. 17" style="display:block;width:130px;padding:8px;border:1px solid var(--ln);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit;margin-top:5px">
        </label>
        <button class="b" onclick="practiceQueueKey()">＋ Queue this key</button>
        <button class="b p" onclick="practiceCreateTile()">＋ Create key tile</button>
        <button class="b" onclick="practiceUndo()">Undo</button>
      </div>
      <p class="dim" id="prQueueStatus">Keys waiting to be inserted will appear here.</p>
      <div id="prTileTray" class="row" style="min-height:48px;padding:8px;background:var(--bg);border:1px dashed var(--ln);border-radius:10px;margin-top:12px"><span class="dim">Add a key tile to begin.</span></div>
      <p class="dim" style="margin-top:12px">Add as many keys as you want to the insertion list. Insert them one at a time: create the next tile, choose its destination node, place it, and split overflowing nodes. Check your answer after all queued keys have been inserted.</p>
      <div class="row"><label class="dim">Place tile into node <select id="prNode" style="padding:8px;border:1px solid var(--ln);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit"></select></label><button class="b p" onclick="practicePlaceTile()">Place key here →</button></div>
      <div class="row"><label class="dim">Choose node to split <select id="prSplitNode" onchange="practiceUpdatePromoteOptions()" style="padding:8px;border:1px solid var(--ln);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit"></select></label></div>
      <div class="row" style="align-items:end"><label class="dim">Median key to promote upward <select id="prPromoteKey" style="padding:8px;border:1px solid var(--ln);border-radius:8px;background:var(--sf);color:var(--ink);font:inherit"></select></label><button class="b p" onclick="practiceSplit()">Split and promote median ↑</button></div>
      <p class="dim">Choose the overflowing node. The middle key is promoted upward, as required by B-Tree splitting; the keys on either side form the left and right nodes.</p>
      <p class="dim">The selected median moves into the parent. If the root splits, the promoted key becomes a new root. You must split any overflowing parent yourself.</p>
      <p class="dim" id="prStatus" style="margin-top:10px">Type a key, queue it, then create its tile.</p>
      <div class="practice-board"><svg id="prYourTree"></svg></div>
      <div class="row"><button class="b p" onclick="practiceSubmit()">Check my answer</button><button class="b" onclick="practiceReset()">Reset from scratch</button></div>
    </div>
    <div class="card" id="prFeedbackCard" style="display:none"><div class="section-kicker">Result</div><h3 id="prFeedbackTitle">Your result</h3><div id="prFeedback" class="practice-result"></div><h3 style="margin-top:18px">Correct answer</h3><div class="practice-board"><svg id="prCorrectTree"></svg></div><p id="prAnswerExplain" class="practice-feedback"></p><div class="row"><button class="b p" onclick="practiceNew()">Try another challenge →</button></div></div>
  </div>
  <aside>
    <div class="card"><div class="section-kicker">How scoring works</div><h3>What gets checked?</h3><ul><li>Every key is in sorted order.</li><li>Each node obeys the maximum-key limit.</li><li>Keys are placed in the correct child ranges.</li><li>The median is promoted when a split is needed.</li><li>All leaves stay at the same depth.</li></ul><p class="dim">You receive full credit when your final tree matches the correct B-Tree structure for the insertion.</p></div>
    <div class="card"><div class="section-kicker">Need a hint?</div><h3>Think bottom-up</h3><p>First choose the leaf where the key belongs. Add the key, then split any node that has too many keys. The middle key is promoted automatically. Submit when your tree looks right.</p></div>
  </aside>
</div>
</div>`;
