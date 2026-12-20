(function () {
  try {
    var r = document.documentElement;
    var t = localStorage.getItem('theme');
    if (t) r.dataset.theme = t;
  } catch (e) {}
})();
