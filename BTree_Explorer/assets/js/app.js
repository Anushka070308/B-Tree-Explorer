/* Router */
function route() {
    RUN++; const h = location.hash || '#/'; document.querySelectorAll('nav .lk a').forEach(a => a.classList.toggle('on', a.getAttribute('href') == h));
    window.scrollTo(0, 0);
    if (h == '#/insert') { $('#app').innerHTML = vI(); redraw() }
    else if (h == '#/learn') { $('#app').innerHTML = vL() + vLTrace(); traceBuild(); TRACE.i = 0; traceRender() }
    else if (h == '#/practice') { $('#app').innerHTML = vPractice(); practiceReset() }
    else if (h == '#/compare') { $('#app').innerHTML = vC(); renderCmp() }
    else if (h == '#/complexity') { $('#app').innerHTML = vComplexity(); cxAnimate() }
    else { $('#app').innerHTML = vH(); draw($('#dashTree'), S.root, {}) }
}
addEventListener('hashchange', route); S.keys = [...SAMPLE]; S.root = build(S.keys, S.m); route();
