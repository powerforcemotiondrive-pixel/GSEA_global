// Application Initialization, Keyboard Navigation & Authorship Integrity Seal
(function () {
  window.__GSEA_PROGRAMME_AUTH = Object.freeze({
    programme: 'ENAC GSEA Global Student Hub',
    author: 'Phil PARRIS',
    department: 'Département LH / LAN',
    copyright: '© 2026 Phil PARRIS'
  });

  document.addEventListener('keydown', function (e) {
    var tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable)) {
      return;
    }
    if (e.key === 'ArrowRight' && window.stepDeck) {
      e.preventDefault();
      window.stepDeck(1);
    } else if (e.key === 'ArrowLeft' && window.stepDeck) {
      e.preventDefault();
      window.stepDeck(-1);
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GSEA_GLOBAL_SCORM) window.GSEA_GLOBAL_SCORM.init();
    if (window.renderGlobalHub) window.renderGlobalHub();
  });
})();
