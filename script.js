/* shared behaviour: mobile nav, copy email, scroll spy */
(function () {
  var btn = document.querySelector('[data-nav-toggle]');
  var panel = document.getElementById(btn && btn.getAttribute('aria-controls'));
  if (btn && panel) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
    panel.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { btn.setAttribute('aria-expanded', 'false'); panel.hidden = true; }
    });
  }

  var copy = document.querySelector('[data-copy]');
  if (copy) {
    copy.addEventListener('click', function () {
      var text = copy.getAttribute('data-copy');
      var done = function () {
        var t = document.getElementById('toast');
        if (!t) return;
        t.textContent = 'Email copied';
        t.classList.add('is-visible');
        setTimeout(function () { t.classList.remove('is-visible'); }, 1600);
      };
      if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, done); } else { done(); }
    });
  }

  var links = [].slice.call(document.querySelectorAll('.nav a, .mast-nav a, .rail-link'));
  if (links.length && 'IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      (byId[id] = byId[id] || []).push(a);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var set = byId[en.target.id];
        if (!set) return;
        links.forEach(function (a) { a.removeAttribute('aria-current'); a.classList.remove('is-current'); });
        set.forEach(function (a) { a.setAttribute('aria-current', 'true'); a.classList.add('is-current'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
