const vL=()=>`<div class="pg">
<div class="eb">Under the hood · Algorithm walkthrough</div>
<h1>How a B-Tree actually works.</h1>
<p class="sub learn-intro">Follow the strategy from a key arriving at the root to the tree restoring its rules. This page connects the visualizer to the algorithm and code.</p>
<div class="learn-layout">
  <div>
    <div class="card"><div class="section-kicker">Insertion strategy</div><h2 style="font-size:24px;margin-bottom:16px">The algorithm, broken down</h2>
      <div class="step-list">
        <div class="step-card"><h3>Start at the root</h3><p>Compare the new key with the sorted keys in the current node. The comparisons tell you which child range could contain the key.</p></div>
        <div class="step-card"><h3>Follow the correct child</h3><p>Keep moving down until you reach a leaf. Because each node contains several separator keys, one node can guide the search into multiple ranges.</p></div>
        <div class="step-card"><h3>Insert in sorted order</h3><p>Add the key to the leaf at its correct position. The keys inside a node must remain sorted.</p></div>
        <div class="step-card"><h3>Check for overflow</h3><p>If the node has no more than the configured maximum number of keys, insertion is done. Otherwise, find the middle key.</p></div>
        <div class="step-card"><h3>Split and promote</h3><p>Promote the median into the parent. Keys smaller than the median stay in the left node; larger keys go into a new right node. Child pointers are divided with their key ranges.</p></div>
        <div class="step-card"><h3>Repeat upward if needed</h3><p>The parent may overflow too, so apply the same rule upward. If the root splits, create a new root. This is how the tree grows while all leaves stay at the same depth.</p></div>
      </div>
    </div>
    <div class="card"><div class="section-kicker">Pseudocode</div><h3>Insert(key)</h3>
      <div class="codebox">INSERT(root, key):
  nodePath = findPath(root, key)
  leaf = last(nodePath)
  insert key into leaf in sorted order

  node = leaf
  while node has more than maxKeys:
      median = middle key of node
      leftNode, rightNode = split(node, median)

      if node is root:
          root = new node containing median
          root.children = [leftNode, rightNode]
          break
      else:
          insert median into parent in sorted order
          replace node with leftNode and rightNode
          node = parent

  return root</div>
      <p class="dim" style="margin-top:10px">This is conceptual pseudocode. The implementation below uses a path from root to leaf and repairs overflow from the bottom upward.</p>
    </div>
  </div>
  <aside>
    <div class="card"><div class="section-kicker">Code map</div><h3>Where to look in this project</h3>
      <table class="algo-table"><tr><td><code>ins()</code></td><td>Finds the insertion path, adds the key, and splits overflowing nodes.</td></tr><tr><td><code>build()</code></td><td>Builds a tree by repeatedly inserting each key.</td></tr><tr><td><code>bSearch()</code></td><td>Searches a node, then chooses the child range to follow.</td></tr><tr><td><code>draw()</code></td><td>Calculates positions and draws nodes, keys, and connecting edges.</td></tr><tr><td><code>stage()</code></td><td>Displays the current recorded step and its highlighted tree state.</td></tr></table>
    </div>
    <div class="card"><div class="section-kicker">C++ implementation excerpt</div><h3>1. Find the correct child</h3>
      <div class="codebox">int i = 0;

while (i &lt; node-&gt;keys.size() &amp;&amp;
       key &gt; node-&gt;keys[i]) {
    i++;
}

// Follow the child that can contain key
node = node-&gt;child[i];</div>
      <p class="dim" style="margin-top:10px">We compare the new key with the keys in the current node. The index <code>i</code> tells us which child to follow.</p>
      <h3 style="margin-top:18px">2. Find the median when splitting</h3>
      <div class="codebox">int mid = node-&gt;keys.size() / 2;
int median = node-&gt;keys[mid];

// Keys before mid stay on the left.
// Keys after mid move to the right.
// median moves up to the parent.</div>
      <p class="dim" style="margin-top:10px">For example, if a node contains <code>[10, 20, 30, 40]</code>, the median index is <code>2</code> under integer division and the median is <code>30</code>. The exact median depends on the tree's split convention.</p>
    </div>
    <div class="callout"><b>Important invariant</b><br>Keys stay sorted, child ranges stay valid, and all leaves remain at the same depth. A split restores the key limit without sacrificing balance.</div>
  </aside>
</div>
<div class="card" style="margin-top:18px"><div class="section-kicker">Try it yourself</div><h3>See this strategy in action</h3><p>Use the insertion visualizer and step through the overflow, median selection, and promotion stages with the same sample data.</p><div class="row"><a class="b p" href="#/insert" style="text-decoration:none">Open insertion visualizer →</a><a class="b" href="#/compare" style="text-decoration:none">Compare search cost</a></div></div>
</div>`;
const vLTrace=()=>`<div class="pg">
<div class="card" style="margin-top:28px;border-style:dashed"><div class="section-kicker">Interactive version</div><h2 style="font-size:26px">Now follow the same insertion with live C++ highlighting</h2><p class="dim" style="margin:6px 0 0">The explanation above stays unchanged. Use the controls below to play the insertion sequence, adjust speed, and watch the corresponding C++ lines highlight.</p></div>
<div class="eb">Under the hood · C++ code walkthrough</div>
<h1>Follow one insertion, line by line.</h1>
<p class="sub learn-intro">This page uses the same insertion sequence as the visualizer. Step through each stage to see the B-Tree change and the matching C++ lines light up together.</p>
<div class="card">
  <div class="row" style="margin-top:0;justify-content:space-between">
    <div><div class="section-kicker">Shared insertion sequence</div><h3 style="margin:0">Insert keys in this order</h3></div><span class="preview-tag">Synchronized trace</span>
  </div>
  <div class="row" id="traceKeys" style="margin-top:12px"></div>
  <div class="row"><button class="b" onclick="traceReset()">↺ Restart sequence</button><button class="b" onclick="tracePrev()">← Previous step</button><button class="b p" onclick="traceNext()">Next step →</button><button class="b p" onclick="traceRun()">▶ Play sequence</button><label class="dim" style="display:flex;align-items:center;gap:8px">Speed <select id="traceSpeed" onchange="traceSetSpeed(this.value)" style="border:1px solid var(--ln);background:var(--sf);color:var(--ink);padding:7px 9px;border-radius:9px;font:inherit"><option value="2500">0.5× Slow</option><option value="1500" selected>1× Normal</option><option value="800">1.5× Fast</option><option value="400">2× Very fast</option></select></label></div>
  <p class="dim" id="traceProgress" style="margin:10px 0 0">Ready to begin.</p>
</div>
<div class="learn-layout">
  <div>
    <div class="card"><div class="section-kicker">Live B-Tree</div><h3 id="traceTitle">Start with an empty tree</h3><div style="overflow:auto"><svg id="traceTree"></svg></div><div class="callout" id="traceExplain">Press “Next step” to begin inserting the first key. The tree and code highlight will stay in sync.</div></div>
    <div class="card"><div class="section-kicker">What happens at this step?</div><h3 id="traceAction">Ready</h3><p id="traceDetail">Each step will explain the current operation and why the algorithm needs it.</p><div class="st" style="margin-top:14px"><div><small>Key being inserted</small><b id="traceKeyStat">—</b></div><div><small>Current tree height</small><b id="traceHeight">0</b></div><div><small>Max keys per node</small><b id="traceMax">3</b></div></div></div>
  </div>
  <aside>
    <div class="card" style="padding:16px"><div class="section-kicker">C++ implementation</div><h3>Insert and split</h3><p class="dim" style="margin-bottom:12px">The highlighted line corresponds to the current step in the tree animation.</p>
<div class="codebox cpp-trace" id="cppTrace">
<span class="cpp-line" data-line="1">struct Node {</span>
<span class="cpp-line" data-line="2">    vector&lt;int&gt; keys;</span>
<span class="cpp-line" data-line="3">    vector&lt;Node*&gt; child;</span>
<span class="cpp-line" data-line="4">    bool leaf;</span>
<span class="cpp-line" data-line="5">};</span>
<span class="cpp-line" data-line="6"></span>
<span class="cpp-line" data-line="7">void insert(int key) {</span>
<span class="cpp-line" data-line="8">    if (root == nullptr)</span>
<span class="cpp-line" data-line="9">        root = new Node(key);</span>
<span class="cpp-line" data-line="10">    else {</span>
<span class="cpp-line" data-line="11">        insertNonFull(root, key);</span>
<span class="cpp-line" data-line="12">        if (root-&gt;keys.size() &gt; MAX_KEYS)</span>
<span class="cpp-line" data-line="13">            splitRoot();</span>
<span class="cpp-line" data-line="14">    }</span>
<span class="cpp-line" data-line="15">}</span>
<span class="cpp-line" data-line="16"></span>
<span class="cpp-line" data-line="17">void insertNonFull(Node* node, int key) {</span>
<span class="cpp-line" data-line="18">    if (node-&gt;leaf) {</span>
<span class="cpp-line" data-line="19">        insert key in sorted position;</span>
<span class="cpp-line" data-line="20">        return;</span>
<span class="cpp-line" data-line="21">    }</span>
<span class="cpp-line" data-line="22">    int i = chooseChild(node, key);</span>
<span class="cpp-line" data-line="23">    insertNonFull(node-&gt;child[i], key);</span>
<span class="cpp-line" data-line="24">    if (node-&gt;child[i] overflows)</span>
<span class="cpp-line" data-line="25">        splitChild(node, i);</span>
<span class="cpp-line" data-line="26">}</span>
<span class="cpp-line" data-line="27"></span>
<span class="cpp-line" data-line="28">void splitChild(Node* parent, int i) {</span>
<span class="cpp-line" data-line="29">    Node* left = parent-&gt;child[i];</span>
<span class="cpp-line" data-line="30">    int mid = left-&gt;keys.size() / 2;</span>
<span class="cpp-line" data-line="31">    int median = left-&gt;keys[mid];</span>
<span class="cpp-line" data-line="32">    Node* right = new Node();</span>
<span class="cpp-line" data-line="33">    move keys after median to right;</span>
<span class="cpp-line" data-line="34">    remove median and right-side keys from left;</span>
<span class="cpp-line" data-line="35">    parent-&gt;keys.insert(i, median);</span>
<span class="cpp-line" data-line="36">    parent-&gt;child.insert(i + 1, right);</span>
<span class="cpp-line" data-line="37">}</span>
</div>
<p class="dim" style="margin-top:10px">This is an annotated C++ teaching excerpt: lines such as “insert key in sorted position” describe an operation rather than compile as literal C++. The trace follows the working insertion logic in the visualizer.</p>
    </div>
    <div class="callout"><b>Important invariant</b><br>Keys stay sorted, child ranges stay valid, and all leaves remain at the same depth. A split restores the key limit without sacrificing balance.</div>
  </aside>
</div>
<div class="card"><div class="section-kicker">Algorithm summary</div><table class="algo-table"><tr><td>1. Locate</td><td>Use sorted keys in each node to select the child range.</td></tr><tr><td>2. Insert</td><td>Place the new key in sorted order inside a leaf.</td></tr><tr><td>3. Detect overflow</td><td>If the key count exceeds the limit, the node must split.</td></tr><tr><td>4. Promote median</td><td>The middle key moves into the parent and separates the two resulting nodes.</td></tr><tr><td>5. Repair upward</td><td>If the parent overflows, repeat. If the root splits, create a new root.</td></tr></table><div class="row"><a class="b p" href="#/insert" style="text-decoration:none">Open full visualizer →</a><a class="b" href="#/compare" style="text-decoration:none">Compare tree performance</a></div></div>
</div>`;
