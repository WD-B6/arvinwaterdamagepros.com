(function () {
  var t = document.querySelector('.navtoggle');
  var m = document.getElementById('mobilemenu');
  if (!t || !m) { return; }
  function setOpen(open) {
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    m.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
  }
  t.addEventListener('click', function () { setOpen(t.getAttribute('aria-expanded') !== 'true'); });
  m.addEventListener('click', function (e) { if (e.target.tagName === 'A') { setOpen(false); } });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) { if (e.matches) { setOpen(false); } });
})();
