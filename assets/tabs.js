// 頁內選擇：點卡片才展開對應步驟（沒有 JS 時全部顯示）
(function () {
  var groups = document.querySelectorAll('[data-tabs]');
  if (!groups.length) return;
  document.documentElement.classList.add('js-tabs');
  function show(id, scroll) {
    var pane = document.getElementById(id);
    if (!pane || !pane.classList.contains('pane')) return false;
    var group = pane.getAttribute('data-group');
    document.querySelectorAll('.pane[data-group="' + group + '"]').forEach(function (p) {
      p.classList.toggle('open', p === pane);
    });
    document.querySelectorAll('[data-tabs="' + group + '"] [data-tab]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-tab') === id);
      a.setAttribute('aria-expanded', a.getAttribute('data-tab') === id ? 'true' : 'false');
    });
    document.querySelectorAll('.pick-hint').forEach(function (h) { h.classList.add('done'); });
    if (scroll) pane.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return true;
  }
  document.querySelectorAll('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var id = a.getAttribute('data-tab');
      history.replaceState(null, '', '#' + id);
      show(id, true);
    });
  });
  if (location.hash) show(location.hash.slice(1), false);
})();
