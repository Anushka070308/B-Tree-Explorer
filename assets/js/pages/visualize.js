const vI=()=>`<div class="pg"><h2>Insertion &amp; traversal</h2><p class="sub">Insert keys one at a time. A split is shown as separate steps: overflow, median pick, then the split and promotion.</p>
<div class="grid"><div>
<div class="card cv" style="overflow-x:auto"><svg id="svg"></svg>
<div class="legend"><span>■ <b style="color:var(--rd)">red</b> overflowing node</span><span>■ <b style="color:var(--ac)">orange</b> median / promoted key</span><span>■ <b style="color:var(--sg)">green</b> new nodes / found</span></div></div>
<div class="card ex"><div class="eb" id="stp">Ready</div><p id="txt"></p><div class="row"><button class="b" onclick="nav(-1)">← Back</button><button class="b p" onclick="play()">Play</button><button class="b" onclick="nav(1)">Next →</button></div></div>
<div class="card"><h3>In plain words</h3><ul><li>A node can hold up to <b id="m2">3</b> keys. One more and it overflows.</li><li>The middle key moves up; the rest split into a left and a right node.</li><li>If the parent overflows too, the split repeats upward. Only a root split adds a level, so every leaf stays at the same depth.</li><li>Raise the node size and the same keys fit in a shorter, wider tree.</li></ul></div>
</div><aside>
<div class="card"><h3>Controls</h3><div class="row" style="margin-top:0"><input id="k" type="number" placeholder="Key" onkeydown="if(event.key=='Enter')doInsert(parseInt(this.value))"><button class="b p" onclick="doInsert(parseInt($('#k').value))">Insert</button></div>
<div class="row"><button class="b" onclick="rnd()">Random</button><button class="b" onclick="load(SAMPLE)">Sample</button><button class="b" onclick="load([])">Reset</button></div>
<label class="sl">Max keys per node: <b id="mv">3</b><input type="range" min="2" max="5" value="${S.m}" oninput="setM(this.value)"></label></div>
<div class="card"><h3>Cost</h3><div class="st"><div><small id="la">Nodes accessed</small><b id="sa">—</b></div><div><small>Comparisons</small><b id="sc">—</b></div><div><small>Tree height</small><b id="sh">0</b></div></div>${tg()}<p class="dim" style="margin-top:8px">One node read = one disk block read. Fewer levels means fewer reads.</p></div>
<div class="card"><h3>Search &amp; traverse</h3><div class="row" style="margin-top:0"><input id="fk" type="number" placeholder="Key"><button class="b p" onclick="doSearch()">Search</button><button class="b" onclick="doTrav()">In-order</button></div><div id="out" style="min-height:28px"></div><p class="dim">In-order: finish the left child, visit the key, move on. The output comes out sorted.</p></div>
</aside></div></div>`;
