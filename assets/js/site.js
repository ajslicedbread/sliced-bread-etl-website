// Sliced Bread ETL website: "For who" menu, capability tabs, review carousel and cookie consent.
(function () {
  // "For who" dropdown in the navigation
  document.querySelectorAll('[data-menu-toggle]').forEach(function (button) {
    var menu = document.getElementById(button.getAttribute('aria-controls'));
    if (!menu) return;

    function setOpen(open) {
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
    }

    button.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(menu.hidden);
    });

    document.addEventListener('click', function (event) {
      if (!menu.hidden && !menu.contains(event.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        button.focus();
      }
    });
  });

  // Capability tabs
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.tabIndex = active ? 0 : -1;
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        select(i, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
  });

  // Customer review carousel
  document.querySelectorAll('[data-reviews]').forEach(function (root) {
    var items = Array.prototype.slice.call(root.querySelectorAll('.v-qitem'));
    var dots = Array.prototype.slice.call(root.querySelectorAll('.v-qdots i'));
    var current = 0;

    function show(index) {
      current = (index + items.length) % items.length;
      items.forEach(function (item, i) {
        item.setAttribute('data-on', i === current ? 'true' : 'false');
        item.setAttribute('aria-hidden', i === current ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('data-on', i === current ? 'true' : 'false');
      });
    }

    root.querySelector('[data-review-prev]').addEventListener('click', function () {
      show(current - 1);
    });
    root.querySelector('[data-review-next]').addEventListener('click', function () {
      show(current + 1);
    });
  });

  // Cookie consent. Optional scripts stay off until the visitor accepts.
  // To add an optional tracker, mark it up as:
  //   <script type="text/plain" data-consent="analytics" src="..."></script>
  // It is switched on after Accept and never runs after Deny.
  var CONSENT_KEY = 'sb-consent';
  var CONSENT_DAYS = 30;
  var PRIVACY_URL = 'privacy-policy.html';

  function readConsent() {
    try {
      var saved = JSON.parse(localStorage.getItem(CONSENT_KEY));
      if (saved && (saved.choice === 'accepted' || saved.choice === 'denied') && saved.expires > Date.now()) return saved.choice;
    } catch (e) {}
    return null;
  }

  function saveConsent(choice) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: choice, expires: Date.now() + CONSENT_DAYS * 86400000 }));
    } catch (e) {}
  }

  // Google Tag Manager loads only after the visitor accepts.
  var GTM_ID = 'GTM-PS48VJW7';
  function loadTagManager() {
    if (window.__sbGtm) return;
    window.__sbGtm = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(tag);
  }

  function enableOptionalScripts() {
    loadTagManager();
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(function (old) {
      var s = document.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) {
        if (a.name !== 'type') s.setAttribute(a.name, a.value);
      });
      s.text = old.text;
      old.parentNode.replaceChild(s, old);
    });
  }

  var banner = null;
  var previous = readConsent();

  function closeBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function choose(choice) {
    var wasAccepted = previous === 'accepted';
    saveConsent(choice);
    previous = choice;
    closeBanner();
    if (choice === 'accepted') enableOptionalScripts();
    else if (wasAccepted) window.location.reload(); // stop anything already running
  }

  function openBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'v-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie settings');
    banner.innerHTML =
      '<p>We\u2019d like to use analytics cookies to improve the site. Optional, off unless you accept. ' +
      '<a href="' + PRIVACY_URL + '">Privacy policy</a></p>' +
      '<div class="v-consent-actions">' +
      '<button type="button" class="v-btn v-btn-dark v-btn-sm v-consent-deny">Deny</button>' +
      '<button type="button" class="v-btn v-btn-dark v-btn-sm v-consent-accept">Accept</button>' +
      '</div>';
    banner.querySelector('.v-consent-deny').addEventListener('click', function () { choose('denied'); });
    banner.querySelector('.v-consent-accept').addEventListener('click', function () { choose('accepted'); });
    document.body.appendChild(banner);
  }

  var footerNav = document.querySelector('.v-foot-cols');
  if (footerNav) {
    var settings = document.createElement('a');
    settings.href = '#cookie-settings';
    settings.textContent = 'Cookie settings';
    settings.addEventListener('click', function (event) {
      event.preventDefault();
      openBanner();
    });
    footerNav.appendChild(settings);
  }

  if (previous === 'accepted') enableOptionalScripts();
  if (previous === null) openBanner();
})();
