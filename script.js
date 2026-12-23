(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Theme toggle
  document.querySelector('.theme-btn').addEventListener('click', function () {
    var current = root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // Experience filter
  var filters = document.querySelector('.filters');
  var jobs = document.querySelectorAll('.timeline > li');
  var status = document.getElementById('filter-status');
  filters.hidden = false;
  filters.addEventListener('click', function (e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var filter = btn.dataset.filter;
    var shown = 0;
    jobs.forEach(function (job) {
      var match = filter === 'all' || job.dataset.tags.split(' ').indexOf(filter) !== -1;
      job.hidden = !match;
      if (match) shown++;
    });
    filters.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    status.textContent = shown + ' roles shown';
  });

  // Copy email
  var copyBtn = document.getElementById('copy-email');
  if (navigator.clipboard) {
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText('kosmos.briones@gmail.com').then(
        function () { copyBtn.textContent = 'Copied'; },
        function () { copyBtn.textContent = 'Copy failed'; }
      );
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
