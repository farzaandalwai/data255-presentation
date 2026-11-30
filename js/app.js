/* DATA 255 Team 4 — reveal.js setup (public web version: no speaker notes). */
(function () {
  var printing = /print-pdf/i.test(window.location.search);

  Reveal.initialize({
    width: 1600, height: 900, margin: 0.03, minScale: 0.2, maxScale: 2.0,
    center: false, hash: true, history: false, controls: false, progress: true, slideNumber: false,
    keyboard: true, overview: true, touch: true, help: true,
    transition: 'fade', transitionSpeed: 'default', backgroundTransition: 'fade',
    autoAnimateDuration: 0.9, autoAnimateEasing: 'cubic-bezier(.2,.7,.2,1)',
    fragmentInURL: true, showNotes: false,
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
    requestAnimationFrame(step);
    setTimeout(function () { el.textContent = target.toFixed(dec) + suffix; }, dur + 150);
  }
  function enter(slide) {
    if (printing || !slide) return;
    slide.querySelectorAll('[data-countup]').forEach(countUp);
  }
  Reveal.on('ready', function (e) { enter(e.currentSlide); });
  Reveal.on('slidechanged', function (e) { enter(e.currentSlide); });
})();
