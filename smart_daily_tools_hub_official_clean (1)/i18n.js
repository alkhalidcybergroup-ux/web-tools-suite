(function () {
  window.setSiteLanguage = function () {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  };

  document.addEventListener('DOMContentLoaded', function () {
    window.setSiteLanguage();
  });
})();
