// Search, filter and sort the pre-rendered bookshelf table. Filters are kept in
// the address bar (?q=&outcome=&access=&sort=) so a filtered view can be shared.
// The visible count updates at once; the screen-reader announcement waits until
// typing pauses, so it isn't read out on every keystroke.
(function () {
  var form = document.querySelector('.bk-controls');
  var tbody = document.querySelector('.bk-titles tbody');
  if (!form || !tbody) return;
  var rows = Array.prototype.slice.call(tbody.rows);
  var shown = document.getElementById('bk-shown');
  var status = document.getElementById('bk-status');
  var empty = document.querySelector('.bk-empty');
  var total = rows.length;
  var timer = null;
  // A cover that fails to load becomes the same gray card as a title with no cover.
  tbody.addEventListener('error', function (e) {
    var img = e.target;
    if (img.tagName !== 'IMG') return;
    var card = document.createElement('span');
    card.className = 'bk-cover bk-cover--none';
    card.setAttribute('aria-hidden', 'true');
    card.textContent = img.getAttribute('data-year');
    img.replaceWith(card);
  }, true);

  var params = new URLSearchParams(location.search);
  ['q', 'outcome', 'access', 'sort'].forEach(function (k) {
    var el = form.elements[k];
    if (!params.has(k) || !el) return;
    // Ignore a value no option has, so an edited link can't leave a filter blank.
    if (el.tagName === 'SELECT' && !Array.prototype.some.call(el.options,
        function (o) { return o.value === params.get(k); })) return;
    el.value = params.get(k);
  });

  function apply(announce) {
    var q = form.elements.q.value.trim().toLowerCase();
    var outcome = form.elements.outcome.value;
    var access = form.elements.access.value;
    var sort = form.elements.sort.value;
    var n = 0;
    rows.forEach(function (tr) {
      var ok = (!outcome || tr.dataset.outcome === outcome) &&
        (!access || (' ' + tr.dataset.access + ' ').indexOf(' ' + access + ' ') !== -1) &&
        (!q || tr.dataset.text.indexOf(q) !== -1);
      tr.hidden = !ok;
      if (ok) n++;
    });
    rows.slice().sort(function (a, b) {
      return sort === 'asc' ? a.dataset.year - b.dataset.year : b.dataset.year - a.dataset.year;
    }).forEach(function (tr) { tbody.appendChild(tr); });

    var msg = n === total ? 'Showing all ' + total + ' titles' : 'Showing ' + n + ' of ' + total + ' titles';
    if (shown) shown.textContent = msg;
    if (empty) empty.hidden = n !== 0;
    if (announce && status) {
      clearTimeout(timer);
      timer = setTimeout(function () { status.textContent = msg; }, 600);
    }

    var p = new URLSearchParams();
    if (q) p.set('q', form.elements.q.value.trim());
    if (outcome) p.set('outcome', outcome);
    if (access) p.set('access', access);
    if (sort !== 'desc') p.set('sort', sort);
    var qs = p.toString();
    history.replaceState(null, '', qs ? '?' + qs : location.pathname);
  }

  form.addEventListener('input', function () { apply(true); });
  form.addEventListener('change', function () { apply(true); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  apply(false);
})();
