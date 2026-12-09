// Card Renderers (00 Programme Gateway through 06 Immersion)
(function () {
  function renderFilterBanner(activeSem, countShown, totalLabel) {
    if (activeSem === 'all') return '';
    var resetBtn = !window.GSEA_HUB_STATE.locked
      ? '<button type="button" onclick="window.setGlobalSemester(\'all\')" class="px-2.5 py-1 rounded-none bg-white hover:bg-slate-50 border border-slate-300 text-[11px] font-semibold text-slate-800 cursor-pointer transition-colors">Show All Semesters</button>'
      : '<span class="font-mono text-[10px] font-semibold text-[#0284c7]">Locked to Moodle Group</span>';
    return '<div class="px-3.5 py-2 rounded-none bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-2">' +
      '<span class="text-xs font-semibold text-slate-900">Filtering for <strong>' + window.escHtml(activeSem.toUpperCase()) + '</strong> (' + countShown + ' ' + window.escHtml(totalLabel) + ')</span>' +
      resetBtn +
    '</div>';
  }

  function renderCard00Guide(d, activeSem) {
    var notice = d.weeklyNotice || {};
    var semesters = d.semesters || [];

    var semesterTiles = semesters.map(function (s) {
      return '<a href="' + window.escHtml(s.materialsUrl) + '" target="_blank" rel="noopener noreferrer" class="min-h-[115px] sm:min-h-[130px] p-3.5 sm:p-4 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white border border-[#0284c7] flex flex-col justify-between transition-colors no-underline">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="font-mono text-xs font-semibold uppercase tracking-wider text-sky-100">' + window.escHtml(s.code) + '</span>' +
          '<span class="font-mono text-sm text-white" aria-hidden="true">&rarr;</span>' +
        '</div>' +
        '<div>' +
          '<div class="text-base sm:text-lg font-bold tracking-tight leading-snug text-white">Access ' + window.escHtml(s.title) + '</div>' +
          '<div class="font-mono text-[11px] text-sky-100 mt-1">' + window.escHtml(s.tracks) + '</div>' +
        '</div>' +
      '</a>';
    }).join('');

    return '<div class="space-y-4 flex-1 flex flex-col justify-between">' +
      '<div class="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-3.5 items-stretch">' +
        '<div class="md:col-span-8 bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-5 flex flex-col justify-between space-y-3">' +
          '<div class="space-y-2">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 00 &bull; STUDENT PORTAL GATEWAY</span>' +
              '<span class="font-mono text-[10.5px] font-semibold text-[#0284c7]">ENAC e-Campus Linked</span>' +
            '</div>' +
            '<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug">Everything You Need for GSEA English in One Place</h2>' +
            '<p class="text-xs text-slate-700 leading-relaxed">Access your semester course materials and administration, join your track forum, train independently in all 5 self-study hubs, and explore global news, cinema, and English immersion. Choose your semester below to open your course hub directly.</p>' +
          '</div>' +
          '<div class="p-2.5 rounded-none bg-sky-50 border border-sky-200 border-l-2 border-l-[#009FE3] flex flex-wrap items-center justify-between gap-2 text-xs">' +
            '<div class="min-w-0">' +
              '<span class="font-mono text-[10px] font-semibold uppercase text-[#0284c7] mr-2">' + window.escHtml(notice.week || 'Weekly Focus') + '</span>' +
              '<strong class="text-slate-900">' + window.escHtml(notice.headline || '') + '</strong>' +
            '</div>' +
            '<span class="text-[11px] text-slate-700">' + window.escHtml(notice.statement || '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="md:col-span-4 w-full h-full min-h-[200px] max-h-[260px] aspect-[4/3] rounded-none overflow-hidden border border-slate-200 bg-slate-100">' +
          '<img src="images/hub_home.jpg" alt="ENAC GSEA Global Student Hub" class="w-full h-full object-cover">' +
        '</div>' +
      '</div>' +

      '<div class="semester-access-grid grid grid-cols-2 sm:grid-cols-4 gap-3">' +
        semesterTiles +
      '</div>' +
    '</div>';
  }

  function renderCard01Semesters(d, activeSem) {
    var allSems = d.semesters || [];
    var visible = activeSem === 'all'
      ? allSems
      : allSems.filter(function (s) { return s.id === activeSem; });

    var gridCls = visible.length === 1 ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-3.5';
    var cardsHtml = visible.map(function (s) {
      return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-5 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="font-mono tabular-nums text-[10.5px] font-semibold px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(s.code) + '</span>' +
            '<span class="font-mono text-[10.5px] font-semibold text-slate-600">' + window.escHtml(s.tracks) + '</span>' +
          '</div>' +
          '<h3 class="text-base font-bold text-slate-900">' + window.escHtml(s.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(s.summary) + '</p>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2 pt-2.5 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(s.materialsUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold no-underline transition-colors">' + window.escHtml(s.materialsLabel) + ' &rarr;</a>' +
          '<a href="' + window.escHtml(s.adminUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-none bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-semibold no-underline transition-colors">' + window.escHtml(s.adminLabel) + '</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 01 &bull; COURSE MATERIALS &amp; ADMIN</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">Semesters 1–4 Courses &amp; Administration</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">Open Course Decks &amp; Timetables</span>' +
      '</div>' +
      renderFilterBanner(activeSem, visible.length, 'semester space shown') +
      '<div class="' + gridCls + '">' + cardsHtml + '</div>' +
    '</div>';
  }

  function renderCard02Forums(d, activeSem) {
    var allForums = d.forums || [];
    var visible = activeSem === 'all'
      ? allForums
      : allForums.filter(function (f) { return f.semester === activeSem; });

    var cardsHtml = visible.map(function (f) {
      return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-4 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<span class="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(f.badge) + '</span>' +
          '<h3 class="text-sm font-bold text-slate-900 leading-snug">' + window.escHtml(f.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(f.desc) + '</p>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(f.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold no-underline transition-colors">Open Forum on Moodle &rarr;</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 02 &bull; TRACK FORUMS</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">Course Discussion &amp; Announcement Forums</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">6 Track Forums (S1–S4)</span>' +
      '</div>' +
      renderFilterBanner(activeSem, visible.length, 'track forum(s) shown') +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">' + cardsHtml + '</div>' +
    '</div>';
  }

  function renderCard03SelfStudy(d) {
    var list = d.selfStudy || [];
    var cardsHtml = list.map(function (ss) {
      return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-4 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<span class="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(ss.tag) + '</span>' +
          '<h3 class="text-sm font-bold text-slate-900 leading-snug">' + window.escHtml(ss.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(ss.desc) + '</p>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(ss.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold no-underline transition-colors">' + window.escHtml(ss.btnLabel) + ' &rarr;</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 03 &bull; SELF-STUDY TRAINING BAYS</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">Listening, Vocabulary, TOEIC &amp; MTF Hubs</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">All 5 Open to S1–S4</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">' + cardsHtml + '</div>' +
    '</div>';
  }

  function renderCard04News(d) {
    var genList = (d.news && d.news.general) || [];
    var avList = (d.news && d.news.aviation) || [];

    function colHtml(label, badgeCls, items) {
      return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-4 space-y-3">' +
        '<div class="flex items-center justify-between border-b border-slate-200 pb-2">' +
          '<h3 class="text-sm font-bold text-slate-900">' + window.escHtml(label) + '</h3>' +
          '<span class="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-none border ' + badgeCls + '">' + items.length + ' Sources</span>' +
        '</div>' +
        '<div class="space-y-2.5">' +
          items.map(function (it) {
            return '<div class="p-3 rounded-none bg-white border border-slate-200 space-y-1.5">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="font-mono text-[10px] font-semibold text-slate-500">' + window.escHtml(it.source) + '</span>' +
                '<span class="font-mono text-[10px] text-[#0284c7] font-semibold">' + window.escHtml(it.tag) + '</span>' +
              '</div>' +
              '<h4 class="text-xs sm:text-sm font-bold text-slate-900 leading-snug">' + window.escHtml(it.title) + '</h4>' +
              '<p class="text-[11.5px] text-slate-600 leading-snug">' + window.escHtml(it.summary) + '</p>' +
              '<div class="pt-1">' +
                '<a href="' + window.escHtml(it.url) + '" target="_blank" rel="noopener noreferrer" class="text-xs font-semibold text-[#0284c7] hover:underline no-underline">Read Article / Open Feed &rarr;</a>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 04 &bull; GLOBAL NEWS</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">Global News — General &amp; Aviation</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">Updated Weekly</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        colHtml('Global News — General', 'bg-sky-50 text-[#0284c7] border-sky-200', genList) +
        colHtml('Global News — Aviation', 'bg-white text-slate-700 border-slate-200', avList) +
      '</div>' +
    '</div>';
  }

  function renderCard05Culture(d) {
    var items = (d.films || []).concat(d.cultureExtra || []);
    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 05 &bull; CULTURE &amp; CINEMA</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">Curated Cinema, Podcasts &amp; Culture Picks</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">Broader Cultural Perspective</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
        items.map(function (it) {
          return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-4 flex flex-col justify-between gap-2.5">' +
            '<div class="space-y-1">' +
              '<span class="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-none bg-white text-slate-700 border border-slate-200">' + window.escHtml(it.badge) + '</span>' +
              '<h3 class="text-sm font-bold text-slate-900 mt-1">' + window.escHtml(it.title) + '</h3>' +
              '<div class="text-[11px] font-semibold text-[#0284c7]">' + window.escHtml(it.credits) + '</div>' +
              '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(it.desc) + '</p>' +
            '</div>' +
            '<div class="pt-2 border-t border-slate-200/80">' +
              '<a href="' + window.escHtml(it.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold no-underline transition-colors">Explore Pick &rarr;</a>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderCard06Immersion(d) {
    var im = d.immersion || {};
    var highlights = (im.highlights || []).map(function (h) {
      return '<span class="px-2.5 py-0.5 rounded-none bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">' + window.escHtml(h) + '</span>';
    }).join('');
    var actionLinks = (im.actions || []).map(function (a) {
      var cls = a.primary
        ? 'bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white border-[#009FE3]'
        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300';
      return '<a href="' + window.escHtml(a.url) + '" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-none border text-xs font-semibold no-underline transition-colors ' + cls + '">' + window.escHtml(a.label) + ' &rarr;</a>';
    }).join('');

    return '<div class="flex-1 flex flex-col justify-between gap-4">' +
      '<div class="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-3.5 items-stretch">' +
        '<div class="md:col-span-8 px-3 py-4 sm:p-5 bg-slate-50/60 border border-slate-200 rounded-none flex flex-col justify-between space-y-4">' +
          '<div class="space-y-2.5">' +
            '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(im.tag || 'IMMERSION') + '</span>' +
            '<h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug">' + window.escHtml(im.title || 'English Immersion') + '</h2>' +
            '<p class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + window.escHtml(im.description || '') + '</p>' +
          '</div>' +
          '<div class="space-y-1.5">' +
            '<div class="font-mono text-[10px] font-semibold uppercase text-slate-500">Focus Areas</div>' +
            '<div class="flex flex-wrap gap-1.5">' + highlights + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="md:col-span-4 w-full h-full min-h-[200px] max-h-[260px] aspect-[4/3] rounded-none overflow-hidden border border-slate-200 bg-slate-100">' +
          '<img src="images/hub_immersion.jpg" alt="ENAC English Immersion" class="w-full h-full object-cover">' +
        '</div>' +
      '</div>' +
      '<div class="bg-slate-50/60 border border-slate-200 rounded-none p-4 flex flex-wrap items-center justify-between gap-2.5">' +
        '<div class="flex flex-wrap items-center gap-2">' + actionLinks + '</div>' +
        '<span class="font-mono text-[11px] font-semibold text-slate-500">Open to All Cohorts (S1–S4)</span>' +
      '</div>' +
    '</div>';
  }

  function renderCard07Documents(d) {
    var sections = d.documents || [];
    var sectionHtml = sections.map(function (sec) {
      var itemsHtml = (sec.items || []).map(function (item) {
        return '<div class="bg-slate-50/60 border border-slate-200 rounded-none px-3 py-4 sm:p-4 flex flex-col justify-between gap-3">' +
          '<div class="space-y-1.5">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(item.code) + '</span>' +
              '<span class="font-mono text-[10.5px] font-semibold text-slate-500">' + window.escHtml(item.meta || '') + '</span>' +
            '</div>' +
            '<h4 class="text-sm font-bold text-slate-900 leading-snug">' + window.escHtml(item.title) + '</h4>' +
            '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(item.desc) + '</p>' +
          '</div>' +
          '<div class="pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2">' +
            '<span class="font-mono text-[10px] uppercase tracking-wider text-slate-400">' + window.escHtml(sec.category) + ' &bull; PDF</span>' +
            '<a href="' + window.escHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-none bg-[#009FE3] hover:bg-[#0284c7] active:bg-[#0369a1] text-white text-xs font-semibold no-underline transition-colors">Open PDF &rarr;</a>' +
          '</div>' +
        '</div>';
      }).join('');

      return '<div class="space-y-3">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-none bg-white border border-slate-200 border-l-2 border-l-[#009FE3]">' +
          '<div class="min-w-0">' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">' + window.escHtml(sec.category) + '</span>' +
              '<h3 class="text-sm sm:text-base font-bold text-slate-900">' + window.escHtml(sec.title) + '</h3>' +
            '</div>' +
            '<p class="text-xs text-slate-600 mt-1">' + window.escHtml(sec.description || '') + '</p>' +
          '</div>' +
          '<span class="font-mono text-[11px] font-semibold text-slate-500 shrink-0">' + (sec.items || []).length + ' PDFs</span>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' + itemsHtml + '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-4">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-none bg-sky-50 text-[#0284c7] border border-sky-200">CARD 07 &bull; DOCUMENTS</span>' +
          '<h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-900 mt-1">ENAC Documents &amp; Regulatory Reference Library</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-semibold text-slate-500">ENAC Docs Repository</span>' +
      '</div>' +
      sectionHtml +
    '</div>';
  }

  window.renderGlobalCard = function (card, activeSem, containerEl) {
    var d = window.GSEA_GLOBAL_DATA || {};
    if (card.idx === 0) containerEl.innerHTML = renderCard00Guide(d, activeSem);
    else if (card.idx === 1) containerEl.innerHTML = renderCard01Semesters(d, activeSem);
    else if (card.idx === 2) containerEl.innerHTML = renderCard02Forums(d, activeSem);
    else if (card.idx === 3) containerEl.innerHTML = renderCard03SelfStudy(d);
    else if (card.idx === 4) containerEl.innerHTML = renderCard04News(d);
    else if (card.idx === 5) containerEl.innerHTML = renderCard05Culture(d);
    else if (card.idx === 6) containerEl.innerHTML = renderCard06Immersion(d);
    else containerEl.innerHTML = renderCard07Documents(d);
  };
})();
