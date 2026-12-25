// Asks before using Google Analytics. Nothing from Google loads until a visitor accepts.
(function () {
  var script = document.currentScript;
  var id = script.dataset.id;
  var live = script.dataset.live === 'yes'; // local previews never send visits to Google
  var KEY = 'g13e-analytics-consent';
  var DAYS = 180; // ask again after about six months
  var DAY_MS = 24 * 60 * 60 * 1000;

  var banner = document.getElementById('consent');
  var settings = document.getElementById('consent-settings');
  var loaded = false;

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && Date.now() - saved.time < DAYS * DAY_MS) return saved.choice;
    } catch (e) {}
    return null;
  }

  function save(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, time: Date.now() })); } catch (e) {}
  }

  function load() {
    if (loaded) return;
    loaded = true;
    if (!live) { console.info('Local preview: Google Analytics would load now.'); return; }
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: DAYS * 24 * 60 * 60,
      cookie_update: false
    });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }

  function clearCookies() {
    var host = location.hostname;
    document.cookie.split(';').forEach(function (item) {
      var name = item.split('=')[0].trim();
      if (name !== '_ga' && name.indexOf('_ga_') !== 0) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (domain) {
        document.cookie = name + '=; path=/; max-age=0' + domain;
      });
    });
  }

  function show(focus) {
    banner.hidden = false;
    document.body.style.paddingBottom = banner.offsetHeight + 'px';
    if (focus) banner.focus();
  }

  function hide() {
    banner.hidden = true;
    document.body.style.paddingBottom = '';
  }

  banner.addEventListener('click', function (event) {
    var button = event.target.closest('[data-consent]');
    if (!button) return;
    var choice = button.dataset.consent;
    save(choice);
    hide();
    if (choice === 'granted') return load();
    window['ga-disable-' + id] = true;
    clearCookies();
    if (loaded) location.reload(); // also removes the script that is already running
  });

  settings.hidden = false;
  settings.addEventListener('click', function () { show(true); });

  var choice = read();
  if (choice === 'granted') load();
  else {
    clearCookies(); // the earlier choice was "no", or it has expired
    if (choice === null) show(false);
  }
})();
