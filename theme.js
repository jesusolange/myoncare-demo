/* Light / dark theme: follows the system until the user picks one, then remembers it. */
(function () {
  var KEY = 'myoncare-theme', root = document.documentElement;
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function system() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  function apply(mode) {
    root.setAttribute('data-theme', mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#121117' : '#ffffff');
    document.querySelectorAll('[data-theme-select]').forEach(function (select) { select.value = mode; });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      var dark = mode === 'dark';
      b.setAttribute('aria-label', t(dark ? 'lightSwitch' : 'darkSwitch'));
      b.title = t(dark ? 'lightMode' : 'darkMode');
    });
  }
  function choose(t) {
    try { localStorage.setItem(KEY, t); } catch (err) {}
    apply(t);
  }
  var preferred = stored();
  apply(preferred === 'light' || preferred === 'dark' ? preferred : system());
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () { if (!stored()) apply(system()); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-theme-toggle]');
    if (!b) return;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    choose(next);
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches('[data-theme-select]')) choose(e.target.value);
  });
  function refresh() { apply(root.getAttribute('data-theme')); }
  languageListeners.push(refresh);
  document.addEventListener('DOMContentLoaded', refresh);
})();
