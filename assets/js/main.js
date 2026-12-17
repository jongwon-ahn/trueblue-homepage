(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('#steps li'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { steps.forEach(function (s) { s.classList.add('on'); }); }
  else {
    var i = 0;
    var tick = function () {
      if (i >= steps.length) { steps.forEach(function (s) { s.classList.remove('on'); }); i = 0; }
      else { steps[i].classList.add('on'); i++; }
    };
    tick(); setInterval(tick, 1100);
  }
  document.querySelectorAll('.copy').forEach(function (b) {
    var label = b.lastChild;
    b.addEventListener('click', function () {
      var el = document.getElementById(b.getAttribute('data-copy'));
      var txt = el.textContent.trim();
      var set = function (t) { label.nodeValue = t; setTimeout(function () { label.nodeValue = '복사'; }, 1600); };
      var fallback = function () { var r = document.createRange(); r.selectNodeContents(el); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); set('선택됨'); };
      try { navigator.clipboard.writeText(txt).then(function () { set('복사됨'); }, fallback); } catch (e) { fallback(); }
    });
  });
})();
