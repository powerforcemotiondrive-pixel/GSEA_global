// 7-Card Global Hub Configuration & Shared Utilities
(function () {
  function getCards() {
    var d = window.GSEA_GLOBAL_DATA || {};
    var forumCount = (d.forums || []).length;
    var ssCount = (d.selfStudy || []).length;
    var semCount = (d.semesters || []).length;
    var docCount = (d.documents || []).reduce(function (sum, sec) {
      return sum + ((sec.items || []).length);
    }, 0);
    return [
      {
        idx: 0,
        num: '00',
        tag: 'START HERE',
        shortTitle: 'Programme Gateway',
        title: 'Welcome to the ENAC GSEA Global Student Hub',
        subtitle: '00 — Programme Gateway & Direct Moodle Links',
        image: 'images/hub_home.jpg',
        meta: 'GUIDE'
      },
      {
        idx: 1,
        num: '01',
        tag: 'COURSES & ADMIN',
        shortTitle: 'Semesters 1–4 & Admin',
        title: 'Semester 1–4 Course Materials & Administration',
        subtitle: '01 — Direct Course Decks, Timetables & Evaluation Rotas',
        image: 'images/hub_semesters.jpg',
        meta: semCount + ' Semesters'
      },
      {
        idx: 2,
        num: '02',
        tag: 'TRACK FORUMS',
        shortTitle: 'Track Forums',
        title: 'Official Cohort & Track Discussion Forums',
        subtitle: '02 — S1 AG/AT, S2 AG/AAS, S3 AT & S4 AP Forums',
        image: 'images/hub_forums.jpg',
        meta: forumCount + ' Forums'
      },
      {
        idx: 3,
        num: '03',
        tag: 'SELF-STUDY',
        shortTitle: 'Self-Study Bays',
        title: 'Independent Self-Study & Exam Training Hubs',
        subtitle: '03 — Listening, AAS Vocab, AG Vocab, TOEIC & MTF',
        image: 'images/hub_selfstudy.jpg',
        meta: ssCount + ' Hubs'
      },
      {
        idx: 4,
        num: '04',
        tag: 'GLOBAL NEWS',
        shortTitle: 'Global News',
        title: 'Global News — General & Aviation Reading',
        subtitle: '04 — Weekly World Headlines & Aviation Safety Briefings',
        image: 'images/hub_news.jpg',
        meta: 'News'
      },
      {
        idx: 5,
        num: '05',
        tag: 'CULTURE & MEDIA',
        shortTitle: 'Culture & Cinema',
        title: 'Culture, Cinema & Independent Listening',
        subtitle: '05 — Curated Films, Podcasts & Cultural Perspectives',
        image: 'images/hub_culture.jpg',
        meta: 'Culture'
      },
      {
        idx: 6,
        num: '06',
        tag: 'IMMERSION',
        shortTitle: 'English Immersion',
        title: 'ENAC English Immersion & Spoken Practice',
        subtitle: '06 — Speaking Events, Mobility Prep & Daily Exposure',
        image: 'images/hub_immersion.jpg',
        meta: 'Immersion'
      },
      {
        idx: 7,
        num: '07',
        tag: 'DOCUMENTS',
        shortTitle: 'Documents',
        title: 'ENAC Documents & Regulatory Reference Library',
        subtitle: '07 — Documents & EASA Easy Access Rules',
        image: 'images/hub_home.jpg',
        meta: docCount + ' Docs'
      }
    ];
  }

  window.escHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  window.GSEA_GLOBAL_CONFIG = {
    getCards: getCards
  };
})();
