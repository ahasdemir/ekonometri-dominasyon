(function () {
  var tema = null;
  try {
    tema = localStorage.getItem('eko303-tema');
  } catch (e) {}
  if (tema !== 'karanlik' && tema !== 'aydinlik') {
    tema = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'karanlik'
      : 'aydinlik';
  }
  document.documentElement.setAttribute('data-tema', tema);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', tema === 'karanlik' ? '#151C18' : '#E8EFE6');
})();
