/* Shared real-viewport mobile preview modal (390×844 iframe) — offline & file:// compatible */
(function () {
  'use strict';

  var PROPOSALS = [
    { key: '1-romantic-atelier.html', short: '1. Atelier', title: 'Voorstel 1 — Romantic Atelier' },
    { key: '2-landhuis-luxe.html',    short: '2. Landhuis', title: 'Voorstel 2 — Landhuis Luxe' },
    { key: '3-bordeaux-immersion.html', short: '3. Bordeaux', title: 'Voorstel 3 — Bordeaux Immersion' },
    { key: '4-sunset-keepsake.html',  short: '4. Keepsake', title: 'Voorstel 4 — Sunset Keepsake' }
  ];

  var isEmbedded = false;
  try {
    isEmbedded = (window.self !== window.top) || (window.location.search.indexOf('preview=mobile') !== -1);
  } catch (e) {
    isEmbedded = true;
  }

  function injectStyles() {
    if (document.getElementById('mp-shared-styles')) return;
    var s = document.createElement('style');
    s.id = 'mp-shared-styles';
    s.textContent = ''
      /* Inside the 390px preview iframe, hide mockup chrome so guests see the pure site */
      + 'html.is-mobile-preview-frame .hub-pill,'
      + 'html.is-mobile-preview-frame .mp-dock{display:none!important;}'
      /* Floating bottom-right dock on mockup pages */
      + '.mp-dock{position:fixed;right:1rem;bottom:1rem;z-index:65;display:inline-flex;align-items:center;gap:0.45rem;}'
      + '.mp-dock .hub-pill{position:static!important;right:auto!important;bottom:auto!important;margin:0;}'
      + '.mp-trigger-btn{display:inline-flex;align-items:center;gap:0.45rem;background:#723B43;color:#F9F4EE;border:1px solid rgba(255,255,255,0.22);border-radius:999px;padding:0.48rem 0.92rem;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:0.75rem;font-weight:500;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.24);transition:background .18s ease,transform .15s ease;line-height:1.2;white-space:nowrap;}'
      + '.mp-trigger-btn:hover{background:#5A2D34;transform:translateY(-1px);}'
      + '.mp-trigger-btn svg{width:13px;height:13px;flex:0 0 auto;}'
      + '@media (max-width:639px){.mp-trigger-btn{display:none!important;}.mp-dock{right:0.75rem;bottom:0.75rem;}}'
      /* Modal backdrop */
      + '.mp-modal{position:fixed;inset:0;z-index:9999;background:rgba(20,13,15,0.86);backdrop-filter:blur(8px);display:none;flex-direction:column;align-items:center;justify-content:flex-start;padding:0.85rem 1rem 1rem;gap:0.8rem;}'
      + '.mp-modal.is-open{display:flex;}'
      /* Top toolbar */
      + '.mp-topbar{width:100%;max-width:980px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.65rem;color:#F6EFE4;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}'
      + '.mp-title-group{display:flex;align-items:center;gap:0.6rem;min-width:0;}'
      + '.mp-title{font-size:0.9rem;font-weight:600;color:#F6EFE4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
      + '.mp-dim{font-size:0.72rem;color:#D8C4BE;padding:0.18rem 0.5rem;border:1px solid rgba(246,239,228,0.22);border-radius:999px;white-space:nowrap;}'
      + '.mp-tabs{display:inline-flex;flex-wrap:wrap;gap:0.3rem;background:rgba(255,255,255,0.08);padding:3px;border-radius:999px;}'
      + '.mp-tab{border:0;background:transparent;color:#E7D8D3;font:inherit;font-size:0.74rem;font-weight:500;padding:0.34rem 0.72rem;border-radius:999px;cursor:pointer;transition:background .18s ease,color .18s ease;white-space:nowrap;}'
      + '.mp-tab:hover{color:#fff;background:rgba(255,255,255,0.1);}'
      + '.mp-tab.is-active{background:#F6EFE4;color:#2D161A;}'
      + '.mp-actions{display:inline-flex;align-items:center;gap:0.45rem;}'
      + '.mp-action-link,.mp-close-btn{font:inherit;font-size:0.76rem;font-weight:500;padding:0.38rem 0.85rem;border-radius:999px;cursor:pointer;text-decoration:none;white-space:nowrap;transition:background-color 180ms cubic-bezier(0.23,1,0.32,1),border-color 180ms cubic-bezier(0.23,1,0.32,1),color 180ms cubic-bezier(0.23,1,0.32,1),transform 120ms ease;}'
      + '.mp-action-link:active,.mp-close-btn:active{transform:scale(0.97);}'
      + '.mp-action-link{color:#F6EFE4;border:1px solid rgba(246,239,228,0.3);background:transparent;}'
      + '.mp-action-link:hover{border-color:#F6EFE4;background:rgba(255,255,255,0.08);}'
      + '.mp-close-btn{border:1px solid #F6EFE4;background:#F6EFE4;color:#2D161A;}'
      + '.mp-close-btn:hover{background:#E7D3CA;border-color:#E7D3CA;}'
      /* Realistic phone bezel */
      + '.mp-stage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;width:100%;}'
      + '.mp-phone{width:406px;max-width:100%;height:min(860px,calc(100vh - 96px));background:#151112;border-radius:42px;padding:12px 8px 10px;border:2px solid rgba(255,255,255,0.18);box-shadow:0 32px 80px rgba(0,0,0,0.55);display:flex;flex-direction:column;gap:8px;}'
      + '.mp-notch{display:flex;align-items:center;justify-content:center;height:14px;flex:0 0 auto;}'
      + '.mp-notch span{width:92px;height:12px;background:#080607;border-radius:999px;display:block;border:1px solid rgba(255,255,255,0.08);}'
      + '.mp-screen{flex:1;min-height:0;width:390px;max-width:100%;margin:0 auto;border-radius:30px;overflow:hidden;background:#F9F6F4;position:relative;}'
      + '.mp-iframe{width:100%;height:100%;border:0;display:block;background:#F9F6F4;}'
      + '.mp-homebar{width:118px;height:4px;border-radius:999px;background:rgba(255,255,255,0.34);margin:0 auto;flex:0 0 auto;}'
      + '@media (max-width:700px){.mp-tabs{order:3;width:100%;justify-content:center;}.mp-dim{display:none;}}';
    document.head.appendChild(s);
  }

  injectStyles();

  if (isEmbedded) {
    document.documentElement.classList.add('is-mobile-preview-frame');
    window.openMobilePreview = function () {};
    return;
  }

  var modal = null;
  var iframe = null;
  var titleEl = null;
  var fullLink = null;
  var prevOverflow = '';

  function normalizeFileKey(url) {
    var clean = String(url || '').split('?')[0].split('#')[0];
    var parts = clean.split('/');
    return parts[parts.length - 1] || '';
  }

  function withPreviewParam(url) {
    var base = String(url || '').split('#')[0];
    var sep = base.indexOf('?') === -1 ? '?' : '&';
    if (base.indexOf('preview=mobile') !== -1) return base;
    return base + sep + 'preview=mobile';
  }

  function buildModal() {
    if (modal) return;
    modal = document.createElement('div');
    modal.className = 'mp-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Mobiele weergave voorbeeld');

    var tabsHtml = PROPOSALS.map(function (p) {
      return '<button type="button" class="mp-tab" data-mp-file="' + p.key + '">' + p.short + '</button>';
    }).join('');

    modal.innerHTML = ''
      + '<div class="mp-topbar">'
      + '  <div class="mp-title-group">'
      + '    <span class="mp-title" id="mpTitle">Mobiele weergave</span>'
      + '    <span class="mp-dim">390 × 844</span>'
      + '  </div>'
      + '  <div class="mp-tabs" role="tablist" aria-label="Kies voorstel">' + tabsHtml + '</div>'
      + '  <div class="mp-actions">'
      + '    <a class="mp-action-link" id="mpFullLink" href="./index.html">Volledig scherm</a>'
      + '    <button type="button" class="mp-close-btn" id="mpCloseBtn">Sluit ×</button>'
      + '  </div>'
      + '</div>'
      + '<div class="mp-stage" id="mpStage">'
      + '  <div class="mp-phone">'
      + '    <div class="mp-notch"><span></span></div>'
      + '    <div class="mp-screen"><iframe class="mp-iframe" id="mpIframe" title="Mobiele preview"></iframe></div>'
      + '    <div class="mp-homebar"></div>'
      + '  </div>'
      + '</div>';

    document.body.appendChild(modal);
    iframe = modal.querySelector('#mpIframe');
    titleEl = modal.querySelector('#mpTitle');
    fullLink = modal.querySelector('#mpFullLink');

    modal.querySelector('#mpCloseBtn').addEventListener('click', closePreview);
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.id === 'mpStage') closePreview();
    });
    modal.querySelectorAll('.mp-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-mp-file');
        var found = PROPOSALS.filter(function (p) { return p.key === key; })[0];
        if (found) openPreview('./' + found.key, found.title);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closePreview();
      }
    });
  }

  function openPreview(url, title) {
    buildModal();
    var fileKey = normalizeFileKey(url);
    var resolved = url || './1-romantic-atelier.html';
    var matched = PROPOSALS.filter(function (p) { return p.key === fileKey; })[0];
    titleEl.textContent = title || (matched ? matched.title : 'Mobiele weergave');
    fullLink.setAttribute('href', resolved.split('?')[0]);
    iframe.setAttribute('src', withPreviewParam(resolved));

    modal.querySelectorAll('.mp-tab').forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('data-mp-file') === fileKey);
    });

    if (!modal.classList.contains('is-open')) {
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      modal.classList.add('is-open');
    }
  }

  function closePreview() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = prevOverflow;
    window.setTimeout(function () {
      if (iframe && !modal.classList.contains('is-open')) {
        iframe.setAttribute('src', 'about:blank');
      }
    }, 120);
  }

  window.openMobilePreview = openPreview;
  window.closeMobilePreview = closePreview;

  /* On individual mockup pages, upgrade the existing .hub-pill into a sleek 2-pill dock */
  function mountDockIfNeeded() {
    var hubPill = document.querySelector('.hub-pill');
    if (!hubPill || hubPill.closest('.mp-dock')) return;
    var currentFile = normalizeFileKey(window.location.pathname) || '1-romantic-atelier.html';
    var matched = PROPOSALS.filter(function (p) { return p.key === currentFile; })[0];
    var label = matched ? matched.title : document.title;

    var dock = document.createElement('div');
    dock.className = 'mp-dock';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mp-trigger-btn';
    btn.setAttribute('aria-label', 'Bekijk mobiele weergave');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg><span>Mobiele weergave</span>';
    btn.addEventListener('click', function () {
      openPreview('./' + currentFile, label);
    });

    hubPill.parentNode.insertBefore(dock, hubPill);
    dock.appendChild(btn);
    dock.appendChild(hubPill);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountDockIfNeeded);
  } else {
    mountDockIfNeeded();
  }
})();
