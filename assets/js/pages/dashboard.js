const vH=()=>`<div class="pg">
<div class="hero-grid">
  <section class="hero-copy"><div class="eb">Data structures · Interactive lab</div>
    <h1>Understand the logic behind every split.</h1>
    <p class="sub">Explore a B-Tree as it grows, trace each decision, and connect the animation to the algorithm that powers it.</p>
    <div class="row"><a class="b p" href="#/insert" style="text-decoration:none">Start visualizing →</a><a class="b" href="#/practice" style="text-decoration:none">Practice yourself →</a><a class="b" href="#/learn" style="text-decoration:none">Learn the algorithm</a></div>
    <div class="dash-metrics"><div><small>Keys loaded</small><b>${S.keys.length}</b></div><div><small>Tree height</small><b>${H(S.root)}</b></div><div><small>Max keys / node</small><b>${S.m}</b></div></div>
  </section>
  <section class="tree-preview"><div class="preview-head"><div><div class="section-kicker">Live structure</div><h3 style="margin:0">Your B-Tree</h3></div><span class="preview-tag">ORDERED · BALANCED</span></div>
    <div style="overflow-x:auto"><svg id="dashTree" aria-label="B-Tree structure preview"></svg></div>
    <div class="legend"><span>○ Each box is a node</span><span>— Edges are child pointers</span></div>
  </section>
</div>
<section class="card btree-intro" aria-label="What is a B-Tree?">
  <div class="section-kicker">The idea in a nutshell</div>
  <h3>What is a B-Tree?</h3>
  <p>A B-Tree is a self-balancing search tree that stores multiple sorted keys in each node. Because each node can point to several children, the tree stays shallow and balanced as data is inserted or removed—making searches, updates, and lookups efficient. B-Trees are commonly used to organize indexes in databases and file systems.</p>
</section>
<div class="section-kicker">Choose a learning path</div>
<div class="cards" style="margin-top:12px">
  <a class="card" href="#/insert"><h3>01 · Visualize operations</h3><p>Insert keys step by step. Watch comparisons, overflow, median selection, splitting, and promotion happen in the actual tree.</p><span class="go">Open visualizer →</span></a>
  <a class="card" href="#/learn"><h3>02 · Break down the algorithm</h3><p>Understand the strategy in plain English, pseudocode, and the corresponding C++-style implementation.</p><span class="go">Explore the logic →</span></a>
  <a class="card" href="#/compare"><h3>03 · Compare tree structures</h3><p>Use the same keys to compare B-Tree height, nodes visited, and search cost against a binary search tree.</p><span class="go">Compare performance →</span></a>
  <a class="card" href="#/practice"><h3>04 · Practice your own B-Tree</h3><p>Choose the maximum keys per node, enter your own keys, place them yourself, choose overflowing nodes to split, and check your final tree.</p><span class="go">Open practice lab →</span></a>
</div>
<div class="cg" style="margin-top:20px"><div class="card"><div class="section-kicker">Core idea</div><h3>Many keys per node, fewer levels</h3><p>A B-Tree stores multiple sorted keys in each node. Those keys divide the value ranges for its children, keeping the tree balanced and reducing the number of nodes visited during search.</p></div><div class="card"><div class="section-kicker">What to watch</div><h3>The split is the key moment</h3><p>When a node exceeds its key limit, its median moves to the parent. Smaller keys remain left, larger keys move right, and a root split creates a new level.</p></div></div>
</div>`;
