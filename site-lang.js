// Shared language persistence for pages without their own switchLanguage.
// The choice is stored once under the site-wide key 'siteLang' (fr | zh),
// so it follows the visitor to every page of the site.
(function () {
  var KEY = 'siteLang';
  function getLang() {
    try { return localStorage.getItem(KEY) || 'fr'; } catch (e) { return 'fr'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  function updateToggle(lang) {
    document.querySelectorAll('.lang-btn').forEach(function (b) { b.classList.remove('active'); });
    var fr = document.getElementById('langFr');
    var zh = document.getElementById('langZh');
    if (lang === 'fr' && fr) fr.classList.add('active');
    if (lang === 'zh' && zh) zh.classList.add('active');
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
  }
  function applyDataAttrs(lang) {
    document.querySelectorAll('[data-fr]').forEach(function (el) {
      var v = el.getAttribute(lang === 'zh' ? 'data-zh' : 'data-fr');
      if (v !== null) el.textContent = v;
    });
  }
  function applyLang(lang) {
    saveLang(lang);
    updateToggle(lang);
    if (typeof window.translations === 'object' && window.translations && window.translations[lang]) {
      var data = window.translations[lang];
      Object.keys(data).forEach(function (key) {
        var el = document.getElementById(key);
        if (el) el.textContent = data[key];
      });
    }
    applyDataAttrs(lang);
  }
  window.switchLanguage = applyLang;
  window.setLang = applyLang;
  document.addEventListener('DOMContentLoaded', function () { applyLang(getLang()); });
})();
