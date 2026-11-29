// Card Renderers (00 Programme Gateway through 06 Immersion)
(function () {
  function renderFilterBanner(activeSem, countShown, totalLabel) {
    if (activeSem === 'all') return '';
    var resetBtn = !window.GSEA_HUB_STATE.locked
      ? '<button type="button" onclick="window.setGlobalSemester(\'all\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-300 text-[11px] font-bold text-emerald-900 cursor-pointer">Show All Semesters</button>'
      : '<span class="font-mono text-[10px] font-bold text-emerald-800">Locked to Moodle Group</span>';
    return '<div class="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">' +
      '<span class="text-xs font-bold text-emerald-950">Filtering for <strong>' + window.escHtml(activeSem.toUpperCase()) + '</strong> (' + countShown + ' ' + window.escHtml(totalLabel) + ')</span>' +
      resetBtn +
    '</div>';
  }

  function renderCard00Guide(d, activeSem) {
    var notice = d.weeklyNotice || {};
    var cohortNote = activeSem === 'all'
      ? 'Select your semester (<strong>S1–S4</strong>) in the ribbon above to filter course decks and forums for your group.'
      : 'Currently filtered for <strong>' + window.escHtml(activeSem.toUpperCase()) + '</strong>. Use the ribbon above to switch semesters anytime.';

    return '<div class="space-y-3.5 flex-1 flex flex-col justify-between">' +
      '<div class="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">' +
        '<div class="md:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-2.5">' +
          '<div class="space-y-1.5">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
              '<span class="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 00 &bull; STUDENT PORTAL GATEWAY</span>' +
              '<span class="font-mono text-[10.5px] font-bold text-emerald-700">ENAC e-Campus Linked</span>' +
            '</div>' +
            '<h2 class="text-lg sm:text-xl font-black text-slate-900 leading-tight">Everything You Need for GSEA English in One Place</h2>' +
            '<p class="text-xs text-slate-700 leading-relaxed">Access your semester course materials and administration, join your track forum, train independently in all 5 self-study hubs, and explore global news, cinema, and English immersion. ' + cohortNote + '</p>' +
          '</div>' +
          '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">' +
            '<div class="min-w-0">' +
              '<span class="font-mono text-[10px] font-bold uppercase text-emerald-900 mr-2">' + window.escHtml(notice.week || 'Weekly Focus') + '</span>' +
              '<strong class="text-slate-900">' + window.escHtml(notice.headline || '') + '</strong>' +
            '</div>' +
            '<span class="text-[11px] text-emerald-900">' + window.escHtml(notice.statement || '') + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="md:col-span-4 relative rounded-2xl overflow-hidden border border-slate-200 bg-emerald-950 min-h-[150px]">' +
          '<img src="images/hub_home.jpg" alt="ENAC GSEA Global Student Hub" class="w-full h-full object-cover">' +
          '<div class="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/30 to-transparent"></div>' +
          '<div class="absolute bottom-3 left-3 right-3 text-white">' +
            '<div class="font-mono text-[10px] font-bold text-emerald-300 uppercase">Département LH / LAN</div>' +
            '<div class="text-sm font-black leading-tight mt-0.5">Semesters 1–4 Portal</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">' +
          '<div class="flex items-center gap-2">' +
            '<span class="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-emerald-900 text-white">01</span>' +
            '<h3 class="text-xs sm:text-sm font-black text-slate-900">Course Materials &amp; Admin</h3>' +
          '</div>' +
          '<p class="text-xs text-slate-600 leading-snug">Direct links to <strong>Semester 1–4</strong> lesson hubs, weekly timetables, and oral evaluation rotas.</p>' +
        '</div>' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">' +
          '<div class="flex items-center gap-2">' +
            '<span class="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-emerald-900 text-white">02</span>' +
            '<h3 class="text-xs sm:text-sm font-black text-slate-900">Track Forums (6 Channels)</h3>' +
          '</div>' +
          '<p class="text-xs text-slate-600 leading-snug">Jump directly into <strong>S1 AG/AT</strong>, <strong>S2 AG/AAS</strong>, <strong>S3 AT</strong>, or <strong>S4 AP</strong> class discussion forums.</p>' +
        '</div>' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">' +
          '<div class="flex items-center gap-2">' +
            '<span class="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-emerald-900 text-white">03</span>' +
            '<h3 class="text-xs sm:text-sm font-black text-slate-900">5 Independent Self-Study Bays</h3>' +
          '</div>' +
          '<p class="text-xs text-slate-600 leading-snug">Train anytime with <strong>Listening</strong>, <strong>AAS Vocab</strong>, <strong>AG Vocab</strong>, <strong>TOEIC</strong>, and <strong>MTF</strong>.</p>' +
        '</div>' +
        '<div class="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs space-y-1">' +
          '<div class="flex items-center gap-2">' +
            '<span class="font-mono text-[10px] font-black px-2 py-0.5 rounded bg-emerald-900 text-white">04–06</span>' +
            '<h3 class="text-xs sm:text-sm font-black text-slate-900">News, Culture &amp; Immersion</h3>' +
          '</div>' +
          '<p class="text-xs text-slate-600 leading-snug">Read <strong>General &amp; Aviation News</strong>, explore weekly cinema picks, and join English Immersion activities.</p>' +
        '</div>' +
      '</div>' +

      '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex flex-wrap items-center gap-2">' +
          '<button type="button" onclick="window.selectGlobalCard(1)" class="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer transition-colors">Semesters &amp; Admin &rarr;</button>' +
          '<button type="button" onclick="window.selectGlobalCard(2)" class="px-3 py-2 rounded-lg bg-white hover:bg-emerald-50 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition-colors">Track Forums (6)</button>' +
          '<button type="button" onclick="window.selectGlobalCard(3)" class="px-3 py-2 rounded-lg bg-white hover:bg-emerald-50 border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer transition-colors">Self-Study Bays (5)</button>' +
          '<button type="button" onclick="window.selectGlobalCard(4)" class="px-3 py-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-white text-xs font-bold cursor-pointer transition-colors">Global News &amp; Culture</button>' +
        '</div>' +
        '<span class="font-mono text-[11px] text-slate-500">' + window.escHtml((d.meta && d.meta.groupFilterNote) || '') + '</span>' +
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
      return '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="font-mono text-[10.5px] font-black px-2 py-0.5 rounded bg-emerald-900 text-white">' + window.escHtml(s.code) + '</span>' +
            '<span class="font-mono text-[10.5px] font-bold text-emerald-800">' + window.escHtml(s.tracks) + '</span>' +
          '</div>' +
          '<h3 class="text-base font-black text-slate-900">' + window.escHtml(s.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(s.summary) + '</p>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(s.materialsUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold no-underline transition-colors">' + window.escHtml(s.materialsLabel) + ' &rarr;</a>' +
          '<a href="' + window.escHtml(s.adminUrl) + '" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-50 border border-slate-300 text-slate-800 text-xs font-bold no-underline transition-colors">' + window.escHtml(s.adminLabel) + '</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 01 &bull; COURSE MATERIALS &amp; ADMIN</span>' +
          '<h2 class="text-lg sm:text-xl font-black text-slate-900 mt-1">Semesters 1–4 Courses &amp; Administration</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-bold text-slate-500">Open Course Decks &amp; Timetables</span>' +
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
      return '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">' + window.escHtml(f.badge) + '</span>' +
          '<h3 class="text-sm font-black text-slate-900 leading-snug">' + window.escHtml(f.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(f.desc) + '</p>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(f.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold no-underline transition-colors">Open Forum on Moodle &rarr;</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 02 &bull; TRACK FORUMS</span>' +
          '<h2 class="text-lg sm:text-xl font-black text-slate-900 mt-1">Course Discussion &amp; Announcement Forums</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-bold text-slate-500">6 Track Forums (S1–S4)</span>' +
      '</div>' +
      renderFilterBanner(activeSem, visible.length, 'track forum(s) shown') +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">' + cardsHtml + '</div>' +
    '</div>';
  }

  function renderCard03SelfStudy(d) {
    var list = d.selfStudy || [];
    var cardsHtml = list.map(function (ss) {
      return '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3">' +
        '<div class="space-y-1.5">' +
          '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">' + window.escHtml(ss.tag) + '</span>' +
          '<h3 class="text-sm font-black text-slate-900 leading-snug">' + window.escHtml(ss.title) + '</h3>' +
          '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(ss.desc) + '</p>' +
        '</div>' +
        '<div class="pt-2 border-t border-slate-200/80">' +
          '<a href="' + window.escHtml(ss.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold no-underline transition-colors">' + window.escHtml(ss.btnLabel) + ' &rarr;</a>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 03 &bull; SELF-STUDY TRAINING BAYS</span>' +
          '<h2 class="text-lg sm:text-xl font-black text-slate-900 mt-1">Listening, Vocabulary, TOEIC &amp; MTF Hubs</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-bold text-slate-500">All 5 Open to S1–S4</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">' + cardsHtml + '</div>' +
    '</div>';
  }

  function renderCard04News(d) {
    var genList = (d.news && d.news.general) || [];
    var avList = (d.news && d.news.aviation) || [];

    function colHtml(label, badgeCls, items) {
      return '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">' +
        '<div class="flex items-center justify-between border-b border-slate-200 pb-2">' +
          '<h3 class="text-sm font-black text-slate-900">' + window.escHtml(label) + '</h3>' +
          '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded border ' + badgeCls + '">' + items.length + ' Sources</span>' +
        '</div>' +
        '<div class="space-y-2.5">' +
          items.map(function (it) {
            return '<div class="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="font-mono text-[10px] font-bold text-slate-500">' + window.escHtml(it.source) + '</span>' +
                '<span class="font-mono text-[10px] text-emerald-800 font-bold">' + window.escHtml(it.tag) + '</span>' +
              '</div>' +
              '<h4 class="text-xs sm:text-sm font-black text-slate-900 leading-snug">' + window.escHtml(it.title) + '</h4>' +
              '<p class="text-[11.5px] text-slate-600 leading-snug">' + window.escHtml(it.summary) + '</p>' +
              '<div class="pt-1">' +
                '<a href="' + window.escHtml(it.url) + '" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-emerald-700 hover:underline no-underline">Read Article / Open Feed &rarr;</a>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 04 &bull; GLOBAL NEWS</span>' +
          '<h2 class="text-lg sm:text-xl font-black text-slate-900 mt-1">Global News — General &amp; Aviation</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-bold text-slate-500">Updated Weekly</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
        colHtml('Global News — General', 'bg-sky-100 text-sky-900 border-sky-200', genList) +
        colHtml('Global News — Aviation', 'bg-emerald-100 text-emerald-900 border-emerald-200', avList) +
      '</div>' +
    '</div>';
  }

  function renderCard05Culture(d) {
    var items = (d.films || []).concat(d.cultureExtra || []);
    return '<div class="space-y-3.5">' +
      '<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">' +
        '<div>' +
          '<span class="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">CARD 05 &bull; CULTURE &amp; CINEMA</span>' +
          '<h2 class="text-lg sm:text-xl font-black text-slate-900 mt-1">Curated Cinema, Podcasts &amp; Culture Picks</h2>' +
        '</div>' +
        '<span class="font-mono text-xs font-bold text-slate-500">Broader Cultural Perspective</span>' +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">' +
        items.map(function (it) {
          return '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-2.5">' +
            '<div class="space-y-1">' +
              '<span class="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200">' + window.escHtml(it.badge) + '</span>' +
              '<h3 class="text-sm font-black text-slate-900 mt-1">' + window.escHtml(it.title) + '</h3>' +
              '<div class="text-[11px] font-semibold text-emerald-800">' + window.escHtml(it.credits) + '</div>' +
              '<p class="text-xs text-slate-600 leading-relaxed">' + window.escHtml(it.desc) + '</p>' +
            '</div>' +
            '<div class="pt-2 border-t border-slate-200/80">' +
              '<a href="' + window.escHtml(it.url) + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-3 py-1.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold no-underline transition-colors">Explore Pick &rarr;</a>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderCard06Immersion(d) {
    var im = d.immersion || {};
    var highlights = (im.highlights || []).map(function (h) {
      return '<span class="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-700">' + window.escHtml(h) + '</span>';
    }).join('');
    var actionLinks = (im.actions || []).map(function (a) {
      var cls = a.primary
        ? 'bg-emerald-700 hover:bg-emerald-800 text-white border-emerald-700'
        : 'bg-white hover:bg-emerald-50 text-slate-800 border-slate-300';
      return '<a href="' + window.escHtml(a.url) + '" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg border text-xs font-bold no-underline transition-colors ' + cls + '">' + window.escHtml(a.label) + ' &rarr;</a>';
    }).join('');

    return '<div class="flex-1 flex flex-col justify-between gap-4">' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">' +
        '<div class="p-5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between space-y-4">' +
          '<div class="space-y-2.5">' +
            '<span class="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-200">' + window.escHtml(im.tag || 'IMMERSION') + '</span>' +
            '<h2 class="text-xl sm:text-2xl font-black text-slate-900 leading-snug">' + window.escHtml(im.title || 'English Immersion') + '</h2>' +
            '<p class="text-xs sm:text-sm text-slate-700 leading-relaxed">' + window.escHtml(im.description || '') + '</p>' +
          '</div>' +
          '<div class="space-y-1.5">' +
            '<div class="font-mono text-[10px] font-bold uppercase text-slate-500">Focus Areas</div>' +
            '<div class="flex flex-wrap gap-1.5">' + highlights + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="relative rounded-2xl overflow-hidden border border-slate-200 bg-emerald-950 min-h-[220px] max-h-[340px]">' +
          '<img src="images/hub_immersion.jpg" alt="ENAC English Immersion" class="w-full h-full object-cover">' +
          '<div class="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/20 to-transparent"></div>' +
          '<div class="absolute bottom-3 left-3 right-3 flex items-center justify-between">' +
            '<span class="font-mono text-[10.5px] font-black px-2.5 py-1 rounded bg-emerald-950/90 text-white border border-white/20">CARD 06</span>' +
            '<span class="font-mono text-[10.5px] font-bold text-emerald-300">Active Spoken English</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2.5">' +
        '<div class="flex flex-wrap items-center gap-2">' + actionLinks + '</div>' +
        '<span class="font-mono text-[11px] font-bold text-slate-500">Open to All Cohorts (S1–S4)</span>' +
      '</div>' +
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
    else containerEl.innerHTML = renderCard06Immersion(d);
  };
})();
