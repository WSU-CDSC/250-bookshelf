// Search, filter and sort the pre-rendered bookshelf table. Filters are kept in
// the address bar (?q=&outcome=&access=&sort=) so a filtered view can be shared.
(function () {
  var form = document.querySelector('.controls');
  var tbody = document.querySelector('tbody');
  if (!form || !tbody) return;
  var rows = Array.prototype.slice.call(tbody.rows);
  var shown = document.getElementById('shown');
  var empty = document.querySelector('.empty');
  var total = rows.length;

  var params = new URLSearchParams(location.search);
  ['q', 'outcome', 'access', 'sort'].forEach(function (k) {
    if (params.has(k) && form.elements[k]) form.elements[k].value = params.get(k);
  });

  function apply() {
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
    var sorted = rows.slice().sort(function (a, b) {
      return sort === 'asc' ? a.dataset.year - b.dataset.year : b.dataset.year - a.dataset.year;
    });
    sorted.forEach(function (tr) { tbody.appendChild(tr); });
    if (shown) {
      shown.firstChild.nodeValue = (n === total ? 'Showing all ' + total : 'Showing ' + n + ' of ' + total) + ' titles · ';
    }
    if (empty) empty.hidden = n !== 0;

    var p = new URLSearchParams();
    if (q) p.set('q', form.elements.q.value.trim());
    if (outcome) p.set('outcome', outcome);
    if (access) p.set('access', access);
    if (sort !== 'desc') p.set('sort', sort);
    var qs = p.toString();
    history.replaceState(null, '', qs ? '?' + qs : location.pathname);
  }

  form.addEventListener('input', apply);
  form.addEventListener('change', apply);
  apply();
})();
