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

  window.toggleDeckFullScreen = function () {
    var docEl = document.documentElement;
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (docEl.requestFullscreen) docEl.requestFullscreen();
      else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  };

  function updateDeckFsIcons() {
    var isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    var expandIcon = document.getElementById('deck-fs-icon-expand');
    var compressIcon = document.getElementById('deck-fs-icon-compress');
    var btn = document.getElementById('deck-fullscreen-btn');
    if (expandIcon) expandIcon.classList.toggle('hidden', isFs);
    if (compressIcon) compressIcon.classList.toggle('hidden', !isFs);
    if (btn) btn.title = isFs ? 'Exit Fullscreen' : 'Toggle Fullscreen';
  }

  document.addEventListener('fullscreenchange', updateDeckFsIcons);
  document.addEventListener('webkitfullscreenchange', updateDeckFsIcons);

  document.addEventListener('DOMContentLoaded', function () {
    if (window.GSEA_GLOBAL_SCORM) window.GSEA_GLOBAL_SCORM.init();
    if (window.renderGlobalHub) window.renderGlobalHub();
  });
})();
