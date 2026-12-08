// Core 690px Cockpit Deck Controller, Cohort Filter & Global Search
(function () {
  var selectedIdx = 0;
  var searchQuery = '';

  function renderSemesterFilterBar() {
    var groupEl = document.getElementById('semester-filter-group');
    if (!groupEl) return;
    var activeSem = window.GSEA_HUB_STATE.semester || 'all';
    var locked = !!window.GSEA_HUB_STATE.locked;
    var options = locked
      ? [{ id: activeSem, label: activeSem.toUpperCase() + ' (Group)' }]
      : [
          { id: 'all', label: 'All' },
          { id: 's1', label: 'S1' },
          { id: 's2', label: 'S2' },
          { id: 's3', label: 'S3' },
          { id: 's4', label: 'S4' }
        ];

    groupEl.innerHTML = options.map(function (opt) {
      var isAct = activeSem === opt.id;
      var cls = isAct
        ? 'text-white font-semibold border-b-2 border-[#009FE3]'
        : 'text-slate-400 hover:text-white font-medium border-b-2 border-transparent';
      var disAttr = locked ? 'disabled ' : '';
      return '<button type="button" role="tab" aria-selected="' + (isAct ? 'true' : 'false') + '" onclick="window.setGlobalSemester(\'' + opt.id + '\')" ' + disAttr + 'class="px-1 py-1 rounded-none text-xs font-mono transition-colors cursor-pointer ' + cls + '">' + window.escHtml(opt.label) + '</button>';
    }).join('');
  }

  function renderSidebarMenu(cards) {
    var menuEl = document.getElementById('deck-menu');
    if (!menuEl) return;
    var searchActive = searchQuery.trim().length >= 2;
    var html = [];

    cards.forEach(function (c) {
      if (c.idx === 0) {
        html.push('<div class="px-3 pt-1 pb-1 text-[10px] font-mono uppercase tracking-wider text-slate-400">Gateway &amp; Courses</div>');
      } else if (c.idx === 3) {
        html.push('<div class="px-3 pt-2 mt-1.5 pb-1 text-[10px] font-mono uppercase tracking-wider text-slate-400 border-t border-slate-200/80">Study &amp; Media</div>');
      }

      var isActive = c.idx === selectedIdx && !searchActive;
      var stripCls = isActive
        ? 'bg-white text-slate-900 font-semibold border-l-2 border-[#009FE3]'
        : 'border-l-2 border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900';
      var numCls = isActive ? 'text-[#009FE3]' : 'text-slate-400';

      html.push(
        '<button type="button" onclick="window.selectGlobalCard(' + c.idx + ')" class="w-full px-3 py-1.5 rounded-none text-left flex items-baseline gap-2.5 text-[13px] cursor-pointer transition-colors ' + stripCls + '">' +
          '<span class="font-mono tabular-nums text-[11px] shrink-0 ' + numCls + '">' + window.escHtml(c.num) + '</span>' +
          '<span class="truncate">' + window.escHtml(c.shortTitle) + '</span>' +
        '</button>'
      );
    });

    menuEl.innerHTML = html.join('');
  }

  function renderSearchPanel(d) {
    var q = searchQuery.trim().toLowerCase();
    var hits = [];

    (d.semesters || []).forEach(function (s) {
      var hay = (s.title + ' ' + s.tracks + ' ' + s.summary).toLowerCase();
      if (hay.indexOf(q) !== -1) {
        hits.push({ tag: s.code + ' • COURSE', title: s.title + ' — ' + s.tracks, desc: s.summary, url: s.materialsUrl, btn: s.materialsLabel });
        hits.push({ tag: s.code + ' • ADMIN', title: s.title + ' Administration & Timetables', desc: 'Rosters, room schedules, and Formative Evaluation rotas.', url: s.adminUrl, btn: s.adminLabel });
      }
    });
    (d.forums || []).forEach(function (f) {
      if ((f.title + ' ' + f.desc + ' ' + f.badge).toLowerCase().indexOf(q) !== -1) {
        hits.push({ tag: f.badge + ' • FORUM', title: f.title, desc: f.desc, url: f.url, btn: 'Open Forum' });
      }
    });
    (d.selfStudy || []).forEach(function (ss) {
      if ((ss.title + ' ' + ss.desc + ' ' + ss.tag).toLowerCase().indexOf(q) !== -1) {
        hits.push({ tag: 'SELF-STUDY', title: ss.title, desc: ss.desc, url: ss.url, btn: ss.btnLabel });
      }
    });
    (d.news && d.news.general || []).concat(d.news && d.news.aviation || []).forEach(function (n) {
      if ((n.title + ' ' + n.summary + ' ' + n.source).toLowerCase().indexOf(q) !== -1) {
        hits.push({ tag: n.source, title: n.title, desc: n.summary, url: n.url, btn: 'Read Article' });
      }
    });
    (d.films || []).concat(d.cultureExtra || []).forEach(function (c) {
      if ((c.title + ' ' + c.desc + ' ' + c.credits).toLowerCase().indexOf(q) !== -1) {
        hits.push({ tag: c.badge, title: c.title, desc: c.desc, url: c.url, btn: 'View Recommendation' });
      }
    });
    if (d.immersion && (d.immersion.title + ' ' + d.immersion.description).toLowerCase().indexOf(q) !== -1) {
      hits.push({ tag: 'IMMERSION', title: d.immersion.title, desc: d.immersion.description, url: d.immersion.actions[0].url, btn: 'Open Immersion Hub' });
    }

    var limited = hits.slice(0, 10);
    var gridHtml = limited.length === 0
      ? '<div class="p-6 rounded-none bg-slate-50 border border-slate-200 text-center text-xs text-slate-600">No links matched &ldquo;' + window.escHtml(searchQuery) + '&rdquo;. Try keywords such as <em>AG</em>, <em>AAS</em>, <em>AT</em>, <em>AP</em>, <em>TOEIC</em>, <em>Listening</em>, <em>Forum</em>, or <em>Immersion</em>.</div>'
      : '<div class="grid grid-cols-1 md:grid-cols-2 gap-3">' +
          limited.map(function (h) {
            return '<div class="px-3 py-4 sm:p-4 rounded-none bg-slate-50/60 border border-slate-200 flex flex-col justify-between gap-2">' +
              '<div>' +
                '<span class="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(h.tag) + '</span>' +
                '<h3 class="text-xs sm:text-sm font-bold text-slate-900 mt-1.5">' + window.escHtml(h.title) + '</h3>' +
                '<p class="text-[11.5px] text-slate-600 mt-1 leading-snug">' + window.escHtml(h.desc) + '</p>' +
              '</div>' +
              '<div class="pt-2 border-t border-slate-200/70 flex justify-end">' +
                '<a href="' + window.escHtml(h.url) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-[11px] font-semibold no-underline transition-colors">' + window.escHtml(h.btn) + ' &rarr;</a>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>';

    return '<div class="space-y-4">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">Quick Directory Search</span>' +
          '<h2 class="text-lg font-bold tracking-tight text-slate-900 mt-1">Results (' + hits.length + ') for &ldquo;' + window.escHtml(searchQuery) + '&rdquo;</h2>' +
        '</div>' +
        '<button type="button" onclick="window.clearGlobalSearch()" class="px-3 py-1.5 rounded-none bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-semibold text-slate-800 cursor-pointer transition-colors">Clear Search</button>' +
      '</div>' +
      gridHtml +
    '</div>';
  }

  window.renderGlobalHub = function () {
    var d = window.GSEA_GLOBAL_DATA || {};
    var cards = window.GSEA_GLOBAL_CONFIG.getCards();
    if (selectedIdx < 0) selectedIdx = 0;
    if (selectedIdx >= cards.length) selectedIdx = cards.length - 1;
    var activeCard = cards[selectedIdx] || cards[0];
    var activeSem = window.GSEA_HUB_STATE.semester || 'all';

    var subEl = document.getElementById('deck-subtitle');
    if (subEl) subEl.textContent = activeCard.subtitle;

    var footerStatusEl = document.getElementById('footer-status');
    if (footerStatusEl) {
      var semLabel = activeSem === 'all' ? 'All Semesters' : activeSem.toUpperCase();
      footerStatusEl.textContent = 'Active: ' + activeCard.shortTitle + ' (' + semLabel + ')';
    }

    renderSemesterFilterBar();
    renderSidebarMenu(cards);

    var mainPanel = document.getElementById('deck-main-panel');
    if (!mainPanel) return;

    if (searchQuery.trim().length >= 2) {
      mainPanel.innerHTML = renderSearchPanel(d);
      return;
    }

    if (window.renderGlobalCard) {
      window.renderGlobalCard(activeCard, activeSem, mainPanel);
    }
  };

  window.selectGlobalCard = function (idx) {
    var cards = window.GSEA_GLOBAL_CONFIG.getCards();
    if (idx < 0 || idx >= cards.length) return;
    selectedIdx = idx;
    searchQuery = '';
    var inp = document.getElementById('global-quick-search');
    if (inp) inp.value = '';
    window.renderGlobalHub();
  };

  window.stepDeck = function (delta) {
    var cards = window.GSEA_GLOBAL_CONFIG.getCards();
    var next = selectedIdx + delta;
    if (next < 0) next = 0;
    if (next >= cards.length) next = cards.length - 1;
    window.selectGlobalCard(next);
  };

  window.setGlobalSemester = function (sem) {
    if (window.GSEA_HUB_STATE.locked) return;
    window.GSEA_GLOBAL_SCORM.saveSemester(sem);
    window.renderGlobalHub();
  };

  window.onGlobalSearch = function (val) {
    searchQuery = val || '';
    window.renderGlobalHub();
    var inp = document.getElementById('global-quick-search');
    if (inp) {
      inp.focus();
      try { inp.setSelectionRange(searchQuery.length, searchQuery.length); } catch (e) {}
    }
  };

  window.clearGlobalSearch = function () {
    searchQuery = '';
    var inp = document.getElementById('global-quick-search');
    if (inp) inp.value = '';
    window.renderGlobalHub();
  };
})();
