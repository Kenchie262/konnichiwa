const text = "KONNICHIWA";
const typingElement = document.getElementById("typing");

(function () {
  'use strict';

  var MUSIC_LINKS = {
    kenchie: 'https://file.garden/avfrhhNmL46cQZyA/ssstik.io_1796745114698.mp3',
    kyu: 'https://file.garden/avfrhhNmL46cQZyA/7580564103698156817-Tikdown.net.mp4',
    adam: 'https://file.garden/avfrhhNmL46cQZyA/adamkonni.mp3',
    iyah: 'https://file.garden/avfrhhNmL46cQZyA/iyahkonni.mp3',
    kaeri:'https://file.garden/avfrhhNmL46cQZyA/7712851485649849652-Tikdown.net.mp4',
    ciya:'https://file.garden/avfrhhNmL46cQZyA/7596619026302799111-Tikdown.net.mp3',
    revy:'https://file.garden/avfrhhNmL46cQZyA/7270350751631822086-Tikdown.net.mp3',
    fuyu:'https://file.garden/avfrhhNmL46cQZyA/7628805382000905503-Tikdown.net.mp3',
    liu:'https://file.garden/avfrhhNmL46cQZyA/7710158133099875591-Tikdown.net.mp3',
    mer:'https://file.garden/avfrhhNmL46cQZyA/copy_C9625758-17FE-4445-A6BA-701375443999.mp3',
    calm:'https://file.garden/avfrhhNmL46cQZyA/7479668485719723271-Tikdown.net.mp3',
    kwene:'https://file.garden/avfrhhNmL46cQZyA/7450921938773462277-Tikdown.net.mp3',
    xavii:'https://file.garden/avfrhhNmL46cQZyA/7635701268522044680-Tikdown.net%20(1).mp4',
    yali:'https://file.garden/avfrhhNmL46cQZyA/7712886968522149141-Tikdown.net.mp4',
    ira:'https://file.garden/avfrhhNmL46cQZyA/iramusic.mp3',
    yin:'https://file.garden/avfrhhNmL46cQZyA/7427632377960123680-Tikdown.net.mp4',
    vii:'https://file.garden/avfrhhNmL46cQZyA/B443BE61-7CB3-46B8-BAEE-5F9781C6FFDB.mp3',
    lao:'',
  };

  var HALL_OF_FAME = [
    {name:'Kenchie', role:'FOUNDER', music:MUSIC_LINKS.kenchie, discordId:'444393598621057054', handle:'@K0xz', management: true, banner: 'https://file.garden/avfrhhNmL46cQZyA/kenchiekonni.gif', bio:'hi beng -chiekenchie'},
    {name:'Kyu', role:'', music:MUSIC_LINKS.kyu, discordId:'765156012503072788', handle:'@Kyu', management: true, banner: 'https://file.garden/avfrhhNmL46cQZyA/kyukonni.gif', bio:''},
    {name:'Adam', role:'', music:MUSIC_LINKS.adam, discordId:'1317496953201754122', handle:'@Adam', management: true, banner: 'https://file.garden/avfrhhNmL46cQZyA/adamkonni.gif', bio:''},
    {name:'Iyah', role:'', music:MUSIC_LINKS.iyah, discordId:'1208365640612712498', handle:'@Iyah', management: true, banner:'https://file.garden/avfrhhNmL46cQZyA/iyahkonni.gif', bio:''},
    ];

 
  var MEMBERS = HALL_OF_FAME;

  var COMMUNITY_MEMBERS = [
    {name:'Kenchie', discordId:'444393598621057054', handle:'@K0xz', music:MUSIC_LINKS.kenchie, banner:'https://file.garden/avfrhhNmL46cQZyA/kenchiekonni.gif', bio:'Destiny of Calling'},
    {name:'Kyu', discordId:'765156012503072788', handle:'@Kyu', music:MUSIC_LINKS.kyu, banner:'https://file.garden/avfrhhNmL46cQZyA/kyukonni.gif', bio:''},
    {name:'Ira', discordId:'830411307668340756', handle:'@Ira', music:MUSIC_LINKS.ira, banner:'https://file.garden/avfrhhNmL46cQZyA/ira.gif', bio:''},
    {name:'Adam', discordId:'1317496953201754122', handle:'@Adam', music:MUSIC_LINKS.adam, banner:'https://file.garden/avfrhhNmL46cQZyA/adamkonni.gif', bio:''},
    {name:'Yin', discordId:'1455471269712625806', handle:'@Yin', music:MUSIC_LINKS.yin, banner:'https://file.garden/avfrhhNmL46cQZyA/yinkonni.gif', bio:''},
    {name:'Iyah', discordId:'1208365640612712498', handle:'@Iyah', music:MUSIC_LINKS.iyah, banner:'https://file.garden/avfrhhNmL46cQZyA/iyahkonni.gif', bio:''},
    {name:'Kaeri', discordId:'1213125111981543524', handle:'@Kaeri', music:MUSIC_LINKS.kaeri, banner:'https://file.garden/avfrhhNmL46cQZyA/kaerikonni.gif', bio:''},
    {name:'Ciya', discordId:'1222819470964297759', handle:'@Ciya', music:MUSIC_LINKS.ciya, banner:'https://file.garden/avfrhhNmL46cQZyA/kitkat.gif', bio:''},
    {name:'Revy', discordId:'1474369417159639065', handle:'@Revy', music:MUSIC_LINKS.revy, banner:'https://file.garden/avfrhhNmL46cQZyA/revykonni.gif', bio:'bituwin ng mindanao'},
    {name:'Vii', discordId:'1325434686293409864', handle:'@Vii', music:MUSIC_LINKS.vii, banner:'https://file.garden/avfrhhNmL46cQZyA/vikonni.gif', bio:''},
    {name:'Fuyu', discordId:'1312453759279829045', handle:'@Fuyu', music:MUSIC_LINKS.fuyu, banner:'https://file.garden/avfrhhNmL46cQZyA/fuyukonni.gif', bio:''},
    {name:'Liu', discordId:'', handle:'@Liu', music:MUSIC_LINKS.liu, banner:'https://file.garden/avfrhhNmL46cQZyA/liukonni.gif', bio:''},
    {name:'Mer', discordId:'1261753308704542793', handle:'@Mer', music:MUSIC_LINKS.mer, banner:'https://file.garden/avfrhhNmL46cQZyA/merkonni.gif', bio:''},
    {name:'Calm', discordId:'1508521950757130444', handle:'@Calm', music:MUSIC_LINKS.calm, banner:'https://file.garden/avfrhhNmL46cQZyA/calmkonni.gif', bio:''},
    {name:'Kwene', discordId:'872801712421871666', handle:'@Kwene', music:MUSIC_LINKS.kwene, banner:'https://file.garden/avfrhhNmL46cQZyA/kwenekonni.gif', bio:''},
    {name:'Xavii', discordId:'829883171486957589', handle:'@Xavii', music:MUSIC_LINKS.xavii, banner:'https://file.garden/avfrhhNmL46cQZyA/xavikonni.gif', bio:''},
    {name:'Yali', discordId:'1185743723875811471', handle:'@Yali', music:MUSIC_LINKS.yali, banner:'https://file.garden/avfrhhNmL46cQZyA/yalikonni.gif', bio:''},
    {name:'Lao', discordId:'711188339021185106', handle:'@Lao', music:MUSIC_LINKS.lao, banner:'https://file.garden/avfrhhNmL46cQZyA/laonai.gif', bio:''},    
  ];


  MEMBERS.forEach(function (member) {
    if (!member.role) member.role = '';
  });

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
    });
  }
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function displayName(management, data) {
    var u = data && data.discord_user;
    if (u) {
      var n = u.global_name || u.display_name || u.username;
      if (n && String(n).trim()) return n;
    }
    return management ? management.name : '';
  }

  function decoUrl(user) {
    if (!user) return null;
    var d = user.avatar_decoration_data;
    var asset = (d && d.asset) ? d.asset : (user.avatar_decoration || null);
    if (!asset) return null;
    return 'https://cdn.discordapp.com/avatar-decoration-presets/' + asset + '.png';
  }

  function applyDeco(img, user) {
    if (!img) return;
    var url = decoUrl(user);
    if (url) {
      if (img.getAttribute('src') !== url) img.src = url;
      img.classList.add('is-on');
    } else {
      img.removeAttribute('src');
      img.classList.remove('is-on');
    }
  }

  function customStatusText(data) {
    if (!data || !Array.isArray(data.activities)) return '';
    for (var i = 0; i < data.activities.length; i++) {
      var a = data.activities[i];
      if (a && a.type === 4) {
        var emoji = a.emoji && a.emoji.name ? a.emoji.name + ' ' : '';
        var state = a.state || '';
        return (emoji + state).trim();
      }
    }
    return '';
  }

  function bioText(member, data) {
    var custom = customStatusText(data);
    if (custom) return custom;
    return member && member.bio ? member.bio : '';
  }

  var views = {
    '/':             document.getElementById('view-home'),
    '/halloffame':   document.getElementById('view-management'),
    '/members':      document.getElementById('view-members'),
    '/hall-of-shame': document.getElementById('view-hall-of-shame'),
    '/banners':       document.getElementById('view-banners')
  };
  var navLinks = document.querySelectorAll('[data-route]');


  (function initBrandSwitcher() {
    var brand = document.getElementById('brandSwitcher');
    if (!brand) return;
    window.setInterval(function () {
      brand.classList.toggle('is-logo');
      brand.setAttribute('aria-label', brand.classList.contains('is-logo') ? 'Konnichiwa logo — home' : 'Konnichiwa home');
    }, 2000);
  }());

  var activeRoute = null;

  function currentRoute() {
    var rawHash = location.hash.replace(/^#/, '');
    if (!rawHash) return activeRoute || '/';
    var h = rawHash;
    if (h === '/') return '/';
    if (h === '/halloffame' || h === '/management' || h === '/manage') return '/halloffame';
    if (h === '/members' || h === '/mem') return '/members';
    if (h === '/hall-of-shame' || h === '/shame') return '/hall-of-shame';
    if (h === '/banners' || h === '/banner') return '/banners';

    return activeRoute || '/';
  }

  var exclusiveSelected = -1;


  var HALL_OF_SHAME_CARDS = [
  //  { name: 'POWI', image: '', details: 'FULL NAME: KATE HERRERA DOMINGO\n BISAYA TO NA NAG CHEAT SA TROPA NAMING BISAYA\n KUMBAGA BISAYA EMPOWERMENT' },
  ];

  function renderHallOfShameCards() {
    var target = document.getElementById('shameCards');
    if (!target) return;
    target.innerHTML = HALL_OF_SHAME_CARDS.map(function(item, index) {
      item = item || {};
      return '<article class="shame-card" data-shame-index="' + index + '">' +
        '<button class="shame-card-toggle" type="button"><span>' + escapeHTML(item.name || ('NAME ' + (index + 1))) + '</span><span class="shame-card-plus" aria-hidden="true">+</span></button></article>';
    }).join('');

    function closeModal(modal) {
      if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
      document.body.classList.remove('shame-modal-open');
    }
    target.querySelectorAll('.shame-card-toggle').forEach(function(button) {
      button.addEventListener('click', function() {
        var index = Number(button.closest('.shame-card').getAttribute('data-shame-index'));
        var item = HALL_OF_SHAME_CARDS[index] || {};
        var modal = document.createElement('div');
        modal.className = 'shame-fullscreen-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', item.name || 'Hall of Shame details');
        var picture = item.image ? '<img class="shame-fullscreen-picture" src="' + escapeHTML(item.image) + '" alt="' + escapeHTML(item.name || 'Card picture') + '">' : '<div class="shame-fullscreen-picture-placeholder">PICTURE</div>';
        modal.innerHTML = '<div class="shame-fullscreen-panel"><button class="shame-fullscreen-close" type="button" aria-label="Close">×</button><h2 class="shame-fullscreen-name">' + escapeHTML(item.name || ('NAME ' + (index + 1))) + '</h2>' + picture + '<div class="shame-fullscreen-details"><p>' + escapeHTML(item.details || '') + '</p></div></div>';
        document.body.appendChild(modal);
        document.body.classList.add('shame-modal-open');
        modal.querySelector('.shame-fullscreen-close').focus();
        modal.querySelector('.shame-fullscreen-close').addEventListener('click', function(){ closeModal(modal); });
        modal.addEventListener('click', function(event){ if(event.target === modal) closeModal(modal); });
        function onKey(event){ if(event.key === 'Escape'){ closeModal(modal); document.removeEventListener('keydown', onKey); } }
        document.addEventListener('keydown', onKey);
      });
    });
  }

  function renderMembersDirectory() {
    var target = document.getElementById('membersDirectory');
    if (!target) return;

    target.innerHTML = COMMUNITY_MEMBERS.map(function (member, index) {
      member = member || {};
      var data = presenceCache[member.name];
      var user = data && data.discord_user;
      var avatar = user ? getAvatarUrl(user.id, user.avatar) : (member.avatar || 'https://cdn.discordapp.com/embed/avatars/0.png');
      var banner = member.banner || (user ? getBannerUrl(user.id, user.banner) : '') || avatar;
      var active = index === exclusiveSelected;
      var status = data ? data.discord_status : 'offline';
      var activity = activityLabel(data);
      var bio = bioText(member, data) || member.bio || '';
      return '<article class="exclusive-card' + (active ? ' is-selected' : '') + '" tabindex="0" role="button" aria-pressed="' + (active ? 'true' : 'false') + '" data-exclusive-index="' + index + '" style="--card-index:' + index + '">' +
        '<div class="exclusive-card-bg" style="background-image:url(&quot;' + escapeHTML(banner) + '&quot;)"></div>' +
        '<div class="exclusive-card-shade"></div>' +
        '<div class="exclusive-card-compact"><img class="exclusive-avatar" src="' + escapeHTML(avatar) + '" alt=""><span class="exclusive-presence" data-status="' + escapeHTML(status) + '"></span><h2>' + escapeHTML(displayName(member, data) || member.name || ('EXCLUSIVE ' + pad(index + 1))) + '</h2></div>' +
        '<div class="exclusive-card-details"><img class="exclusive-detail-avatar" src="' + escapeHTML(avatar) + '" alt=""><h2>' + escapeHTML(displayName(member, data) || member.name || ('EXCLUSIVE ' + pad(index + 1))) + '</h2><p class="exclusive-handle">' + escapeHTML(member.handle || (user && user.username ? '@' + user.username : '')) + '</p><div class="exclusive-detail-status"><i class="exclusive-presence" data-status="' + escapeHTML(status) + '"></i><span>' + escapeHTML(statusLabel(status)) + '</span></div><p class="exclusive-bio">' + escapeHTML(bio) + '</p><p class="exclusive-activity">' + escapeHTML(activity ? activity.text : '') + '</p></div>' +
      '</article>';
    }).join('');

    target.querySelectorAll('.exclusive-card').forEach(function (card) {
      function selectCard() {
        var next = Number(card.getAttribute('data-exclusive-index'));
        if (!isFinite(next)) return;
        exclusiveSelected = next;
        updateExclusiveSelection(true);
      }
      card.addEventListener('mouseenter', selectCard);
      card.addEventListener('mouseleave', function () {
        if (card.contains(document.activeElement)) return;
        exclusiveSelected = -1;
        updateExclusiveSelection(false);
      });
      card.addEventListener('focus', selectCard);
      card.addEventListener('blur', function () {
        if (card.matches(':hover')) return;
        exclusiveSelected = -1;
        updateExclusiveSelection(false);
      }, true);
      card.addEventListener('click', selectCard);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCard(); }
      });
    });
    updateExclusiveSelection(false);
    target.dataset.ready = 'true';
  }

  function updateExclusiveSelection(playTrack) {
    var target = document.getElementById('membersDirectory');
    if (!target) return;
    target.querySelectorAll('.exclusive-card').forEach(function (card, i) {
      var selected = exclusiveSelected >= 0 && i === exclusiveSelected;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (activeRoute === '/members') {
      if (playTrack && exclusiveSelected >= 0) {
        var member = COMMUNITY_MEMBERS[exclusiveSelected];
        if (member && member.music) playExclusiveMusic(member);
        else restoreSiteMusic();
      } else if (exclusiveSelected < 0) {
        restoreSiteMusic();
      }
    }
  }


  function applyRoute() {
    var r = currentRoute();
    var previousRoute = activeRoute;
    var routeChanged = r !== activeRoute;

    if (routeChanged && (previousRoute === '/halloffame' || previousRoute === '/members') && r !== previousRoute) {
      var shouldResumeSite = !!(bgMusic && !bgMusic.paused) || musicWanted;
      currentMemberMusic = null;
      setMusicSource(siteMusicSrc, 'site', shouldResumeSite);
    }

    activeRoute = r;
    Object.keys(views).forEach(function (k) {
      views[k].classList.toggle('active', k === r);
    });
    navLinks.forEach(function (a) {
      var on = a.getAttribute('data-route') === r && a.hasAttribute('data-nav');
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = r === '/halloffame' ? 'KONNICHIWA | HALL OF FAME' : (r === '/hall-of-shame' ? 'KONNICHIWA | HALL OF SHAME' : (r === '/members' ? 'KONNICHIWA | MEMBERS' : (r === '/banners' ? 'KONNICHIWA | BANNERS' : 'KONNICHIWA')));
    if (r === '/halloffame' || r === '/members') {
      renderPresence();
      connectSocket();
    }
    if (r === '/members') renderMembersDirectory();
    if (r === '/hall-of-shame') renderHallOfShameCards();
    if (routeChanged) {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }
  }

  window.addEventListener('hashchange', applyRoute);
  window.addEventListener('popstate', applyRoute);

  var root = document.documentElement;
  var themeBtn = document.getElementById('themeBtn');
  var themeIcon = document.getElementById('themeIcon');
  var MOON = ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'];
  var SUN  = ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z','M12 2v2','M12 20v2','M4.93 4.93l1.41 1.41','M17.66 17.66l1.41 1.41','M2 12h2','M20 12h2','M4.93 19.07l1.41-1.41','M17.66 6.34l1.41-1.41'];

  function renderThemeIcon() {
    var paths = root.classList.contains('light') ? SUN : MOON;
    if (themeIcon) themeIcon.innerHTML = paths.map(function (d) { return '<path d="' + d + '"></path>'; }).join('');
  }
  function setTheme(t) {
    root.classList.toggle('light', t === 'light');
    root.classList.toggle('dark', t !== 'light');
    root.style.colorScheme = t === 'light' ? 'light' : 'dark';
    try { localStorage.setItem('theme', t); } catch (e) {}
    renderThemeIcon();
  }
  renderThemeIcon();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    setTheme(root.classList.contains('light') ? 'dark' : 'light');
  });

  var menuBtn = document.getElementById('menuBtn');
  var menu = document.getElementById('mobileMenu');
  function closeMenu() { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 768) closeMenu(); });

  var bgMusic   = document.getElementById('bgMusic');
  var musicBtn  = document.getElementById('musicBtn');
  var musicIcon = document.getElementById('musicIcon');
  var NOTE_ON   = '<path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle>';
  var NOTE_OFF  = NOTE_ON + '<line x1="2" y1="2" x2="22" y2="22"></line>';
  var siteMusicSrc = 'https://file.garden/avfrhhNmL46cQZyA/Justin%20Bieber%20-%20Mistletoe%20(Official%20Music%20Video).mp3';
  var currentMusicMode = 'site';
  var currentMemberMusic = null;
  var musicWanted = false;
  var siteMusicTime = 0;
  var musicSwitchId = 0;

  try {
    musicWanted = localStorage.getItem('music') === 'on';
    siteMusicTime = parseFloat(localStorage.getItem('siteMusicTime') || '0') || 0;
  } catch (e) {}

  function renderMusicIcon() {
    if (!musicIcon || !musicBtn) return;
    var playing = bgMusic && !bgMusic.paused;
    musicIcon.innerHTML = playing ? NOTE_ON : NOTE_OFF;
    musicBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    musicBtn.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    musicBtn.title = playing ? 'Pause background music' : 'Play background music';
  }

  function saveSiteMusicTime() {
    if (currentMusicMode !== 'site' || !bgMusic || !isFinite(bgMusic.currentTime)) return;
    siteMusicTime = bgMusic.currentTime;
    try { localStorage.setItem('siteMusicTime', String(siteMusicTime)); } catch (e) {}
  }

  function setMusicSource(src, mode, shouldPlay) {
    if (!bgMusic || !src) return;

    saveSiteMusicTime();
    currentMusicMode = mode;
    var switchId = ++musicSwitchId;
    bgMusic.onerror = null;
    bgMusic.pause();

    var sourceChanged = bgMusic.getAttribute('src') !== src;
    if (sourceChanged) {
      bgMusic.setAttribute('src', src);
      bgMusic.load();
    }

    function finishSwitch() {
      if (switchId !== musicSwitchId) return;
      if (mode === 'site') {
        var duration = bgMusic.duration;
        var target = siteMusicTime || 0;
        if (isFinite(duration) && duration > 0) target = Math.min(target, Math.max(0, duration - 0.25));
        try { if (Math.abs(bgMusic.currentTime - target) > 0.5) bgMusic.currentTime = target; } catch (e) {}
      }
      if (shouldPlay) tryPlayMusic();
      else renderMusicIcon();
    }

    if (bgMusic.readyState >= 1) finishSwitch();
    else bgMusic.addEventListener('loadedmetadata', finishSwitch, { once: true });
  }

  function tryPlayMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0.35;
    var p;
    try { p = bgMusic.play(); } catch (e) { renderMusicIcon(); return; }
    if (p && typeof p.then === 'function') {
      p.then(function () {
        renderMusicIcon();
        try { localStorage.setItem('music', 'on'); } catch (e) {}
      }).catch(function () { renderMusicIcon(); });
    }
  }

  function playSelectedMemberMusic(member) {
    if (!bgMusic || !member || activeRoute !== '/halloffame') return;
    var memberTrack = member.music;
    currentMemberMusic = memberTrack || null;
    if (!memberTrack) {
      setMusicSource(siteMusicSrc, 'site', musicWanted);
      return;
    }

    musicWanted = true;
    try { localStorage.setItem('music', 'on'); } catch (e) {}
    setMusicSource(memberTrack, 'member', true);
    bgMusic.onerror = function () {
      bgMusic.onerror = null;
      currentMemberMusic = null;
      setMusicSource(siteMusicSrc, 'site', true);
    };
  }

  if (bgMusic && musicBtn) {
    renderMusicIcon();
    musicBtn.addEventListener('click', function () {
      if (bgMusic.paused) {
        musicWanted = true;
        try { localStorage.setItem('music', 'on'); } catch (e) {}
        tryPlayMusic();
      } else {
        musicWanted = false;
        try { localStorage.setItem('music', 'off'); } catch (e) {}
        bgMusic.pause();
        renderMusicIcon();
      }
    });

    bgMusic.addEventListener('play', renderMusicIcon);
    bgMusic.addEventListener('pause', function () { saveSiteMusicTime(); renderMusicIcon(); });
    bgMusic.addEventListener('timeupdate', saveSiteMusicTime);

    // The site-wide track remains active on every non-carousel page.
    if (bgMusic.getAttribute('src') !== siteMusicSrc) {
      bgMusic.setAttribute('src', siteMusicSrc);
    }
    var startEntranceMusic = false;
    try {
      startEntranceMusic = sessionStorage.getItem('alfarsiStartEntranceMusic') === 'yes';
      if (startEntranceMusic) sessionStorage.removeItem('alfarsiStartEntranceMusic');
    } catch (e) {}
    if (musicWanted || startEntranceMusic) tryPlayMusic();
  }

  function buildHallOfFame() {
    var fameGrid = document.getElementById('fameGrid');
    if (!fameGrid) return;

    var fameMembers = MEMBERS.filter(function(m) { return m.hall === true; });

    fameGrid.innerHTML = fameMembers.map(function(m, i) {
      var bgSrc = m.banner ? m.banner : 'https://cdn.discordapp.com/embed/avatars/0.png';
      var avatarSrc = 'https://cdn.discordapp.com/embed/avatars/0.png';

      return '<div class="fame-card fade-up" style="animation-delay:' + (i * 100) + 'ms" data-name="' + escapeHTML(m.name) + '">' +
        '<img class="fame-card-bg" src="' + escapeHTML(bgSrc) + '" alt="" loading="lazy">' +
        '<div class="fame-card-overlay"></div>' +
        '<div class="fame-card-content">' +
          '<div class="fame-card-header">' +
            '<div class="fame-card-avatar-wrap">' +
              '<img class="fame-card-avatar" src="' + avatarSrc + '" alt="' + escapeHTML(m.name) + '">' +
              '<img class="avatar-deco" alt="" aria-hidden="true">' +
            '</div>' +
            '<div class="fame-card-text">' +
              '<h3 class="fame-card-name">' + escapeHTML(m.name) + '</h3>' +
              '<p class="fame-card-handle">' + escapeHTML(m.handle) + '</p>' +
            '</div>' +
          '</div>' +
          '<p class="fame-card-bio">' + escapeHTML(m.bio) + '</p>' +
          '<div class="fame-card-tags">' +
            '<div class="fame-card-tag"></div>' +
            '<div class="fame-card-tag"></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  var showcase = document.getElementById('showcase');
  var carousel = document.getElementById('carousel');
  var rail = document.getElementById('rail');
  var gridView = document.getElementById('gridView');
  var idAvatar = document.getElementById('identityAvatar');
  var idDeco = document.getElementById('identityDeco');
  var idName = document.getElementById('identityName');
  var idHandle = document.getElementById('identityHandle');
  var idRole = document.getElementById('identityRole');
  var idBio = document.getElementById('identityBio');
  var viewSingle = document.getElementById('viewSingle');
  var viewGrid = document.getElementById('viewGrid');

  var index = 0;
  var total = MEMBERS.length;

  function buildCarousel() {
    carousel.innerHTML = MEMBERS.map(function (m, i) {
      var cached = presenceCache[m.name];
      var user = cached && cached.discord_user;
      var initialImg = m.banner || (user ? (getBannerUrl(user.id, user.banner) || getAvatarUrl(user.id, user.avatar)) : 'https://cdn.discordapp.com/embed/avatars/0.png');
      return '<div class="carousel-card" data-index="' + i + '" role="option" aria-selected="' + (i === index) + '">' +
        '<div class="card-overlay"></div>' +
        '<span class="card-label">' + escapeHTML(m.name.toUpperCase() + '  ' + (m.role || '')) + '</span>' +
        '<div class="card-presence" data-status="offline"><span class="dot"></span><span class="presence-label">Offline</span></div>' +
        '<img src="' + initialImg + '" alt="' + m.name + '">' +
      '</div>';
    }).join('');
  }

  function updatePositions() {
    var cards = carousel.querySelectorAll('.carousel-card');
    cards.forEach(function (card, i) {
      var diff = i - index;
      var pos;
      if (diff === 0) pos = '0';
      else if (diff === 1) pos = '1';
      else if (diff === -1) pos = '-1';
      else if (diff === 2) pos = '2';
      else if (diff === -2) pos = '-2';
      else pos = 'hidden';

      if (pos === 'hidden') {
        card.setAttribute('data-pos', 'hidden');
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = 'translate(-50%,-50%) translateZ(-500px)';
        card.style.zIndex = '0';
        return;
      }
      card.style.opacity = '';
      card.style.transform = '';
      card.style.zIndex = '';
      card.setAttribute('data-pos', pos);
      card.style.pointerEvents = (pos === '0') ? 'auto' : 'none';
      card.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });

    var m = MEMBERS[index];
    var selectedData = presenceCache[m.name];
    var selectedUser = selectedData && selectedData.discord_user;
    var selectedBanner = m.banner || (selectedUser ? (getBannerUrl(selectedUser.id, selectedUser.banner) || getAvatarUrl(selectedUser.id, selectedUser.avatar)) : 'https://cdn.discordapp.com/embed/avatars/0.png');
    document.getElementById('view-management').style.setProperty('--selected-banner', 'url("' + String(selectedBanner).replace(/["\\]/g, '') + '")');
    idName.textContent = displayName(m, selectedData);
    idHandle.textContent = m.handle;
    idRole.textContent = '';

    renderPresence();

    var steps = rail.querySelectorAll('.rail-step');
    steps.forEach(function (s, i) {
      var on = i === index;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        var rTop = rail.scrollTop;
        var rBottom = rTop + rail.clientHeight;
        var sTop = s.offsetTop;
        var sBottom = sTop + s.offsetHeight;
        if (sTop < rTop) rail.scrollTop = sTop - 8;
        else if (sBottom > rBottom) rail.scrollTop = sBottom - rail.clientHeight + 8;
      }
    });
  }

  function buildRail() {
    rail.innerHTML = MEMBERS.map(function (m, i) {
      return '<button class="rail-step' + (i === index ? ' is-active' : '') + '" type="button" role="tab" aria-label="Go to ' + m.name + '" aria-selected="' + (i === index) + '"><span>' + pad(i + 1) + '</span></button>';
    }).join('');
    rail.querySelectorAll('.rail-step').forEach(function (btn, i) {
      btn.addEventListener('click', function () { goTo(i); });
    });
  }
  
  console.log("reverse engineering is a crime, but resu did it anyway..");

  function buildGrid() {
    gridView.innerHTML = MEMBERS.map(function (m) {
      return '<article class="grid-card" data-name="' + m.name + '">' +
        '<div class="grid-presence" data-status="offline"><span class="dot"></span><span class="grid-presence-label">Offline</span></div>' +
        '<div class="avatar-wrapper">' +
          '<img class="avatar" src="https://cdn.discordapp.com/embed/avatars/0.png" alt="' + m.name + '">' +
          '<img class="avatar-deco" alt="" aria-hidden="true">' +
        '</div>' +
        '<h3 class="member-name">' + m.name + '</h3>' +
        '<p class="member-role">' + m.role + '</p>' +
        '<p class="member-bio">' + m.bio + '</p>' +
      '</article>';
    }).join('');
  }

  function goTo(i) { index = (i + total) % total; updatePositions(); playSelectedMemberMusic(MEMBERS[index]); }
  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  document.addEventListener('keydown', function (e) {
    if (!views['/halloffame'].classList.contains('active')) return;
    if (showcase.classList.contains('grid-mode')) return;
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); next(); }
  });

  var startX = null, startY = null;
  showcase.addEventListener('touchstart', function (e) {
    if (showcase.classList.contains('grid-mode')) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  showcase.addEventListener('touchend', function (e) {
    if (startX === null || showcase.classList.contains('grid-mode')) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) goTo(index + (dx < 0 ? 1 : -1));
    else if (Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) goTo(index + (dy < 0 ? 1 : -1));
    startX = null; startY = null;
  }, { passive: true });

  var scrollAccum = 0;
  var scrollIdleTimer = null;
  var SCROLL_THRESHOLD = 80;

  function resetScrollAccumSoon() {
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(function () {
      scrollAccum = 0;
    }, 200);
  }

  window.addEventListener('wheel', function (e) {
    if (activeRoute !== '/halloffame' || !views['/halloffame'].classList.contains('active')) return;
    if (showcase.classList.contains('grid-mode')) return;

    e.preventDefault();
    e.stopPropagation();
    scrollAccum += e.deltaY;

    if (Math.abs(scrollAccum) >= SCROLL_THRESHOLD) {
      if (scrollAccum > 0) next();
      else prev();
      scrollAccum = 0;
    }
    resetScrollAccumSoon();
  }, { passive: false });

  function setView(mode) {
    var isGrid = mode === 'grid';
    showcase.classList.toggle('grid-mode', isGrid);
    viewGrid.classList.toggle('is-active', isGrid);
    viewSingle.classList.toggle('is-active', !isGrid);
    viewGrid.setAttribute('aria-pressed', isGrid ? 'true' : 'false');
    viewSingle.setAttribute('aria-pressed', isGrid ? 'false' : 'true');
    try { localStorage.setItem('membersView', mode); } catch (e) {}
    renderPresence();
  }
  viewGrid.addEventListener('click', function () { setView('grid'); });
  viewSingle.addEventListener('click', function () { setView('single'); });

  var LANYARD_REST_BASE = 'https://api.lanyard.rest/v1/users/';
  var LANYARD_SOCKET_URL = 'wss://api.lanyard.rest/socket';

  var presenceCache = {};
  var socket = null;
  var heartbeatTimer = null;
  var reconnectTimer = null;
  var gotInit = false;

  function isPlaceholder(id) {
    return !id || id.indexOf('REPLACE_WITH') === 0;
  }

  function getAvatarUrl(userId, hash) {
    if (!hash) return 'https://cdn.discordapp.com/embed/avatars/0.png';
    var ext = hash.startsWith('a_') ? 'gif' : 'png';
    return 'https://cdn.discordapp.com/avatars/' + userId + '/' + hash + '.' + ext + '?size=512';
  }

  function getBannerUrl(userId, hash) {
    if (!hash) return null;
    var ext = hash.startsWith('a_') ? 'gif' : 'png';
    return 'https://cdn.discordapp.com/banners/' + userId + '/' + hash + '.' + ext + '?size=600';
  }

  function statusLabel(s) {
    if (s === 'online') return 'Online';
    if (s === 'idle') return 'Idle';
    if (s === 'dnd') return 'Do Not Disturb';
    return 'Offline';
  }

  function activityLabel(data) {
    if (!data) return null;

    if (data.listening_to_spotify && data.spotify) {
      return {
        type: 'spotify',
        text: data.spotify.song + ' — ' + data.spotify.artist,
        icon: data.spotify.album_art_url
      };
    }

    var acts = data.activities;
    if (!acts || !acts.length) return null;

    var a = acts[0];
    var prefix = a.type === 0 ? 'Playing'
               : a.type === 1 ? 'Streaming'
               : a.type === 2 ? 'Listening'
               : a.type === 3 ? 'Watching'
               : a.type === 5 ? 'Competing'
               : 'Doing';
    return {
      type: 'activity',
      text: prefix + ' ' + (a.name || ''),
      icon: null
    };
  }

  function allLanyardMembers() { return MEMBERS.concat(COMMUNITY_MEMBERS); }

  function memberFromId(userId) {
    var all = allLanyardMembers();
    for (var i = 0; i < all.length; i++) {
      if (all[i].discordId && all[i].discordId === userId) return all[i];
    }
    return null;
  }

  function fetchPresenceREST(name) {
    var member = allLanyardMembers().find(function(m) { return m.name === name; });
    if (!member || isPlaceholder(member.discordId)) return Promise.resolve(null);

    return fetch(LANYARD_REST_BASE + member.discordId)
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j && j.success && j.data) {
          presenceCache[name] = j.data;
          return j.data;
        }
        return null;
      })
      .catch(function () { return null; });
  }

  function fetchAllREST() {
    return Promise.all(allLanyardMembers().map(function (m) { return fetchPresenceREST(m.name); }))
      .then(function () { renderPresence(); });
  }

  function connectSocket() {
    if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) return;

    var ids = allLanyardMembers().map(function (m) { return m.discordId; })
                     .filter(function (id) { return !isPlaceholder(id); });
    if (!ids.length) return;

    gotInit = false;
    socket = new WebSocket(LANYARD_SOCKET_URL);

    var initTimeout = setTimeout(function () {
      if (!gotInit) fetchAllREST();
    }, 5000);

    socket.onopen = function () {
      socket.send(JSON.stringify({ op: 2, d: { subscribe_to_ids: ids } }));
    };

    socket.onmessage = function (event) {
      var msg;
      try { msg = JSON.parse(event.data); } catch (e) { return; }

      if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
        if (heartbeatTimer) clearInterval(heartbeatTimer);
        heartbeatTimer = setInterval(function () {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ op: 3 }));
          }
        }, msg.d.heartbeat_interval);
      }

      if (msg.op === 0 && msg.t === 'INIT_STATE') {
        gotInit = true;
        clearTimeout(initTimeout);
        var map = msg.d || {};
        Object.keys(map).forEach(function (userId) {
          var member = memberFromId(userId);
          if (member) presenceCache[member.name] = map[userId];
        });
        renderPresence();
      }

      if (msg.op === 0 && msg.t === 'PRESENCE_UPDATE') {
        var userId = msg.d && msg.d.user_id;
        if (!userId) return;
        var member = memberFromId(userId);
        if (member) {
          presenceCache[member.name] = msg.d;
          renderPresence();
        }
      }
    };

    socket.onclose = function () {
      socket = null;
      clearTimeout(initTimeout);
      if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
      fetchAllREST();
      if (!reconnectTimer) {
        reconnectTimer = setTimeout(function () {
          reconnectTimer = null;
          connectSocket();
        }, 10000);
      }
    };

    socket.onerror = function () {
      if (socket) socket.close();
    };
  }

  function renderPresence() {
    document.querySelectorAll('.fame-card').forEach(function (card) {
      var name = card.getAttribute('data-name');
      var member = MEMBERS.find(function (m) { return m.name === name; });
      var data = presenceCache[name];
      var user = data && data.discord_user;

      var img = card.querySelector('.fame-card-avatar');
      if (img && user) img.src = getAvatarUrl(user.id, user.avatar);

      applyDeco(card.querySelector('.avatar-deco'), user);

      var nameEl = card.querySelector('.fame-card-name');
      if (nameEl && member) nameEl.textContent = displayName(member, data);

      var bioEl = card.querySelector('.fame-card-bio');
      if (bioEl && member) bioEl.textContent = bioText(member, data);
    });

    var m = MEMBERS[index];
    if (!m) return;
    var data = presenceCache[m.name];
    var status = data ? data.discord_status : 'offline';
    var user = data && data.discord_user;

    var dot = document.getElementById('identityDot');
    if (dot) { dot.setAttribute('data-status', status); dot.title = statusLabel(status); }

    if (user) {
      idAvatar.src = getAvatarUrl(user.id, user.avatar);
    } else {
      idAvatar.src = 'https://cdn.discordapp.com/embed/avatars/0.png';
    }

    applyDeco(idDeco, user);

    idName.textContent = displayName(m, data);

    if (idBio) idBio.textContent = bioText(m, data);

    var chip = document.getElementById('identityActivity');
    var chipIcon = document.getElementById('identityActivityIcon');
    var chipText = document.getElementById('identityActivityText');
    var act = data ? activityLabel(data) : null;

    if (act) {
      chip.classList.remove('hidden');
      chip.classList.toggle('spotify', act.type === 'spotify');
      chipText.innerHTML = '<span class="chip-label">' +
        (act.type === 'spotify' ? 'Spotify' : 'Activity') +
        '</span> · ' + escapeHTML(act.text);
      if (act.icon) { chipIcon.src = act.icon; chipIcon.style.display = ''; }
      else { chipIcon.style.display = 'none'; }
    } else {
      chip.classList.add('hidden');
    }

    carousel.querySelectorAll('.carousel-card').forEach(function (card) {
      var cardIndex = Number(card.getAttribute('data-index'));
      var cardMember = MEMBERS[cardIndex];
      if (!cardMember) return;

      var cardData = presenceCache[cardMember.name];
      var cardUser = cardData && cardData.discord_user;
      var cardImg = card.querySelector('img');

      if (cardImg) {
        var bannerUrl = cardMember.banner || (cardUser ? getBannerUrl(cardUser.id, cardUser.banner) : null);
        var imageUrl = bannerUrl || (cardUser ? getAvatarUrl(cardUser.id, cardUser.avatar) : 'https://cdn.discordapp.com/embed/avatars/0.png');
        if (cardImg.getAttribute('src') !== imageUrl) cardImg.src = imageUrl;
      }

      var badge = card.querySelector('.card-presence');
      if (badge) {
        var cardStatus = cardData ? cardData.discord_status : 'offline';
        badge.setAttribute('data-status', cardStatus);
        var label = badge.querySelector('.presence-label');
        if (label) label.textContent = statusLabel(cardStatus);
      }
    });

    gridView.querySelectorAll('.grid-card').forEach(function (gc) {
      var gName = gc.getAttribute('data-name');
      var gData = presenceCache[gName];
      var gStatus = gData ? gData.discord_status : 'offline';
      var gUser = gData && gData.discord_user;

      var gImg = gc.querySelector('.avatar');
      if (gImg) {
        if (gUser) {
          gImg.src = getAvatarUrl(gUser.id, gUser.avatar);
        } else {
          gImg.src = 'https://cdn.discordapp.com/embed/avatars/0.png';
        }
      }

      applyDeco(gc.querySelector('.avatar-deco'), gUser);

      var gNameEl = gc.querySelector('.member-name');
      var gMember = MEMBERS.find(function (x) { return x.name === gName; });
      if (gNameEl && gMember) gNameEl.textContent = displayName(gMember, gData);

      var gBioEl = gc.querySelector('.member-bio');
      if (gBioEl && gMember) gBioEl.textContent = bioText(gMember, gData);

      var gp = gc.querySelector('.grid-presence');
      if (gp) {
        gp.setAttribute('data-status', gStatus);
        var gl = gp.querySelector('.grid-presence-label');
        if (gl) gl.textContent = statusLabel(gStatus);
      }
    });
    renderExclusivePresence();
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      fetchAllREST();
      if (!reconnectTimer) connectSocket();
    }
  });

  function renderExclusivePresence() {
    var target = document.getElementById('membersDirectory');
    if (!target) return;
    target.querySelectorAll('.exclusive-card').forEach(function (card) {
      var i = Number(card.getAttribute('data-exclusive-index'));
      var member = COMMUNITY_MEMBERS[i];
      if (!member) return;
      var data = presenceCache[member.name];
      var user = data && data.discord_user;
      var avatar = user ? getAvatarUrl(user.id, user.avatar) : (member.avatar || 'https://cdn.discordapp.com/embed/avatars/0.png');
      var banner = member.banner || (user ? getBannerUrl(user.id, user.banner) : '') || avatar;
      var name = displayName(member, data) || member.name;
      var status = data ? data.discord_status : 'offline';
      var image = card.querySelector('.exclusive-avatar');
      var detailImage = card.querySelector('.exclusive-detail-avatar');
      if (image && image.src !== avatar) image.src = avatar;
      if (detailImage && detailImage.src !== avatar) detailImage.src = avatar;
      var bg = card.querySelector('.exclusive-card-bg');
      if (bg) bg.style.backgroundImage = 'url("' + banner.replace(/["\\]/g, '') + '")';
      card.querySelectorAll('h2').forEach(function (el) { el.textContent = name; });
      var handle = card.querySelector('.exclusive-handle');
      if (handle) handle.textContent = member.handle || (user && user.username ? '@' + user.username : '');
      card.querySelectorAll('.exclusive-presence').forEach(function (dot) { dot.setAttribute('data-status', status); });
      var statusText = card.querySelector('.exclusive-detail-status span');
      if (statusText) statusText.textContent = statusLabel(status);
      var bio = card.querySelector('.exclusive-bio');
      if (bio) bio.textContent = bioText(member, data) || member.bio || '';
      var act = card.querySelector('.exclusive-activity');
      var activity = activityLabel(data);
      if (act) act.textContent = activity ? activity.text : '';
    });
  }

  function initCommunityNamesCard() {
    var card = document.getElementById('communityNamesCard');
    if (!card) return;
    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove('is-open');
      document.body.classList.remove('community-names-open');
      if (activeModal === modal) activeModal = null;
      window.setTimeout(function () { if (modal.parentNode) modal.parentNode.removeChild(modal); }, 220);
      document.removeEventListener('keydown', onKeydown);
      card.focus();
    }
    var activeModal = null;
    function onKeydown(event) {
      if (event.key === 'Escape' && activeModal) closeModal(activeModal);
    }
    card.addEventListener('click', function () {
      if (activeModal) return;
      var modal = document.createElement('div');
      modal.className = 'community-names-modal';
      modal.id = 'communityNamesModal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'communityNamesTitle');
      modal.setAttribute('aria-label', 'KONNICHIWA S2 BANNER');
      modal.innerHTML = `
        <div class="community-names-panel" role="document" aria-label="KONNICHIWA S2 banner canvas">
          <div class="s2-card-snowfall" aria-hidden="true"></div>
          <div class="s2-banner-content">
            <h2 class="s2-banner-title" id="communityNamesTitle">KENCHIE KYU ADAM</h2>
            <div class="s2-banner-names" aria-label="Community names">
              <span>Iyah, Ciya, Kaeri, Gab, Meg,</span>
              <span>Luca, Rich, Gia, Zai, Jia, Lao,</span>
              <span>Kye, Syeb, Flex, Ziyah, Aezeya, Lexus,</span>
              <span>Calm, Sam, Trev, Kel, Kiya, Kwene,</span>
              <span>Silva, Yin, Haku, Pyu, Yali, Mer,</span>
              <span>Ish, Athena, Vii, Kyu, Revy, Cozy,</span>
              <span>Kaii, Koide, Reed, Mostt, Xavii,</span>
              <span>Cosmo, Russ, Ikaris, Slicer</span>
            </div>
            <div class="s2-banner-mark" aria-label="Konnichiwa">
              <div class="s2-banner-mark-english">KONNICHIWA</div>
              <div class="s2-banner-mark-japanese" lang="ja">こんにちは</div>
            </div>
          </div>
        </div>`;
      var cardSnow = modal.querySelector('.s2-card-snowfall');
      for (var snowIndex = 0; snowIndex < 42; snowIndex++) {
        var snowDot = document.createElement('i');
        snowDot.className = 's2-card-snowflake';
        snowDot.style.left = (Math.random() * 100) + '%';
        snowDot.style.setProperty('--flake-size', (2 + Math.random() * 3) + 'px');
        snowDot.style.setProperty('--flake-duration', (8 + Math.random() * 10) + 's');
        snowDot.style.setProperty('--flake-delay', (-Math.random() * 18) + 's');
        snowDot.style.setProperty('--flake-drift', ((Math.random() - .5) * 55) + 'px');
        cardSnow.appendChild(snowDot);
      }
      modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(modal); });
      document.body.appendChild(modal);
      activeModal = modal;
      document.body.classList.add('community-names-open');
      document.addEventListener('keydown', onKeydown);
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
    });
  }

  function restoreSiteMusic() {
    if (currentMusicMode !== 'site') setMusicSource(siteMusicSrc, 'site', musicWanted);
  }

  function playExclusiveMusic(member) {
    if (!member || !member.music || !bgMusic) return;
    musicWanted = true;
    try { localStorage.setItem('music', 'on'); } catch (e) {}
    setMusicSource(member.music, 'exclusive', true);
    bgMusic.onerror = function () { bgMusic.onerror = null; restoreSiteMusic(); };
  }

  buildHallOfFame();
  initCommunityNamesCard();
  buildCarousel();
  buildRail();
  buildGrid();

  var savedView = null;
  try { savedView = localStorage.getItem('membersView'); } catch (e) {}
  if (savedView === 'grid') setView('grid');

  updatePositions();
  applyRoute();
})();
