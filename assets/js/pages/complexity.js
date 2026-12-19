function vComplexity(){
 return `<section class="page-head"><div class="section-kicker">Performance analysis</div><h1>Time complexity, made visible.</h1><p class="sub">See how the work grows as the number of stored keys increases—and why B-Trees stay efficient at scale.</p></section>
 <section class="cx-grid"><article class="card cx-main"><div class="cx-top"><div><div class="section-kicker">Growth comparison</div><h2>How work grows with input size</h2></div><span class="cx-pill">Animated graph</span></div>
 <p class="cx-copy">The horizontal axis is the number of keys (<b>n</b>). The vertical axis is relative work. The green curve shows B-Tree height / node visits; the burgundy curve shows a linear scan that checks keys one by one.</p>
 <div class="cx-chart-wrap"><svg id="cxChart" viewBox="0 0 760 390" role="img" aria-label="Animated graph comparing logarithmic B-Tree growth and linear growth">
 <defs><linearGradient id="cxFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2C8A62" stop-opacity=".25"/><stop offset="1" stop-color="#2C8A62" stop-opacity="0"/></linearGradient></defs>
 <g class="cx-gridlines"><path d="M70 40V320H720"/><path d="M70 250H720M70 180H720M70 110H720M70 40H720"/><path d="M200 40V320M330 40V320M460 40V320M590 40V320M720 40V320"/></g>
 <g class="cx-axis-labels"><text x="395" y="370" text-anchor="middle">Number of keys (n) →</text><text transform="translate(20 180) rotate(-90)" text-anchor="middle">Relative work →</text><text x="62" y="337" text-anchor="end">0</text><text x="62" y="254" text-anchor="end">25</text><text x="62" y="184" text-anchor="end">50</text><text x="62" y="114" text-anchor="end">75</text><text x="62" y="44" text-anchor="end">100</text><text x="70" y="337" text-anchor="middle">1</text><text x="200" y="337" text-anchor="middle">200</text><text x="330" y="337" text-anchor="middle">400</text><text x="460" y="337" text-anchor="middle">600</text><text x="590" y="337" text-anchor="middle">800</text><text x="720" y="337" text-anchor="middle">1000</text></g>
 <path id="cxLinear" class="cx-line cx-linear" d=""/><path id="cxBtreeArea" class="cx-area" d=""/><path id="cxBtree" class="cx-line cx-btree" d=""/>
 <circle id="cxCursorB" r="6" cx="70" cy="320" class="cx-point cx-point-b"/><circle id="cxCursorL" r="6" cx="70" cy="320" class="cx-point cx-point-l"/></svg></div>
 <div class="cx-legend"><span><i class="cx-swatch green"></i>B-Tree: logarithmic growth</span><span><i class="cx-swatch burgundy"></i>Linear scan: O(n)</span></div>
 <div class="cx-controls"><button class="b p" id="cxReplay" type="button">↻ Replay animation</button><span id="cxStatus">The curves will draw when this page opens.</span></div></article>
 <aside class="card cx-side"><div class="section-kicker">Complexity at a glance</div><h2>Big-O summary</h2><div class="cx-complexity-list">
 <div class="cx-row"><span>Search</span><b>O(log<sub>m</sub> n)</b><small>Follow one root-to-leaf path.</small></div>
 <div class="cx-row"><span>Insertion</span><b>O(log<sub>m</sub> n)</b><small>Find the leaf; splits can travel up the tree.</small></div>
 <div class="cx-row"><span>Deletion</span><b>O(log<sub>m</sub> n)</b><small>Rebalancing may propagate toward the root.</small></div>
 <div class="cx-row"><span>Traversal</span><b>O(n)</b><small>Every key is visited once.</small></div>
 <div class="cx-row"><span>Space</span><b>O(n)</b><small>All stored keys and tree nodes.</small></div></div>
 <div class="cx-note"><b>What is m?</b> It is the maximum number of keys allowed in one node in this visualizer. A larger branching factor means fewer levels.</div></aside></section>
 <section class="cx-details"><article class="card"><div class="section-kicker">Why logarithmic?</div><h3>The tree branches out</h3><p>Each internal node directs the search into one of several children. Instead of checking keys one by one, each level eliminates a large part of the search space. The height is therefore logarithmic in the number of keys.</p></article>
 <article class="card"><div class="section-kicker">Two kinds of work</div><h3>CPU work vs. disk access</h3><p>Within a node, its keys are searched (often by binary search). Across the tree, the number of node visits is proportional to its height. B-Trees are designed to keep that height small, especially when nodes correspond to disk blocks.</p></article>
 <article class="card"><div class="section-kicker">Read the graph carefully</div><h3>Illustrative, not benchmark data</h3><p>The graph normalizes the input range to show the shape of growth. It compares logarithmic and linear growth—not measured runtime in milliseconds. Actual time also depends on node size, implementation, and hardware.</p></article></section>`;
}
function cxAnimate(){
 const b=document.querySelector('#cxBtree'),area=document.querySelector('#cxBtreeArea'),line=document.querySelector('#cxLinear'),dotB=document.querySelector('#cxCursorB'),dotL=document.querySelector('#cxCursorL'),status=document.querySelector('#cxStatus');
 if(!b||!line)return;
 const X=70,Y=320,W=650,H=280,logPts=[],linPts=[];
 for(let i=0;i<=1000;i+=5){const x=X+i/1000*W;logPts.push([x,Y-Math.log2(i+1)/Math.log2(1001)*H]);linPts.push([x,Y-i/1000*H]);}
 const path=pts=>pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 const bp=path(logPts),lp=path(linPts);b.setAttribute('d',bp);line.setAttribute('d',lp);area.setAttribute('d',bp+` L ${X+W} ${Y} L ${X} ${Y} Z`);
 function replay(){
  [b,line].forEach(p=>{const len=p.getTotalLength();p.style.transition='none';p.style.strokeDasharray=len;p.style.strokeDashoffset=len;});
  area.style.transition='none';area.style.opacity='0';dotB.style.opacity='0';dotL.style.opacity='0';void b.getBoundingClientRect();
  [b,line].forEach(p=>{p.style.transition='stroke-dashoffset 2.8s cubic-bezier(.2,.7,.2,1)';p.style.strokeDashoffset='0';});
  area.style.transition='opacity 1.2s ease 1.5s';area.style.opacity='1';status.textContent='Drawing logarithmic and linear growth…';
  const start=performance.now(),duration=2800;function tick(now){const t=Math.min(1,(now-start)/duration),i=Math.min(logPts.length-1,Math.floor(t*(logPts.length-1))),[xb,yb]=logPts[i],[xl,yl]=linPts[i];dotB.setAttribute('cx',xb);dotB.setAttribute('cy',yb);dotL.setAttribute('cx',xl);dotL.setAttribute('cy',yl);dotB.style.opacity='1';dotL.style.opacity='1';if(t<1)requestAnimationFrame(tick);else status.textContent='Done — notice how slowly the B-Tree curve rises.';}requestAnimationFrame(tick);
 }
 document.querySelector('#cxReplay').onclick=replay;replay();
}
