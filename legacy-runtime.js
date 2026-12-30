/* Existing site behaviours retained after the React tree mounts. */

(function () {
  'use strict';
  var KEY = 'subh_project_hub_v5', THEME = 'subh_hub_theme';

  // Code samples are plain strings. Never write a literal closing script tag inside them;
  // write it as "<\/script>" or the browser ends this script early and prints the rest as text.
  var STARTER = [
    { id:'neon-run', name:'neon_run', language:'HTML', pinned:true,
      description:'Canvas runner game with jumping and score tracking.',
      repoUrl:'https://github.com/airforce-subh-pandey/neon_run',
      demoUrl:'https://airforce-subh-pandey.github.io/neon_run/neon_run.html',
      code:'Neon Run browser-game source preview. Open the live demo to play.' },
    { id:'cgpacalculator', name:'cgpacalculator', language:'HTML', pinned:true,
      description:'Grades and CGPA calculator.',
      repoUrl:'https://github.com/airforce-subh-pandey/cgpacalculator',
      demoUrl:'https://airforce-subh-pandey.github.io/cgpacalculator/grades.html',
      code:'<!DOCTYPE html>\n<html>\n<head><title>Grades & CGPA</title></head>\n<body>\n  <h1>Grades & CGPA Calculator</h1>\n</body>\n</html>' },
    { id:'expenses', name:'expenses', language:'HTML', pinned:true,
      description:'Daily expense tracker.',
      repoUrl:'https://github.com/airforce-subh-pandey/expenses',
      demoUrl:'https://airforce-subh-pandey.github.io/expenses/expenses.html',
      code:'<!DOCTYPE html>\n<html>\n<head><title>Expenses</title></head>\n<body>\n  <h1>Expense Tracker</h1>\n</body>\n</html>' },
    { id:'snake-server', name:'snake-server', language:'JavaScript', pinned:false,
      description:'Real-time WebSocket server for multiplayer Snake rooms and state sync.',
      repoUrl:'https://github.com/airforce-subh-pandey/snake-server', demoUrl:'',
      code:"const WebSocket = require('ws');\nconst wss = new WebSocket.Server({ port: 8080 });\nconst rooms = new Map();\n\nwss.on('connection', (socket) => {\n  socket.on('message', (raw) => {\n    try {\n      const data = JSON.parse(raw.toString());\n      if (data.type === 'join' && data.room) {\n        if (!rooms.has(data.room)) rooms.set(data.room, new Set());\n        rooms.get(data.room).add(socket);\n        socket.room = data.room;\n      } else if (socket.room && rooms.has(socket.room)) {\n        for (const client of rooms.get(socket.room)) {\n          if (client !== socket && client.readyState === WebSocket.OPEN) {\n            client.send(JSON.stringify(data));\n          }\n        }\n      }\n    } catch (err) {\n      console.error('Invalid message:', err);\n    }\n  });\n  socket.on('close', () => {\n    if (socket.room && rooms.has(socket.room)) rooms.get(socket.room).delete(socket);\n  });\n});\nconsole.log('Snake server running on ws://localhost:8080');" },
    { id:'ultimate-game-arcade', name:'ultimate-game-arcade', language:'HTML', pinned:true,
      description:'Browser game launcher hosting interactive mini-games and scoreboards.',
      repoUrl:'https://github.com/airforce-subh-pandey/ultimate-game-arcade',
      demoUrl:'https://airforce-subh-pandey.github.io/ultimate-game-arcade/',
      code:'<!DOCTYPE html>\n<html>\n<head><title>Arcade</title></head>\n<body><h1>Ultimate Game Arcade</h1></body>\n</html>' },
    { id:'taskflow-py', name:'taskflow.py', language:'Python', pinned:false,
      description:'Python task and workflow helper.',
      repoUrl:'https://github.com/airforce-subh-pandey/taskflow.py', demoUrl:'',
      code:'tasks = []\n\ndef add_task(name):\n    tasks.append({"name": name, "done": False})\n    return tasks\n\nprint(add_task("Write the first task"))' }
  ];
  // Permanent live projects: re-inserted on every load on every device, and always loaded from the live URL,
  // so any update you push to GitHub Pages shows up everywhere without touching this file.
  var LIVE = [
    { id:'saferoute-emergency-ops', name:'SafeRoute Emergency Ops', language:'HTML', pinned:true, live:true,
      description:'Emergency operations dashboard for incident reporting, response-team coordination, shared live incident data, GPS location sharing and route planning.',
      repoUrl:'https://github.com/AIRFORCE-SUBH-PANDEY/thehubofwebs/blob/main/saferoute.html',
      demoUrl:'https://airforce-subh-pandey.github.io/thehubofwebs/saferoute.html',
      code:'SafeRoute Emergency Operations — incident queue, team dispatch, live cloud sync, GPS and route planning.' },
    {"id":"smart-campus-lost-found","name":"Smart Campus – Lost & Found","language":"HTML","pinned":false,"live":false,"description":"Campus lost and found management system with item reporting, keyword search, JSON persistence, weighted match scoring and summary reports.","repoUrl":"https://github.com/AIRFORCE-SUBH-PANDEY/thehubofwebs/blob/main/smart-campus.html","demoUrl":"https://airforce-subh-pandey.github.io/thehubofwebs/smart-campus.html","code":"Interactive browser-based Smart Campus portal. Open the live demo to report, search and match items."},
    { id:'nostalgic-chess', name:'Nostalgic Chess', language:'HTML', pinned:true, live:true,
      description:'A full-screen 3D chess experience with classic Windows-inspired menus, animated wooden pieces, legal-move highlights, computer and local play, and adjustable difficulty.',
      repoUrl:'https://github.com/airforce-subh-pandey/ultimate-game-arcade/blob/main/chess-titans.html',
      demoUrl:'https://airforce-subh-pandey.github.io/ultimate-game-arcade/chess-titans.html',
      code:'Loading the live chess game...' },
    { id:'omnimathsolver', name:'OmniMath Solver', language:'HTML', pinned:true, live:true,
      description:'Polished symbolic mathematics workbench for derivatives, integrals, differential equations, limits, equations and matrices.',
      repoUrl:'https://github.com/airforce-subh-pandey/omnimathsolver',
      demoUrl:'https://airforce-subh-pandey.github.io/omnimathsolver/',
      code:'Loading the latest code from GitHub Pages...' },
    { id:'taskflow-web', name:'TaskFlow', language:'HTML', pinned:true, live:true,
      description:'Priority-aware task and workflow manager with due dates, dependency resolution, urgency scoring, filters and live workload statistics.',
      repoUrl:'https://github.com/airforce-subh-pandey/taskflow.py/blob/HEAD/taskflow.html',
      demoUrl:'https://airforce-subh-pandey.github.io/taskflow.py/taskflow.html',
      code:'Loading the browser edition...' }
  ];
  var LC = { HTML:'#ff7a45', JavaScript:'#f7c948', Python:'#4a90e2', Other:'#9a9ab0' };
  var WORDS = ['games.', 'tools.', 'servers.', 'ideas.'];
  // Technologies and platforms represented across the showcased projects.
  var tech = ['HTML', 'CSS', 'JavaScript', 'Python', 'Canvas', 'WebSockets', 'Node.js', 'GitHub Pages', 'localStorage'];

  var items = [], lang = 'ALL', viewCode = '', io;
  var $ = function (id) { return document.getElementById(id); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function cleanRepoUrl(value) {
    var url = String(value || '').toLowerCase();
    return url.charAt(url.length - 1) === '/' ? url.slice(0, -1) : url;
  }
  function ensureLive() {
    // Migrate saved project URLs from the previous GitHub username before rendering links.
    var liveIds = LIVE.map(function (p) { return p.id; });
    var liveRepos = LIVE.map(function (p) { return cleanRepoUrl(p.repoUrl); });
    var seenIds = Object.create(null), seenRepos = Object.create(null);
    var extras = items.map(function (p) {
      p = clone(p);
      ['repoUrl','demoUrl'].forEach(function (key) {
        if (typeof p[key] === 'string') {
          p[key] = p[key]
            .split('pandey-subh-1808.github.io').join('airforce-subh-pandey.github.io')
            .split('github.com/pandey-subh-1808/').join('github.com/airforce-subh-pandey/');
        }
      });
      return p;
    }).filter(function (p) {
      var repo = cleanRepoUrl(p.repoUrl);
      if (liveIds.indexOf(p.id) >= 0 || (repo && liveRepos.indexOf(repo) >= 0)) return false;
      if (seenIds[p.id] || (repo && seenRepos[repo])) return false;
      seenIds[p.id] = true;
      if (repo) seenRepos[repo] = true;
      return true;
    });
    items = LIVE.map(clone).concat(extras);
  }
  function save() { ensureLive(); try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var p = JSON.parse(raw); if (Array.isArray(p) && p.length) { items = p; ensureLive(); try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} return; } }
    } catch (e) {}
    items = clone(STARTER); save();
  }
  function safeUrl(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  function normalize(p) {
    return {
      id: String(p.id || ('p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6))),
      name: String(p.name || 'untitled'), language: String(p.language || 'Other'),
      description: String(p.description || ''), repoUrl: safeUrl(p.repoUrl),
      demoUrl: safeUrl(p.demoUrl || p.htmlUrl), pinned: !!p.pinned, live: !!p.live, code: String(p.code || '')
    };
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  function find(id) { return items.filter(function (p) { return p.id === id; })[0]; }

  /* typing headline */
  (function typer() {
    var node = $('type'), w = 0, i = 0, del = false;
    if (reduce) { node.textContent = WORDS[0]; node.style.animation = 'none'; return; }
    (function step() {
      var word = WORDS[w];
      node.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(step, 1400); }
      if (del && i === 0) { del = false; w = (w + 1) % WORDS.length; }
      i += del ? -1 : 1;
      setTimeout(step, del ? 45 : 95);
    })();
  })();

  /* count-up */
  function countTo(node, n) {
    if (!node) return;
    // Render the real value immediately. A requestAnimationFrame-only count-up
    // can remain stuck at zero when a mobile browser throttles or pauses frames.
    // Keep the statistic truthful and visible even before animations resume.
    node.textContent = String(Number(n) || 0);
  }

  function card(p, feat) {
    var li = el('li', 'reveal'), c = el('div', 'card' + (feat ? ' feat' : ''));
    c.style.setProperty('--lc', LC[p.language] || LC.Other);

    var art = el('div', 'card-art');
    var top = el('div', 'card-meta-row');
    var number = items.indexOf(p) + 1;
    top.appendChild(el('span', 'art-index', 'PROJECT / ' + ('0' + number).slice(-2)));
    top.appendChild(el('span', 'art-status', feat ? '★ FEATURED' : (p.demoUrl ? '● LIVE DEMO' : 'OPEN SOURCE')));
    // Keep project number and status out of the screenshot artwork.
    // They are rendered as a dedicated metadata row in the card body.

    var glyphs = {
      'omnimathsolver':'∑','taskflow-web':'✓','taskflow-py':'⌘','neon-run':'↗',
      'cgpacalculator':'∑','expenses':'₹','ultimate-game-arcade':'▷','nostalgic-chess':'♞','snake-server':'◉',
      'saferoute-emergency-ops':'⌖','smart-campus-lost-found':'⌕'
    };
    // Use a self-contained preview for every project. No third-party screenshot
    // proxy is needed, so mobile browsers do not depend on fragile mshots URLs.
    function makeCardPreview(project, symbol) {
      var label = String(project.name || 'PROJECT').replace(/[&<>"]/g, '');
      var mark = String(symbol || '◇').replace(/[&<>"]/g, '');
      var language = String(project.language || 'OPEN SOURCE').replace(/[&<>"]/g, '').toUpperCase();
      var hue = project.language === 'Python' ? '#4a90e2' : (project.language === 'JavaScript' ? '#e6b94f' : '#53c5d5');
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" role="img">'
        + '<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#102d4b"/><stop offset="1" stop-color="#071426"/></linearGradient><linearGradient id="a"><stop stop-color="' + hue + '"/><stop offset="1" stop-color="#8b9cff"/></linearGradient></defs>'
        + '<rect width="960" height="420" fill="url(#g)"/>'
        + '<g opacity=".13" stroke="#a8d8f4"><path d="M0 70H960M0 140H960M0 210H960M0 280H960M0 350H960M120 0V420M240 0V420M360 0V420M480 0V420M600 0V420M720 0V420M840 0V420"/></g>'
        + '<circle cx="760" cy="120" r="150" fill="' + hue + '" opacity=".12"/>'
        + '<rect x="48" y="42" width="864" height="336" rx="22" fill="#0b1d32" stroke="#3a6686" stroke-opacity=".8"/>'
        + '<text x="84" y="102" fill="#d9edff" font-family="Arial,sans-serif" font-size="19" letter-spacing="4">WEB OF GITS / PROJECT PREVIEW</text>'
        + '<path d="M84 126H876" stroke="#31516c"/>'
        + '<text x="90" y="278" fill="url(#a)" font-family="Arial,sans-serif" font-size="150" font-weight="700">' + mark + '</text>'
        + '<text x="300" y="222" fill="#f1f8ff" font-family="Arial,sans-serif" font-size="42" font-weight="700" textLength="570" lengthAdjust="spacingAndGlyphs">' + label + '</text>'
        + '<text x="302" y="264" fill="#8eafc9" font-family="Arial,sans-serif" font-size="17" letter-spacing="3">' + language + ' / DIGITAL WORKSPACE</text>'
        + '<rect x="302" y="300" width="210" height="7" rx="4" fill="url(#a)"/>'
        + '<rect x="524" y="300" width="105" height="7" rx="4" fill="#284b69"/>'
        + '</svg>';
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
    var shot = el('img', 'card-shot');
    shot.src = makeCardPreview(p, glyphs[p.id] || (p.language === 'Python' ? 'Py' : '◇'));
    shot.alt = p.name + ' project artwork';
    shot.loading = 'lazy';
    shot.decoding = 'async';
    shot.onload = function () { art.classList.add('has-shot', 'shot-loaded'); };
    shot.onerror = function () { shot.remove(); art.classList.remove('has-shot', 'shot-loaded'); };
    art.classList.add('has-shot');
    art.appendChild(shot);
    art.appendChild(el('div', 'art-symbol', glyphs[p.id] || (p.language === 'Python' ? 'Py' : '◇')));
    c.appendChild(art);

    var body = el('div', 'card-body');
    body.appendChild(top);
    var h = el('div', 'head');
    h.appendChild(el('h3', null, p.name));
    var l = el('span', 'lang');
    l.appendChild(document.createElement('i'));
    l.appendChild(document.createTextNode(p.language));
    h.appendChild(l);
    body.appendChild(h);

    var missionSpecs = {
      'nostalgic-chess': { brief: 'A classic strategy sortie: challenge the computer or play locally on a full 3D board.', tags: ['3D BOARD','LOCAL + AI','ADAPTIVE DIFFICULTY'] },
      'omnimathsolver': { brief: 'A mathematics flight deck for symbolic calculus, algebra, matrices and live graph exploration.', tags: ['SYMBOLIC MATH','3D GRAPHING','CALCULUS + ALGEBRA'] },
      'snake-server': { brief: 'Real-time multiplayer infrastructure with authoritative rooms and synchronized game state.', tags: ['WEBSOCKETS','MULTIPLAYER','REAL-TIME SYNC'] },
      'ultimate-game-arcade': { brief: 'A launch platform for playable browser games, from quick matches to nostalgic experiences.', tags: ['GAME COLLECTION','BROWSER PLAY','ARCADE UI'] },
      'cgpacalculator': { brief: 'An academic planning instrument for grades, semester scores and CGPA calculations.', tags: ['GRADE PLANNING','CGPA','ACADEMIC TOOL'] },
      'expenses': { brief: 'A practical personal-finance console for tracking daily spending and reviewing expenses.', tags: ['EXPENSE LOG','BUDGETING','TRACKING'] },
      'taskflow-web': { brief: 'A lightweight task command centre with a clean workflow and synchronized progress.', tags: ['TASK MANAGEMENT','FIREBASE','SYNC'] },
      'taskflow-py': { brief: 'A Python workflow helper that turns task lists into a simple, focused routine.', tags: ['PYTHON','WORKFLOW','AUTOMATION'] },
      'neon-run': { brief: 'A fast arcade challenge built around responsive controls, timing and score chasing.', tags: ['ARCADE','REACTION','HIGH SCORE'] }
    };
    var mission = missionSpecs[p.id] || { brief: 'Explore the build, inspect its capabilities and launch the live project.', tags: [p.language.toUpperCase(), 'OPEN SOURCE', 'LIVE BUILD'] };
    var brief = el('div', 'mission-brief');
    brief.appendChild(el('span', 'mission-wing', '✦'));
    var briefCopy = el('div', 'mission-copy');
    briefCopy.appendChild(el('span', 'mission-kicker', 'MISSION BRIEF'));
    briefCopy.appendChild(el('p', null, mission.brief));
    brief.appendChild(briefCopy);
    body.appendChild(brief);
    var tags = el('div', 'card-tags');
    mission.tags.forEach(function (tag) { tags.appendChild(el('span', 'card-tag', tag)); });
    body.appendChild(tags);

    var r = el('div', 'row');
    if (p.demoUrl) {
      var pv = el('button', 'btn solid', 'Live preview ↗');
      pv.type = 'button'; pv.dataset.act = 'preview'; pv.dataset.id = p.id; r.appendChild(pv);

      var a = el('a', 'btn outline', 'Open ↗');
      a.href = p.demoUrl; a.target = '_blank'; a.rel = 'noopener noreferrer'; r.appendChild(a);
    }
    body.appendChild(r);
    c.appendChild(body);
    li.appendChild(c);
    return li;
  }

  function render() {
    var langs = ['ALL'].concat(Array.from(new Set(items.map(function (p) { return p.language; }))).sort());
    if (langs.indexOf(lang) < 0) lang = 'ALL';
    var chips = $('chips'); chips.textContent = '';
    langs.forEach(function (l) {
      var b = el('button', 'chip', l === 'ALL' ? 'All' : l);
      b.type = 'button'; b.dataset.lang = l; b.setAttribute('aria-pressed', String(l === lang)); chips.appendChild(b);
    });
    var q = $('q').value.trim().toLocaleLowerCase();
    function matches(p) {
      var haystack = [p.name, p.description, p.language, p.id, p.repoUrl, p.demoUrl]
        .join(' ').toLocaleLowerCase();
      return (lang === 'ALL' || p.language === lang) && (!q || haystack.includes(q));
    }
    var list = items.filter(matches);
    // Keep the Featured showcase out of the way while searching/filtering so
    // it cannot look like stale, unfiltered results.
    var feat = q || lang !== 'ALL' ? [] : items.filter(function (p) { return p.pinned; });

    countTo($('sTotal'), items.length);
    countTo($('sLive'), items.filter(function (p) { return p.demoUrl; }).length);
    countTo($('sLang'), tech.length);
    $('count').textContent = q
      ? list.length + (list.length === 1 ? ' match' : ' matches') + ' for “' + $('q').value.trim() + '”'
      : list.length + (list.length === 1 ? ' project' : ' projects');

    $('track').innerHTML = tech.concat(tech).map(function (t) { return '<span>' + t + '</span>'; }).join('');

    var fg = $('featGrid'); fg.textContent = '';
    feat.forEach(function (p) { fg.appendChild(card(p, true)); });
    $('featured').style.display = feat.length ? '' : 'none';

    var grid = $('grid'); grid.textContent = '';
    list.forEach(function (p) { grid.appendChild(card(p, false)); });
    $('empty').style.display = list.length ? 'none' : 'block';
    $('empty').textContent = q
      ? 'No projects found for “' + $('q').value.trim() + '”. Try another keyword or clear the search.'
      : 'No projects match this filter. Choose All to reset the filter.';
    observe();
  }

  /* scroll reveal */
  function observe() {
    var nodes = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) {
        n.classList.add('in');
        n.querySelectorAll('.card-shot[data-src]').forEach(function (img) { img.loading = 'lazy'; img.src = img.dataset.src; img.removeAttribute('data-src'); });
      });
      return;
    }
    if (reduce) nodes.forEach(function (n) { n.classList.add('in'); });
    io = io || new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          e.target.querySelectorAll('.card-shot[data-src]').forEach(function (img) { img.src = img.dataset.src; img.removeAttribute('data-src'); });
          io.unobserve(e.target);
        }
      });
    }, { threshold: .04, rootMargin: '160px 0px' });
    nodes.forEach(function (n, i) { n.style.transitionDelay = Math.min(i, 6) * 50 + 'ms'; io.observe(n); });
  }

  /* Pointer-follow tilt removed for stable touch and mobile rendering. */

  /* dock highlight: observe the hero itself for Home, not the full-page
     <main id="top"> wrapper (which never leaves the viewport). */
  if ('IntersectionObserver' in window) {
    var links = document.querySelectorAll('.dock a[data-s]');
    var heroSection = document.querySelector('.hero');
    var activeDockSection = '';
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sectionId = e.target === heroSection ? 'top' : e.target.id;
        if (!sectionId || sectionId === activeDockSection) return;
        activeDockSection = sectionId;
        links.forEach(function (a) {
          var active = a.dataset.s === sectionId;
          a.classList.toggle('on', active);
          if (active) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    [heroSection, $('featured'), $('projects'), $('about')].forEach(function (n) {
      if (n) so.observe(n);
    });
  }

  function open(id) { $(id).classList.add('open'); }
  function close(id) { $(id).classList.remove('open'); if (id === 'preview') $('pFrame').src = 'about:blank'; }

  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (chip) { lang = chip.dataset.lang; render(); return; }
    var t = e.target.closest('[data-act]');
    if (t) {
      var act = t.dataset.act, p = t.dataset.id ? find(t.dataset.id) : null;
      var menu = $('menu'); if (menu) menu.removeAttribute('open');
      if (act === 'profile-more') {
        var panel = $('profile-links'), expanded = t.getAttribute('aria-expanded') === 'true';
        t.setAttribute('aria-expanded', String(!expanded));
        t.querySelector('.profile-expand-mark').textContent = expanded ? '＋' : '−';
        panel.hidden = expanded;
      } else if (act === 'view' && p) {
        viewCode = p.code; $('vTitle').textContent = p.name;
        $('vSub').textContent = p.language + ' · ' + p.description; $('vCode').textContent = p.code; open('viewer');
        if (p.live && p.demoUrl) {
          fetch(p.demoUrl, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.text(); })
            .then(function (t) { viewCode = t; $('vCode').textContent = t; })
            .catch(function () { $('vCode').textContent = 'Could not load the live code. Check your connection or open the GitHub repo.'; });
        }
      } else if (act === 'preview' && p) {
        $('pTitle').textContent = p.name; $('pOpen').href = p.demoUrl; $('pFrame').src = p.live ? p.demoUrl + (p.demoUrl.indexOf('?') < 0 ? '?' : '&') + 'v=' + Date.now() : p.demoUrl; open('preview');
      } else if (act === 'copy') {
        (navigator.clipboard ? navigator.clipboard.writeText(viewCode) : Promise.reject())
          .then(function () { toast('Code copied'); }, function () { toast('Copy failed. Select the code manually.'); });
      } else if (act === 'closeViewer') close('viewer');
      else if (act === 'closePreview') close('preview');
      else if (act === 'closeDataTools') close('dataTools');
      else if (act === 'theme') {
        var d = document.documentElement, n = d.dataset.theme === 'light' ? 'dark' : 'light';
        d.dataset.theme = n; try { localStorage.setItem(THEME, n); } catch (x) {}
      } else if (act === 'export') {
        var url = URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' }));
        var a = document.createElement('a'); a.href = url; a.download = 'airforce-subh-pandey-projects.json'; a.click(); URL.revokeObjectURL(url);
      } else if (act === 'reset') {
        if (confirm('Replace all projects with the defaults?')) { items = clone(STARTER); save(); render(); toast('Reset to defaults'); }
      }
      return;
    }
    if (e.target.classList.contains('modal')) close(e.target.id);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { close('viewer'); close('preview'); close('dataTools'); }
    else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'j') {
      e.preventDefault(); open('dataTools');
    }
    else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      var d = document.documentElement, n = d.dataset.theme === 'light' ? 'dark' : 'light';
      d.dataset.theme = n; try { localStorage.setItem(THEME, n); } catch (x) {}
    }
    else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('q').focus(); }
  });
  $('q').addEventListener('input', render);

  $('importFile').addEventListener('change', function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var arr = JSON.parse(String(r.result));
        if (!Array.isArray(arr)) throw new Error('bad');
        items = arr.map(normalize); save(); render(); toast('Imported ' + items.length + ' projects');
      } catch (err) { toast('Import failed. Choose a projects JSON file.'); }
    };
    r.readAsText(f); e.target.value = ''; close('dataTools');
  });

  try { var th = localStorage.getItem(THEME); if (th) document.documentElement.dataset.theme = th; } catch (e) {}
  $('yr').textContent = new Date().getFullYear();

  // Pointer lighting and restrained 3D tilt are scoped to the GitHub profile card.
  var profileCard = document.querySelector('#about .about');
  if (profileCard) {
    profileCard.addEventListener('pointermove', function (e) {
      var r = profileCard.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      profileCard.style.setProperty('--profile-x', (x * 100).toFixed(1) + '%');
      profileCard.style.setProperty('--profile-y', (y * 100).toFixed(1) + '%');
      profileCard.classList.add('profile-active');
      if (e.pointerType === 'mouse' && window.matchMedia('(min-width:701px)').matches) {
        profileCard.style.setProperty('--profile-tilt-y', ((x - .5) * 3.2).toFixed(2) + 'deg');
        profileCard.style.setProperty('--profile-tilt-x', ((.5 - y) * 2.6).toFixed(2) + 'deg');
      }
    }, {passive:true});
    profileCard.addEventListener('pointerleave', function () {
      profileCard.classList.remove('profile-active');
      profileCard.style.setProperty('--profile-tilt-x', '0deg');
      profileCard.style.setProperty('--profile-tilt-y', '0deg');
      profileCard.style.setProperty('--profile-x', '50%');
      profileCard.style.setProperty('--profile-y', '50%');
    }, {passive:true});
    profileCard.addEventListener('pointerdown', function () {
      profileCard.classList.add('profile-active');
    }, {passive:true});
    profileCard.addEventListener('pointerup', function () {
      if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        window.setTimeout(function(){ profileCard.classList.remove('profile-active'); }, 450);
      }
    }, {passive:true});
  }
  if (profileCard) {
    var profileTouchTimer = 0;
    profileCard.addEventListener('click', function (e) {
      var r = profileCard.getBoundingClientRect();
      profileCard.style.setProperty('--profile-x', (((e.clientX || (r.left + r.width/2)) - r.left) / r.width * 100).toFixed(1) + '%');
      profileCard.style.setProperty('--profile-y', (((e.clientY || (r.top + r.height/2)) - r.top) / r.height * 100).toFixed(1) + '%');
      profileCard.classList.add('profile-touched');
      clearTimeout(profileTouchTimer);
      profileTouchTimer = setTimeout(function () { profileCard.classList.remove('profile-touched'); }, 1300);
    }, {passive:true});
  }
  load(); render();
})();

;

(function(){
  var control=document.getElementById('wholeSnapControl');if(!control)return;
  var title=document.getElementById('wholeSnapTitle'),hint=document.getElementById('wholeSnapHint');
  var snapped=[],particles=[],active=false,audioCtx=null,timers=[],token=0;
  var selectors=['.hero','.ticker','#featured .sec-h','#featGrid > *','#projects .sec-h','#projects .chips','#grid > *','#projects .empty','#about .about','footer .wrap'];
  function targets(){
    var a=[];selectors.forEach(function(s){document.querySelectorAll(s).forEach(function(e){if(!a.includes(e)&&e.getClientRects().length)a.push(e);});});
    a=a.filter(function(e){return !e.closest('#wholeSnapControl')&&!e.hasAttribute('data-whole-snap-hidden');});
    a.sort(function(x,y){return x.compareDocumentPosition(y)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1;});return a;
  }
  function clear(){timers.forEach(clearTimeout);timers=[];token++;}
  function later(fn,ms){timers.push(setTimeout(fn,ms));}
  // Exact sound assets from elgooG's own Thanos effect.
  var snapAudio=new Audio('https://elgoog.im/assets/p/thanos/mp3/thanos_snap_sound.mp3');
  var dustAudio=new Audio('https://elgoog.im/assets/p/thanos/mp3/thanos_dust_1.mp3');
  // Keep the existing restore recording for the Time Stone reversal.
  var reverseAudio=new Audio('https://www.google.com/logos/fnbx/thanos/thanos_reverse_sound.mp3');
  var reverseFallback='https://e-webdev.ru/example/experiments/thanos-snap/sound/thanos_reverse_sound.mp3';
  [snapAudio,dustAudio,reverseAudio].forEach(function(audio){audio.preload='none';audio.volume=1;});
  var reverseSwitched=false;
  reverseAudio.addEventListener('error',function(){
    if(!reverseSwitched){reverseSwitched=true;reverseAudio.src=reverseFallback;reverseAudio.load();}
    else console.error('Thanos restore audio failed:',reverseAudio.currentSrc||reverseAudio.src);
  });
  function playAudio(audio,label){
    try{
      audio.pause();audio.currentTime=0;
      var playback=audio.play();
      if(playback&&playback.catch)playback.catch(function(err){
        console.error('Thanos '+label+' playback rejected:',err&&err.name?err.name:err);
      });
    }catch(err){console.error('Thanos '+label+' playback failed:',err);}
  }
  function sound(reverse){
    playAudio(reverse?reverseAudio:snapAudio,reverse?'restore':'snap');
  }
  function dustSound(){
    playAudio(dustAudio,'dust');
  }
  function burst(el){
    dustSound();
    var r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;
    var area=r.width*r.height,count=Math.min(420,Math.max(110,Math.round(area/1500)));
    var colors=['#d8d5ce','#eee9dc','#b9b7b0','#f3d58a','#c7c5be','#9babbc','#fff'];
    var fragment=document.createDocumentFragment();
    for(var i=0;i<count;i++){
      var p=document.createElement('i');p.className='snap-dust-particle';
      var x=Math.random()*r.width,y=Math.random()*r.height;
      var drift=35+Math.random()*Math.min(260,r.width*.7);
      var rise=-(15+Math.random()*Math.min(180,r.height*.45));
      var size=.8+Math.random()*2.1;
      p.style.left=(r.left+x)+'px';p.style.top=(r.top+y)+'px';
      p.style.width=size+'px';p.style.height=size+'px';
      p.style.background=colors[Math.floor(Math.random()*colors.length)];
      p.style.color=p.style.background;fragment.appendChild(p);particles.push(p);
      var delay=Math.random()*650;
      var animation=p.animate([
        {transform:'translate3d(0,0,0) scale(1)',opacity:0},
        {transform:'translate3d('+(drift*.12)+'px,'+(rise*.12)+'px,0) scale(1.15)',opacity:.9,offset:.16},
        {transform:'translate3d('+(drift*.58)+'px,'+(rise*.62+Math.random()*28)+'px,0) scale(.8)',opacity:.62,offset:.62},
        {transform:'translate3d('+(drift+(Math.random()*70-20))+'px,'+(rise+Math.random()*75)+'px,0) scale(.08)',opacity:0}
      ],{duration:2600+Math.random()*1400,delay:delay*1.5,easing:'cubic-bezier(.16,.62,.3,1)',fill:'forwards'});
      animation.finished.then(function(node){return function(){if(node.parentNode)node.remove();};}(p)).catch(function(){});
    }
    document.body.appendChild(fragment);
    el.dataset.wholeSnapHidden='true';
    el.style.transition='opacity 1.8s ease,filter 2.1s ease,transform 2.1s ease';
    el.style.opacity='0';el.style.filter='blur(8px)';el.style.transform='translate3d(18px,-3px,0) scale(.99)';
  }
  function reveal(el){delete el.dataset.wholeSnapHidden;el.style.opacity='1';el.style.filter='none';el.style.transform='none';setTimeout(function(){el.style.transition='';el.style.filter='';el.style.transform='';},500);}
  function snap(){
    sound(false);
    clear();var pool=targets();for(var k=pool.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),tmp=pool[k];pool[k]=pool[j];pool[j]=tmp;}snapped=pool.slice(0,Math.ceil(pool.length/2));if(!snapped.length)return;active=true;control.setAttribute('aria-pressed','true');
    title.textContent='THE SNAP IS HAPPENING';hint.textContent='HALF THE PAGE · ONE BY ONE';
    var my=token,index=0;
    function next(){
      if(!active||my!==token)return;
      if(index>=snapped.length){title.textContent='TIME STONE';hint.textContent='HALF THE PAGE HAS FALLEN · TAP TO REVERSE';return;}
      var el=snapped[index];hint.textContent='FOLLOWING THE SNAP · '+(index+1)+' / '+snapped.length;
      el.scrollIntoView({behavior:'smooth',block:'center',inline:'nearest'});
      later(function(){if(!active||my!==token)return;burst(el);index++;later(next,1900);},1900);
    }next();
  }
  function restore(){
    clear();var list=snapped.slice().reverse();active=false;
    sound(true);
    title.textContent='TIME STONE';hint.textContent='RESTORING EVERYTHING…';
    list.forEach(function(el){reveal(el);});
    particles.forEach(function(p){if(p.parentNode)p.remove();});
    particles=[];snapped=[];
    control.setAttribute('aria-pressed','false');
    title.textContent='INFINITY SNAP';hint.textContent='DISINTEGRATE THE PAGE';
  }
  control.addEventListener('click',function(){if(active||snapped.length)restore();else snap();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&(active||snapped.length))restore();});
})();

;

(function(){
  var intro=document.getElementById('airforceIntro');
  var backdrop=document.getElementById('airforceBackdrop');
  if(!intro)return;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timer=0, handoffTimer=0;
  function revealBackdrop(){if(backdrop)backdrop.classList.add('is-revealed');}
  function hideBackdrop(){if(backdrop)backdrop.classList.remove('is-revealed');}
  function beginHandoff(){
    window.clearTimeout(handoffTimer);
    // The mountain animation has nearly settled at this point. Fade its matching
    // silhouette into the real page background before the intro layer disappears.
    handoffTimer=window.setTimeout(revealBackdrop,8750);
  }
  function closeIntro(){
    window.clearTimeout(timer);
    window.clearTimeout(handoffTimer);
    revealBackdrop();
    intro.classList.add('is-leaving');
    window.setTimeout(function(){intro.style.display='none';},1500);
  }
  var skipButton=document.getElementById('skipIntroBtn');
  if(skipButton)skipButton.addEventListener('click',closeIntro);
  function playIntro(){
    if(reduced){intro.remove();revealBackdrop();return;}
    window.clearTimeout(timer);
    window.clearTimeout(handoffTimer);
    hideBackdrop();
    intro.classList.remove('is-leaving');
    intro.style.display='grid';
    intro.querySelectorAll('.jet,.mountain-scene,.intro-title,.mountain-caption').forEach(function(el){
      el.style.animation='none';void el.offsetWidth;el.style.animation='';
    });
    beginHandoff();
    timer=window.setTimeout(closeIntro,10300);
  }
  // Always run the full aircraft-to-mountain intro on every page load/reload.
  // No session flag: revisiting or refreshing must replay the transition.
  playIntro();
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&intro.isConnected)closeIntro();});
})();

;

/* On phones, tuck the floating dock away while scrolling down so it never masks project cards. */
(function(){
  if(!window.matchMedia('(max-width:700px)').matches) return;
  var dock=document.querySelector('.dock');
  if(!dock) return;
  var lastY=window.scrollY||0, ticking=false;
  function update(){
    var y=window.scrollY||0, delta=y-lastY;
    if(y<100 || delta < -5) dock.classList.remove('mobile-dock-hidden');
    else if(delta>5 && y>140) dock.classList.add('mobile-dock-hidden');
    lastY=y;ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){window.requestAnimationFrame(update);ticking=true;}
  },{passive:true});
  window.addEventListener('pageshow',function(){dock.classList.remove('mobile-dock-hidden');});
})();

(async function(){
  function load(src){return new Promise(function(resolve,reject){var s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=function(){reject(new Error('Could not load '+src));};document.head.appendChild(s);});}
  try {
    await load('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
    await load('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js');
    await load('https://www.gstatic.com/firebasejs/10.14.1/firebase-database-compat.js');
  } catch(error) { window.__visitorSdkError=error.message; }
  
(function(){
  var totalEl=document.getElementById("visitor-total"),onlineEl=document.getElementById("visitor-online");
  if(!totalEl||!onlineEl)return;
  function fail(message){
    totalEl.textContent="—";onlineEl.textContent="—";
    totalEl.title=message;onlineEl.title=message;
    console.error("[Visitor counter]",message);
  }
  if(!window.firebase){fail(window.__visitorSdkError||"Firebase SDK unavailable. Check CDN/network blocking.");return;}
  var config={apiKey:"AIzaSyA5K_PZhf3vQ2j8xySisvqqWeipKmb5p14",authDomain:"websitcounter.firebaseapp.com",databaseURL:"https://websitcounter-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"websitcounter",storageBucket:"websitcounter.firebasestorage.app",messagingSenderId:"1007582324308",appId:"1:1007582324308:web:3cc17033c88d90692a2fc1"};
  try{
    if(!firebase.apps.length)firebase.initializeApp(config);
    var db=firebase.database();
    firebase.auth().signInAnonymously().then(function(credential){
      var uid=credential.user.uid;
      var visits=db.ref("visits"),presence=db.ref("presence/"+uid);
      visits.child(uid).transaction(function(old){return old===null?true:undefined;})
        .catch(function(error){fail("Visit write failed: "+error.code+" — "+error.message);});
      visits.on("value",function(snapshot){
        totalEl.textContent=Object.keys(snapshot.val()||{}).length.toLocaleString();
        totalEl.title="Unique visitor browsers recorded";
      },function(error){fail("Visit read failed: "+error.code+" — "+error.message);});
      db.ref("presence").on("value",function(snapshot){
        onlineEl.textContent=Object.keys(snapshot.val()||{}).length.toLocaleString();
        onlineEl.title="Currently connected anonymous sessions";
      },function(error){fail("Online read failed: "+error.code+" — "+error.message);});
      db.ref(".info/connected").on("value",function(snapshot){
        if(snapshot.val()===true){
          presence.onDisconnect().remove().then(function(){
            return presence.set({connectedAt:firebase.database.ServerValue.TIMESTAMP});
          }).catch(function(error){fail("Presence write failed: "+error.code+" — "+error.message);});
        }
      });
    }).catch(function(error){
      var hint=error.code==="auth/unauthorized-domain"?"Add airforce-subh-pandey.github.io under Firebase Authentication → Settings → Authorized domains. ":"";
      fail(hint+"Anonymous sign-in failed: "+error.code+" — "+error.message);
    });
  }catch(error){fail("Counter initialization failed: "+(error.code||error.name)+" — "+error.message);}
})();

  
(function(){
  const host=document.getElementById("hubFlippingBoard");
  if(!host) return;
  const messages=[
    ["WELCOME TO THE HUB","PROJECTS THAT TAKE FLIGHT","BUILD • EXPLORE • CREATE","OPEN SOURCE • BUILT IN PUBLIC"],
    ["WEB OF GITS","A DIGITAL FLIGHT DECK","IDEAS INTO REALITY","DESIGNED TO EXPLORE"],
    ["DISCOVER THE PROJECTS","LIVE PREVIEWS AND TOOLS","ENGINEERING MEETS CREATIVITY","MADE WITH CURIOSITY"]
  ];
  const style=document.createElement("style");
  style.textContent=`
    .hub-board{width:100%;max-width:1320px;margin:auto;padding:clamp(12px,2vw,22px);border:1px solid rgba(111,197,242,.3);border-radius:14px;background:linear-gradient(145deg,#071727,#102b43 55%,#061421);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 18px 55px #0007;color:#eff9ff;perspective:1100px}
    .hub-board-top,.hub-board-bottom{display:flex;justify-content:space-between;gap:12px;color:#9bbbd2;font:700 10px/1.4 ui-monospace,monospace;letter-spacing:.13em}
    .hub-board-grid{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));gap:4px;padding:16px 0}
    .hub-flap-tile{position:relative;display:grid;place-items:center;min-width:0;aspect-ratio:1.25/1;border:1px solid rgba(120,190,230,.2);border-radius:4px;background:linear-gradient(180deg,#173a56 0 49%,#0b263d 50% 100%);box-shadow:inset 0 1px 0 #ffffff16,0 3px 7px #0005;color:#f0f8ff;font:700 clamp(7px,.95vw,13px)/1 ui-monospace,monospace;transform-origin:50% 50%;animation:hub-flap-in .42s ease both}
    .hub-flap-tile:after{content:"";position:absolute;left:0;right:0;top:49%;height:1px;background:#020912;box-shadow:0 1px 0 #ffffff13}
    @keyframes hub-flap-in{0%{transform:rotateX(-82deg);opacity:.35}100%{transform:rotateX(0);opacity:1}}
    @media(max-width:760px){.hub-board{padding:9px;border-radius:10px}.hub-board-grid{gap:2px;padding:9px 0}.hub-flap-tile{font-size:clamp(5px,1.55vw,10px);border-radius:2px}.hub-board-top,.hub-board-bottom{font-size:8px;letter-spacing:.07em}}
    @media(prefers-reduced-motion:reduce){.hub-flap-tile{animation:none}}
  `;
  document.head.appendChild(style);
  let page=0,pulse=0;
  function render(){
    const lines=messages[page];
    const board=document.createElement("div");
    board.className="hub-board";
    board.setAttribute("aria-label","Animated split-flap project board");
    const top=document.createElement("div");
    top.className="hub-board-top";
    top.innerHTML="<span>HUB // INFORMATION SYSTEM</span><span>LIVE • "+String(page+1).padStart(2,"0")+"</span>";
    const grid=document.createElement("div");
    grid.className="hub-board-grid";
    lines.forEach((line,r)=>{
      const width=30,left=Math.max(0,Math.floor((width-line.length)/2));
      for(let c=0;c<width;c++){
        const tile=document.createElement("div");
        tile.className="hub-flap-tile";
        tile.textContent=c>=left&&c<left+line.length?line[c-left]:"";
        tile.setAttribute("aria-hidden","true");
        tile.style.animationDelay=(((r*30+c)%30)*9)+"ms";
        grid.appendChild(tile);
      }
    });
    const bottom=document.createElement("div");
    bottom.className="hub-board-bottom";
    bottom.innerHTML="<span>WEB OF GITS</span><span>AIRFORCE-SUBH-PANDEY.GITHUB.IO</span>";
    board.append(top,grid,bottom);
    host.replaceChildren(board);
  }
  render();
  window.setInterval(function(){page=(page+1)%messages.length;pulse++;render();},5600);
})();

})();
