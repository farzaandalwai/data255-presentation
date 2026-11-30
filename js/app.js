/* DATA 255 Team 4 — reveal.js setup. Runs offline: every library is in ../vendor. */
(function () {
  var printing = /print-pdf/i.test(window.location.search);

  Reveal.initialize({
    width: 1600, height: 900, margin: 0.03, minScale: 0.2, maxScale: 2.0,
    center: false, hash: true, history: false, controls: false, progress: true, slideNumber: false,
    keyboard: true, overview: true, touch: true, help: true,
    transition: 'cine', transitionSpeed: 'default', backgroundTransition: 'none',   // 'cine' = zoom-and-pan camera move (css/theme.css)
    parallaxBackgroundImage: printing ? '' : 'assets/canvas.svg',                    // faint dotted canvas that drifts with the camera
    parallaxBackgroundSize: '3600px 1200px', parallaxBackgroundVertical: 0,
    autoAnimateDuration: 0.9, autoAnimateEasing: 'cubic-bezier(.2,.7,.2,1)',
    fragments: true, fragmentInURL: false, showNotes: false,   // slides build themselves (no fragments)
    pdfSeparateFragments: false, pdfMaxPagesPerSlide: 1,
    highlight: { highlightOnLoad: true },
    plugins: [RevealHighlight]
  });

  // Count-up for big numbers (slide 8). The HTML already holds the final value, so print and no-JS show it.
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-countup'));
    var dec = parseInt(el.getAttribute('data-decimals') || '1', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var t0 = null, dur = 1400;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = (0).toFixed(dec) + suffix;
    setTimeout(function () { requestAnimationFrame(step); }, 450);       // start once the camera move has landed
    setTimeout(function () { el.textContent = target.toFixed(dec) + suffix; }, 450 + dur + 150);
  }
  function enter(slide) {
    if (printing || !slide) return;
    slide.querySelectorAll('[data-countup]').forEach(countUp);
  }
  Reveal.on('ready', function (e) { enter(e.currentSlide); });
  Reveal.on('slidechanged', function (e) { enter(e.currentSlide); });
})();
