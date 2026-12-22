/* Shared interactive utilities for Jesse & Mariska wedding mockups (offline & file:// compatible) */
(function () {
  'use strict';

  var ZONES = [
    {
      id: 'parking',
      label: 'Parkeerplaats Bosstraat',
      shortLabel: 'Parkeren',
      tag: 'Aankomst & parkeren',
      timing: 'Vanaf 13:45 (daggast) · 20:15 (avondgast)',
      walk: 'Ca. 3 minuten lopen via het bospad naar het Landhuis.',
      description: 'Navigeer direct naar de Bosstraat in Driebergen-Rijsenburg. De parkeerplaats ligt aan de oostzijde van het landgoed en is vanaf de oprijlaan duidelijk aangegeven met bordjes. Parkeren is kosteloos.',
      cta: 'Route naar Parkeerplaats Bosstraat',
      ctaHref: 'https://maps.google.com/?q=Buitenplaats+Sparrendaal+Bosstraat+Driebergen-Rijsenburg'
    },
    {
      id: 'landhuis',
      label: 'Het Landhuis',
      shortLabel: 'Landhuis',
      tag: 'Ontvangst, diner & feest',
      timing: '14:00 ontvangst · 18:00 diner · 20:30 feestavond',
      walk: 'Het monumentale middelpunt uit 1754, direct aan het voorplein.',
      description: 'Via het statige bordes betreed je de historische salons van Buitenplaats Sparrendaal. Hier verwelkomen we jullie bij aankomst, dineren de daggasten en vieren we ’s avonds samen het feest.',
      cta: 'Adres op Google Maps',
      ctaHref: 'https://maps.google.com/?q=Buitenplaats+Sparrendaal+Hoofdstraat+89+Driebergen-Rijsenburg'
    },
    {
      id: 'borrel',
      label: 'Taart, Toost & Borrel',
      shortLabel: 'Borrel',
      tag: 'Middagprogramma',
      timing: 'Vanaf ca. 15:30 uur',
      walk: 'Direct achter het Landhuis, op het terras aan de tuinzijde.',
      description: 'Na het ja-woord wandelen we een paar stappen terug richting het Landhuis voor het aansnijden van de bruidstaart, bubbels en een ontspannen borrel in de middagzon (bij regen in de salons binnen).',
      cta: 'Bekijk dagplanning',
      scrollTarget: 'schedule'
    },
    {
      id: 'ceremonie',
      label: 'Parktuin & Ceremonie',
      shortLabel: 'Ceremonie',
      tag: 'Buitenceremonie',
      timing: '14:30 uur (voor daggasten)',
      walk: 'Doorlopend vanuit het terras achter het Landhuis, de parktuin in.',
      description: 'Onder de hoge bomen van de beschutte parktuin geven we elkaar het ja-woord. Houd bij je schoenenkeuze rekening met een stukje gras en grindpaden — blokhakken of nette loafers lopen hier het fijnst.',
      cta: 'Bekijk dresscode & tips',
      scrollTarget: 'dresscode'
    }
  ];

  function copyFallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  window.copyHex = function (hex, btnEl) {
    var done = function () {
      if (!btnEl) return;
      var labelEl = btnEl.querySelector('[data-copy-label]') || btnEl;
      var prev = btnEl.getAttribute('data-orig-label');
      if (!prev) {
        prev = labelEl.textContent;
        btnEl.setAttribute('data-orig-label', prev);
      }
      labelEl.textContent = 'Gekopieerd!';
      btnEl.classList.add('is-copied');
      window.clearTimeout(btnEl._copyTimer);
      btnEl._copyTimer = window.setTimeout(function () {
        labelEl.textContent = prev;
        btnEl.classList.remove('is-copied');
      }, 1700);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(hex).then(done).catch(function () {
        copyFallback(hex);
        done();
      });
    } else {
      copyFallback(hex);
      done();
    }
  };

  function buildOverlaySvg(t) {
    var titleColor = t.svgTitleColor || '#F9F6F4';
    var labelBg = t.labelBg || t.path;
    var labelInk = t.labelInk || t.ink;
    var pinFill = t.accent;
    var pinText = t.landhuisText;

    return ''
      + '<svg class="sm-overlay-svg" viewBox="0 0 1356 1920" role="img" aria-label="Interactieve plattegrond Buitenplaats Sparrendaal">'
      + '  <defs>'
      + '    <filter id="sm-label-shadow" x="-15%" y="-15%" width="130%" height="145%">'
      + '      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#1E1415" flood-opacity="0.16"/>'
      + '    </filter>'
      + '  </defs>'
      // Top-left refined editorial estate title (sits cleanly on the empty canopy area)
      + '  <g transform="translate(88, 126)">'
      + '    <line x1="0" y1="0" x2="72" y2="0" stroke="' + titleColor + '" stroke-width="3" opacity="0.65"/>'
      + '    <text x="0" y="54" font-family="inherit" font-size="30" font-weight="600" letter-spacing="8" fill="' + titleColor + '" opacity="0.88">BUITENPLAATS</text>'
      + '    <text x="0" y="108" font-family="var(--sm-serif,Georgia,serif)" font-size="56" font-weight="400" letter-spacing="4" fill="' + titleColor + '">Sparrendaal</text>'
      + '    <text x="0" y="148" font-family="inherit" font-size="23" font-weight="400" letter-spacing="4" fill="' + titleColor + '" opacity="0.78">DRIEBERGEN · ANNO 1754</text>'
      + '  </g>'
      // Exact dashed walking route along the real footpaths: Bosstraat parking -> Landhuis
      + '  <path class="sm-route" d="M 1226 785 L 1226 882 L 1202 938 L 1202 1104 L 748 1098 L 712 1098" fill="none" stroke="' + t.accent + '" stroke-width="8" stroke-dasharray="18 16" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>'
      // Subtle connector behind the Landhuis -> Borrel -> Parktuin
      + '  <path class="sm-route-garden" d="M 590 864 L 590 582" fill="none" stroke="' + t.accent + '" stroke-width="5.5" stroke-dasharray="12 12" stroke-linecap="round" opacity="0.58"/>'
      // Subtle street labels along actual Hoofdstraat and Oprijlaan
      + '  <g opacity="0.88">'
      + '    <text x="195" y="1571" text-anchor="middle" font-family="inherit" font-size="23" font-weight="600" letter-spacing="6" fill="' + labelInk + '">HOOFDSTRAAT</text>'
      + '    <text x="564" y="1775" text-anchor="middle" font-family="inherit" font-size="22" font-weight="600" letter-spacing="5" fill="' + labelInk + '" opacity="0.78">OPRIJLAAN</text>'
      + '  </g>'
      // ZONE 1: Parktuin / Ceremonie
      + '  <g class="sm-zone" data-zone="ceremonie" tabindex="0" role="button" aria-label="Parktuin en Ceremonie">'
      + '    <rect class="sm-zone-halo" x="458" y="388" width="272" height="196" rx="22" fill="' + t.accent + '" fill-opacity="0.1" stroke="' + t.accent + '" stroke-width="4" stroke-dasharray="10 10"/>'
      + '    <circle class="sm-pin-pulse" cx="594" cy="436" r="27" fill="none" stroke="' + pinFill + '" stroke-width="6"/>'
      + '    <circle class="sm-pin" cx="594" cy="436" r="27" fill="' + pinFill + '" stroke="' + labelBg + '" stroke-width="6"/>'
      + '    <text x="594" y="446" text-anchor="middle" font-family="inherit" font-size="26" font-weight="700" fill="' + pinText + '">1</text>'
      + '    <rect filter="url(#sm-label-shadow)" x="470" y="476" width="248" height="86" rx="14" fill="' + labelBg + '" fill-opacity="0.97"/>'
      + '    <text x="594" y="514" text-anchor="middle" font-family="inherit" font-size="26" font-weight="700" letter-spacing="3.5" fill="' + labelInk + '">PARKTUIN /</text>'
      + '    <text x="594" y="546" text-anchor="middle" font-family="inherit" font-size="26" font-weight="700" letter-spacing="3.5" fill="' + labelInk + '">CEREMONIE</text>'
      + '  </g>'
      // ZONE 2: Taart / Toost / Borrel
      + '  <g class="sm-zone" data-zone="borrel" tabindex="0" role="button" aria-label="Taart, Toost en Borrel">'
      + '    <rect class="sm-zone-halo" x="456" y="612" width="256" height="218" rx="22" fill="' + t.accent + '" fill-opacity="0.1" stroke="' + t.accent + '" stroke-width="4" stroke-dasharray="10 10"/>'
      + '    <circle class="sm-pin-pulse" cx="584" cy="658" r="27" fill="none" stroke="' + pinFill + '" stroke-width="6"/>'
      + '    <circle class="sm-pin" cx="584" cy="658" r="27" fill="' + pinFill + '" stroke="' + labelBg + '" stroke-width="6"/>'
      + '    <text x="584" y="668" text-anchor="middle" font-family="inherit" font-size="26" font-weight="700" fill="' + pinText + '">2</text>'
      + '    <rect filter="url(#sm-label-shadow)" x="476" y="698" width="216" height="114" rx="14" fill="' + labelBg + '" fill-opacity="0.97"/>'
      + '    <text x="584" y="734" text-anchor="middle" font-family="inherit" font-size="25" font-weight="700" letter-spacing="3" fill="' + labelInk + '">TAART /</text>'
      + '    <text x="584" y="766" text-anchor="middle" font-family="inherit" font-size="25" font-weight="700" letter-spacing="3" fill="' + labelInk + '">TOOST /</text>'
      + '    <text x="584" y="798" text-anchor="middle" font-family="inherit" font-size="25" font-weight="700" letter-spacing="3" fill="' + labelInk + '">BORREL</text>'
      + '  </g>'
      // ZONE 3: Het Landhuis (pixel-aligned over recolored rect x=469..712, y=870..1097)
      + '  <g class="sm-zone" data-zone="landhuis" tabindex="0" role="button" aria-label="Het Landhuis">'
      + '    <rect class="sm-zone-halo" x="458" y="859" width="265" height="249" rx="10" fill="none" stroke="' + t.accent + '" stroke-width="7"/>'
      + '    <circle class="sm-pin-pulse" cx="590" cy="928" r="26" fill="none" stroke="' + t.landhuisText + '" stroke-width="5"/>'
      + '    <circle class="sm-pin" cx="590" cy="928" r="26" fill="' + t.landhuisText + '" fill-opacity="0.96"/>'
      + '    <text x="590" y="938" text-anchor="middle" font-family="inherit" font-size="25" font-weight="700" fill="' + t.landhuisFill + '">3</text>'
      + '    <text x="590" y="998" text-anchor="middle" font-family="inherit" font-size="30" font-weight="700" letter-spacing="5" fill="' + t.landhuisText + '">LANDHUIS</text>'
      + '    <text x="590" y="1036" text-anchor="middle" font-family="inherit" font-size="20" font-weight="500" letter-spacing="3.5" fill="' + t.landhuisText + '" opacity="0.82">ANNO 1754</text>'
      + '  </g>'
      // ZONE 4: Parkeerplaats Bosstraat (kept comfortably inside x<=1336)
      + '  <g class="sm-zone" data-zone="parking" tabindex="0" role="button" aria-label="Parkeerplaats Bosstraat">'
      + '    <rect class="sm-zone-halo" x="1084" y="544" width="254" height="238" rx="22" fill="' + t.accent + '" fill-opacity="0.12" stroke="' + t.accent + '" stroke-width="4" stroke-dasharray="10 10"/>'
      + '    <circle class="sm-pin-pulse" cx="1226" cy="596" r="28" fill="none" stroke="' + pinFill + '" stroke-width="6"/>'
      + '    <circle class="sm-pin" cx="1226" cy="596" r="28" fill="' + pinFill + '" stroke="' + labelBg + '" stroke-width="6"/>'
      + '    <text x="1226" y="606" text-anchor="middle" font-family="inherit" font-size="26" font-weight="700" fill="' + pinText + '">P</text>'
      + '    <rect filter="url(#sm-label-shadow)" x="1096" y="638" width="234" height="122" rx="14" fill="' + labelBg + '" fill-opacity="0.97"/>'
      + '    <text x="1213" y="676" text-anchor="middle" font-family="inherit" font-size="24" font-weight="700" letter-spacing="2.4" fill="' + labelInk + '">PARKEER</text>'
      + '    <text x="1213" y="707" text-anchor="middle" font-family="inherit" font-size="24" font-weight="700" letter-spacing="2.4" fill="' + labelInk + '">PLAATS</text>'
      + '    <text x="1213" y="739" text-anchor="middle" font-family="inherit" font-size="21" font-weight="600" letter-spacing="1.8" fill="' + (t.labelAccent || t.accent) + '">BOSSTRAAT</text>'
      + '  </g>'
      // Minimal compass rose bottom-right
      + '  <g transform="translate(1254, 1816)" opacity="0.92">'
      + '    <circle cx="0" cy="0" r="46" fill="' + labelBg + '" fill-opacity="0.92" stroke="' + t.accent + '" stroke-width="2.5"/>'
      + '    <polygon points="0,-30 9,5 0,-3 -9,5" fill="' + t.accent + '"/>'
      + '    <text x="0" y="30" text-anchor="middle" font-family="inherit" font-size="20" font-weight="700" fill="' + labelInk + '">N</text>'
      + '  </g>'
      + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('sm-shared-styles')) return;
    var style = document.createElement('style');
    style.id = 'sm-shared-styles';
    style.textContent = ''
      + '.sm-widget{display:grid;gap:1.25rem;}'
      + '.sm-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;}'
      + '.sm-toggle{display:inline-flex;border:1px solid var(--sm-border);border-radius:var(--sm-radius,999px);padding:3px;gap:2px;background:var(--sm-card);}'
      + '.sm-toggle button{appearance:none;border:0;background:transparent;color:var(--sm-muted);padding:0.45rem 0.9rem;font:inherit;font-size:0.78rem;letter-spacing:0.04em;cursor:pointer;border-radius:var(--sm-radius,999px);transition:background-color 180ms cubic-bezier(0.23,1,0.32,1),color 180ms cubic-bezier(0.23,1,0.32,1),transform 120ms ease;}'
      + '.sm-toggle button:active{transform:scale(0.98);}'
      + '.sm-toggle button.is-active{background:var(--sm-accent);color:var(--sm-on-accent);}'
      + '.sm-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,0.95fr);gap:1.75rem;align-items:start;}'
      + '.sm-canvas{position:relative;border:1px solid var(--sm-border);background:var(--sm-card);overflow:hidden;border-radius:var(--sm-frame-radius,2px);}'
      + '.sm-map-stage{position:relative;width:100%;aspect-ratio:1356 / 1920;overflow:hidden;}'
      + '.sm-base-img,.sm-orig-img{display:block;width:100%;height:100%;object-fit:cover;}'
      + '.sm-orig-img{height:auto;}'
      + '.sm-overlay-svg{position:absolute;inset:0;width:100%;height:100%;display:block;}'
      + '.sm-tap-hint{position:absolute;top:0.7rem;right:0.7rem;z-index:3;display:inline-flex;align-items:center;gap:0.42rem;padding:0.42rem 0.78rem;border-radius:999px;background:rgba(28,20,21,0.86);color:#F9F6F4;font-family:inherit;font-size:0.74rem;font-weight:500;letter-spacing:0.01em;box-shadow:0 6px 18px rgba(0,0,0,0.22);pointer-events:none;transition:opacity 240ms cubic-bezier(0.23,1,0.32,1),transform 240ms cubic-bezier(0.23,1,0.32,1);}'
      + '.sm-tap-hint svg{width:14px;height:14px;flex:0 0 auto;}'
      + '.sm-widget.has-interacted .sm-tap-hint{opacity:0;transform:translateY(-6px);}'
      + '.sm-orig-wrap{display:none;background:var(--sm-card);}'
      + '.sm-widget.show-original .sm-map-stage{display:none;}'
      + '.sm-widget.show-original .sm-orig-wrap{display:block;}'
      + '.sm-orig-caption{padding:0.65rem 1rem;font-size:0.78rem;color:var(--sm-muted);border-top:1px solid var(--sm-border);}'
      + '.sm-zone{cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent;}'
      + '.sm-zone .sm-zone-halo{opacity:0.28;transition:opacity .22s ease,stroke-width .22s ease,fill-opacity .22s ease;}'
      + '.sm-zone:hover .sm-zone-halo,.sm-zone:focus-visible .sm-zone-halo{opacity:0.85;stroke-width:6;}'
      + '.sm-zone.is-active .sm-zone-halo{opacity:1;stroke-width:7;fill-opacity:0.2;}'
      + '.sm-pin-pulse{opacity:0;transform-box:fill-box;transform-origin:center;pointer-events:none;}'
      + '.sm-zone.is-active .sm-pin-pulse{animation:sm-pin-pulse 2s ease-out infinite;}'
      + '@keyframes sm-pin-pulse{0%{opacity:0.75;transform:scale(1);}100%{opacity:0;transform:scale(2.15);}}'
      + '@media (prefers-reduced-motion:reduce){.sm-zone.is-active .sm-pin-pulse{animation:none;opacity:0;}.sm-info-card.is-updated{animation:none;}}'
      + '.sm-panel{display:grid;gap:1rem;}'
      + '.sm-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.5rem;}'
      + '.sm-tab{appearance:none;text-align:left;padding:0.65rem 0.85rem;border:1px solid var(--sm-border);background:transparent;color:var(--sm-ink);font:inherit;font-size:0.82rem;cursor:pointer;border-radius:var(--sm-frame-radius,2px);display:flex;align-items:center;gap:0.55rem;transition:background-color 180ms cubic-bezier(0.23,1,0.32,1),border-color 180ms cubic-bezier(0.23,1,0.32,1),color 180ms cubic-bezier(0.23,1,0.32,1),transform 120ms ease;}'
      + '.sm-tab:active{transform:scale(0.98);}'
      + '.sm-tab .sm-dot{flex:0 0 auto;width:20px;height:20px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;border:1px solid var(--sm-border);color:var(--sm-muted);}'
      + '.sm-tab .sm-label-short{display:none;}'
      + '.sm-tab.is-active{border-color:var(--sm-accent);background:var(--sm-card);}'
      + '.sm-tab.is-active .sm-dot{background:var(--sm-accent);border-color:var(--sm-accent);color:var(--sm-on-accent);}'
      + '.sm-info-card{border:1px solid var(--sm-border);background:var(--sm-card);padding:1.35rem 1.4rem;border-radius:var(--sm-frame-radius,2px);display:grid;gap:0.7rem;}'
      + '.sm-info-card.is-updated{animation:sm-card-flash .55s ease;}'
      + '@keyframes sm-card-flash{0%{box-shadow:0 0 0 2px var(--sm-accent);}100%{box-shadow:0 0 0 0 transparent;}}'
      + '.sm-info-tag{font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--sm-accent);font-weight:600;}'
      + '.sm-info-title{margin:0;font-family:var(--sm-serif,Georgia,serif);font-size:1.6rem;line-height:1.12;color:var(--sm-ink);font-weight:400;text-wrap:balance;}'
      + '.sm-info-meta{display:grid;gap:0.35rem;font-size:0.85rem;color:var(--sm-muted);border-top:1px solid var(--sm-border);border-bottom:1px solid var(--sm-border);padding:0.75rem 0;font-variant-numeric:tabular-nums;}'
      + '.sm-info-meta strong{color:var(--sm-ink);font-weight:600;}'
      + '.sm-info-desc{margin:0;font-size:0.92rem;line-height:1.65;color:var(--sm-ink);opacity:0.9;text-wrap:pretty;}'
      + '.sm-actions{display:flex;flex-wrap:wrap;gap:0.65rem;padding-top:0.25rem;}'
      + '.sm-btn{display:inline-flex;align-items:center;gap:0.45rem;padding:0.62rem 1.15rem;font:inherit;font-size:0.82rem;text-decoration:none;border-radius:var(--sm-radius,999px);border:1px solid var(--sm-accent);background:var(--sm-accent);color:var(--sm-on-accent);cursor:pointer;transition:opacity 180ms cubic-bezier(0.23,1,0.32,1),border-color 180ms cubic-bezier(0.23,1,0.32,1),color 180ms cubic-bezier(0.23,1,0.32,1),transform 120ms ease;}'
      + '.sm-btn:active{transform:scale(0.98);}'
      + '.sm-btn:hover{opacity:0.88;}'
      + '.sm-btn-ghost{background:transparent;color:var(--sm-ink);border-color:var(--sm-border);}'
      + '.sm-btn-ghost:hover{border-color:var(--sm-accent);color:var(--sm-accent);opacity:1;}'
      + '.sm-legend{display:flex;align-items:center;gap:0.5rem;font-size:0.78rem;color:var(--sm-muted);}'
      + '.sm-legend-line{width:24px;height:0;border-top:2.5px dashed var(--sm-accent);display:inline-block;}'
      + '@media (max-width:860px){'
      + '  .sm-grid{grid-template-columns:1fr;gap:0.75rem;}'
      + '  .sm-panel{gap:0.65rem;}'
      + '  .sm-tabs{grid-template-columns:repeat(4,minmax(0,1fr));gap:0.35rem;}'
      + '  .sm-tab{flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:0.22rem;padding:0.48rem 0.25rem;font-size:0.71rem;line-height:1.15;}'
      + '  .sm-tab .sm-dot{width:19px;height:19px;font-size:0.68rem;}'
      + '  .sm-tab .sm-label-full{display:none;}'
      + '  .sm-tab .sm-label-short{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}'
      + '  .sm-info-card{padding:1rem 1.05rem;gap:0.5rem;}'
      + '  .sm-info-title{font-size:1.42rem;}'
      + '  .sm-info-meta{padding:0.55rem 0;font-size:0.82rem;gap:0.25rem;}'
      + '  .sm-info-desc{font-size:0.88rem;line-height:1.55;}'
      + '  .sm-tap-hint{top:0.55rem;right:0.55rem;font-size:0.7rem;padding:0.36rem 0.68rem;}'
      + '}';
    document.head.appendChild(style);
  }

  window.renderSparrendaalMap = function (containerEl, theme) {
    if (!containerEl) return;
    injectStyles();
    var t = Object.assign({
      mapImage: './assets/map-atelier.png',
      path: '#F9F6F4',
      labelBg: '#F9F6F4',
      labelInk: '#1A1718',
      svgTitleColor: '#F9F6F4',
      landhuisFill: '#723B43',
      landhuisText: '#F9F6F4',
      accent: '#723B43',
      ink: '#1A1718',
      muted: '#5D524E',
      cardBg: '#F9F6F4',
      border: 'rgba(114,59,67,0.22)',
      radius: '999px',
      frameRadius: '0px',
      serif: 'Georgia, serif'
    }, theme || {});

    containerEl.style.setProperty('--sm-accent', t.accent);
    containerEl.style.setProperty('--sm-on-accent', t.landhuisText);
    containerEl.style.setProperty('--sm-ink', t.ink);
    containerEl.style.setProperty('--sm-muted', t.muted);
    containerEl.style.setProperty('--sm-card', t.cardBg);
    containerEl.style.setProperty('--sm-border', t.border);
    containerEl.style.setProperty('--sm-radius', t.radius);
    containerEl.style.setProperty('--sm-frame-radius', t.frameRadius);
    containerEl.style.setProperty('--sm-serif', t.serif);

    var badges = { ceremonie: '1', borrel: '2', landhuis: '3', parking: 'P' };
    var tabsHtml = '';
    for (var i = 0; i < ZONES.length; i++) {
      var z = ZONES[i];
      tabsHtml += '<button type="button" class="sm-tab" data-tab="' + z.id + '">'
        + '<span class="sm-dot">' + badges[z.id] + '</span>'
        + '<span class="sm-label-full">' + z.label + '</span>'
        + '<span class="sm-label-short">' + z.shortLabel + '</span></button>';
    }

    containerEl.innerHTML = ''
      + '<div class="sm-widget">'
      + '  <div class="sm-toolbar">'
      + '    <div class="sm-toggle" role="tablist" aria-label="Kaartweergave">'
      + '      <button type="button" class="is-active" data-mode="custom">Aangepaste kaart</button>'
      + '      <button type="button" data-mode="original">Originele kaart Sparrendaal</button>'
      + '    </div>'
      + '    <span class="sm-legend"><span class="sm-legend-line"></span>Looproute vanaf parkeerplaats (ca. 3 min)</span>'
      + '  </div>'
      + '  <div class="sm-grid">'
      + '    <div class="sm-canvas">'
      + '      <div class="sm-map-stage">'
      + '        <img class="sm-base-img" src="' + t.mapImage + '" alt="Plattegrond Buitenplaats Sparrendaal in bruiloftspalet"/>'
      +          buildOverlaySvg(t)
      + '        <div class="sm-tap-hint" aria-hidden="true">'
      + '          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11V6a2 2 0 1 1 4 0v5"/><path d="M8 15l1.5 5a3 3 0 0 0 2.9 2.2h4.2a3 3 0 0 0 3-3V12a2 2 0 0 0-2-2h-1.6"/><circle cx="14" cy="4" r="1"/></svg>'
      + '          <span>Tik op een plek op de kaart</span>'
      + '        </div>'
      + '      </div>'
      + '      <div class="sm-orig-wrap">'
      + '        <img class="sm-orig-img" src="./assets/sparrendaal-original-map.jpg" alt="Originele plattegrond van Buitenplaats Sparrendaal"/>'
      + '        <div class="sm-orig-caption">Originele plattegrond verstrekt door Buitenplaats Sparrendaal. Schakel terug naar ‘Aangepaste kaart’ om zones aan te klikken.</div>'
      + '      </div>'
      + '    </div>'
      + '    <div class="sm-panel">'
      + '      <div class="sm-tabs">' + tabsHtml + '</div>'
      + '      <div class="sm-info-card" aria-live="polite">'
      + '        <span class="sm-info-tag" data-info="tag"></span>'
      + '        <h3 class="sm-info-title" data-info="title"></h3>'
      + '        <div class="sm-info-meta">'
      + '          <div><strong>Wanneer:</strong> <span data-info="timing"></span></div>'
      + '          <div><strong>Looproute:</strong> <span data-info="walk"></span></div>'
      + '        </div>'
      + '        <p class="sm-info-desc" data-info="desc"></p>'
      + '        <div class="sm-actions">'
      + '          <a class="sm-btn" href="https://maps.google.com/?q=Buitenplaats+Sparrendaal+Bosstraat+Driebergen-Rijsenburg" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>'
      + '          <a class="sm-btn sm-btn-ghost" data-info="secondary" href="#schedule">Naar dagplanning</a>'
      + '        </div>'
      + '      </div>'
      + '      <div class="sm-info-card" style="padding:1rem 1.25rem;">'
      + '        <span class="sm-info-tag">Praktische parkeertip</span>'
      + '        <p class="sm-info-desc" style="font-size:0.86rem;">Voer in je navigatie <strong>Bosstraat, Driebergen-Rijsenburg</strong> in voor de directe toegang tot het parkeerterrein. De hoofdentree voor taxi’s en mindervaliden ligt aan <strong>Hoofdstraat 89</strong>.</p>'
      + '      </div>'
      + '    </div>'
      + '  </div>'
      + '</div>';

    var root = containerEl.querySelector('.sm-widget');
    var infoCard = root.querySelector('.sm-info-card');
    var infoTag = root.querySelector('[data-info="tag"]');
    var infoTitle = root.querySelector('[data-info="title"]');
    var infoTiming = root.querySelector('[data-info="timing"]');
    var infoWalk = root.querySelector('[data-info="walk"]');
    var infoDesc = root.querySelector('[data-info="desc"]');
    var secondaryBtn = root.querySelector('[data-info="secondary"]');

    function selectZone(id, userTriggered, fromMap) {
      var found = ZONES[0];
      for (var i = 0; i < ZONES.length; i++) {
        if (ZONES[i].id === id) found = ZONES[i];
      }
      var svgZones = root.querySelectorAll('.sm-zone');
      for (var j = 0; j < svgZones.length; j++) {
        svgZones[j].classList.toggle('is-active', svgZones[j].getAttribute('data-zone') === found.id);
      }
      var tabs = root.querySelectorAll('.sm-tab');
      for (var k = 0; k < tabs.length; k++) {
        tabs[k].classList.toggle('is-active', tabs[k].getAttribute('data-tab') === found.id);
      }
      infoTag.textContent = found.tag;
      infoTitle.textContent = found.label;
      infoTiming.textContent = found.timing;
      infoWalk.textContent = found.walk;
      infoDesc.textContent = found.description;

      if (found.ctaHref) {
        secondaryBtn.textContent = found.id === 'parking' ? 'Bekijk route Landhuis' : found.cta;
        secondaryBtn.setAttribute('href', found.ctaHref);
        secondaryBtn.setAttribute('target', '_blank');
        secondaryBtn.setAttribute('rel', 'noopener noreferrer');
        secondaryBtn.onclick = null;
      } else {
        secondaryBtn.textContent = found.cta;
        secondaryBtn.setAttribute('href', '#' + found.scrollTarget);
        secondaryBtn.removeAttribute('target');
        secondaryBtn.removeAttribute('rel');
        secondaryBtn.onclick = function (e) {
          if (typeof t.onNavigate === 'function') {
            e.preventDefault();
            t.onNavigate(found.scrollTarget);
          }
        };
      }

      if (userTriggered) {
        root.classList.add('has-interacted');
        infoCard.classList.remove('is-updated');
        void infoCard.offsetWidth;
        infoCard.classList.add('is-updated');
        if (fromMap && window.innerWidth <= 860) {
          var rect = infoCard.getBoundingClientRect();
          if (rect.bottom > window.innerHeight || rect.top < 0) {
            infoCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }
    }

    var svgZones = root.querySelectorAll('.sm-zone');
    for (var s = 0; s < svgZones.length; s++) {
      (function (el) {
        el.addEventListener('click', function () {
          selectZone(el.getAttribute('data-zone'), true, true);
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectZone(el.getAttribute('data-zone'), true, true);
          }
        });
      })(svgZones[s]);
    }

    var tabButtons = root.querySelectorAll('.sm-tab');
    for (var b = 0; b < tabButtons.length; b++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          selectZone(btn.getAttribute('data-tab'), true, false);
        });
      })(tabButtons[b]);
    }

    var modeButtons = root.querySelectorAll('.sm-toggle button');
    for (var m = 0; m < modeButtons.length; m++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var mode = btn.getAttribute('data-mode');
          root.classList.toggle('show-original', mode === 'original');
          for (var n = 0; n < modeButtons.length; n++) {
            modeButtons[n].classList.toggle('is-active', modeButtons[n] === btn);
          }
        });
      })(modeButtons[m]);
    }

    selectZone('parking');
  };
})();
