/* CHUS BZN — consentimiento de cookies + Google Analytics 4
   Carga GA4 SOLO si el visitante acepta. Sin aceptar no se ejecuta nada.
   Expone window.chbzTrack(nombre, params) para medir eventos. */
(function () {
  'use strict';

  var GA_ID = 'G-B07N7R54N5';
  var KEY = 'chbz_consent_v1';
  var state = null;
  try { state = localStorage.getItem(KEY); } catch (e) { state = null; }

  var T = {
    es: {
      text: 'Usamos cookies de Google Analytics para saber cuántas visitas recibimos y qué páginas funcionan. Solo se activan si aceptas.',
      yes: 'Aceptar', no: 'Rechazar', more: 'Más información sobre privacidad'
    },
    ca: {
      text: 'Utilitzem galetes de Google Analytics per saber quantes visites rebem i quines pàgines funcionen. Només s\'activen si acceptes.',
      yes: 'Acceptar', no: 'Rebutjar', more: 'Més informació sobre privacitat'
    },
    en: {
      text: 'We use Google Analytics cookies to see how many visits we get and which pages work. They only run if you accept.',
      yes: 'Accept', no: 'Reject', more: 'More about privacy'
    }
  };

  function lang() {
    var l = (document.documentElement.getAttribute('lang') || 'es').slice(0, 2).toLowerCase();
    return T[l] ? l : 'es';
  }

  function basePath() {
    var cs = document.currentScript;
    var src = cs && cs.src ? cs.src : '';
    var i = src.indexOf('js/consent-ga.js');
    return i > -1 ? src.slice(0, i) : '';
  }

  function loadGA() {
    if (window.__chbzGA) return;
    window.__chbzGA = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  /* Eventos: solo se envían si hay consentimiento. */
  window.chbzTrack = function (name, params) {
    if (state !== 'granted' || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
  };

  function decide(value) {
    state = value;
    try { localStorage.setItem(KEY, value); } catch (e) {}
    if (value === 'granted') loadGA();
    var el = document.getElementById('chbz-consent');
    if (el && el.parentNode) el.parentNode.removeChild(el);
  }

  function styleHref() {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = basePath() + 'css/consent.css';
    return l;
  }

  function buildBanner() {
    var t = T[lang()];
    var wrap = document.createElement('div');
    wrap.id = 'chbz-consent';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', t.text);

    var p = document.createElement('p');
    p.className = 'chbz-consent-text';
    p.textContent = t.text;

    var link = document.createElement('a');
    link.className = 'chbz-consent-link';
    link.href = basePath() + 'privacidad.html';
    link.textContent = t.more;

    var actions = document.createElement('div');
    actions.className = 'chbz-consent-actions';

    var no = document.createElement('button');
    no.type = 'button';
    no.className = 'chbz-btn chbz-btn-ghost';
    no.textContent = t.no;
    no.addEventListener('click', function () { decide('denied'); });

    var yes = document.createElement('button');
    yes.type = 'button';
    yes.className = 'chbz-btn chbz-btn-solid';
    yes.textContent = t.yes;
    yes.addEventListener('click', function () { decide('granted'); });

    actions.appendChild(no);
    actions.appendChild(yes);

    var body = document.createElement('div');
    body.className = 'chbz-consent-body';
    body.appendChild(p);
    body.appendChild(link);

    wrap.appendChild(body);
    wrap.appendChild(actions);
    document.body.appendChild(wrap);
  }

  window.chbzConsentOpen = function () {
    if (document.getElementById('chbz-consent')) return;
    if (!document.querySelector('link[href$="css/consent.css"]')) {
      document.head.appendChild(styleHref());
    }
    buildBanner();
  };

  function init() {
    if (state === 'granted') { loadGA(); return; }
    if (state === 'denied') return;
    document.head.appendChild(styleHref());
    buildBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
