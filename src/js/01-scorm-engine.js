// SCORM 1.2 Runtime & Semester Group Filter Persistence
(function () {
  var STORAGE_KEY = 'enac_gsea_global_hub_v1';
  var scormApi = null;

  function findScorm(win) {
    var tries = 0;
    while (win && tries < 10) {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) win = win.parent;
      else break;
      tries++;
    }
    return (win && win.opener && win.opener.API) ? win.opener.API : null;
  }

  window.GSEA_HUB_STATE = {
    semester: 'all',
    locked: false
  };

  function resolveInitialSemester() {
    if (typeof window.__GSEA_LOCKED_SEMESTER === 'string' && window.__GSEA_LOCKED_SEMESTER) {
      window.GSEA_HUB_STATE.semester = window.__GSEA_LOCKED_SEMESTER;
      window.GSEA_HUB_STATE.locked = true;
      return;
    }
    try {
      if (typeof window.location !== 'undefined' && window.location.search) {
        var params = new URLSearchParams(window.location.search);
        var qSem = (params.get('semester') || '').toLowerCase();
        if (['s1', 's2', 's3', 's4', 'all'].indexOf(qSem) !== -1) {
          window.GSEA_HUB_STATE.semester = qSem;
          return;
        }
      }
    } catch (e) {}
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        var saved = localStorage.getItem(STORAGE_KEY);
        if (saved && ['s1', 's2', 's3', 's4', 'all'].indexOf(saved) !== -1) {
          window.GSEA_HUB_STATE.semester = saved;
        }
      }
    } catch (e) {}
  }

  function init() {
    resolveInitialSemester();
    try {
      scormApi = findScorm(window);
      if (scormApi) {
        scormApi.LMSInitialize('');
        scormApi.LMSSetValue('cmi.core.lesson_status', 'completed');
        scormApi.LMSCommit('');
      }
    } catch (e) {}
  }

  function saveSemester(sem) {
    window.GSEA_HUB_STATE.semester = sem;
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        localStorage.setItem(STORAGE_KEY, sem);
      }
    } catch (e) {}
    try {
      if (scormApi) {
        scormApi.LMSSetValue('cmi.suspend_data', JSON.stringify({ sem: sem }));
        scormApi.LMSCommit('');
      }
    } catch (e) {}
  }

  window.addEventListener('beforeunload', function () {
    try {
      if (scormApi) {
        scormApi.LMSCommit('');
        scormApi.LMSFinish('');
      }
    } catch (e) {}
  });

  window.GSEA_GLOBAL_SCORM = {
    init: init,
    saveSemester: saveSemester
  };
})();
