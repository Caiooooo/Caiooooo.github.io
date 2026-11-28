/* ============================================================
 * 开场动画外壳
 * 动画本体：splash/index.html（开源项目 Roxy-Antigravity-Boot-Animation，GPLv3）
 * 详见 splash/NOTICE.md
 *
 * 配置（引入脚本前覆盖 window.BW_OPENING_CONFIG）：
 *   { mode: 'always' }       // 'once'（默认，仅首次） | 'always'
 * ============================================================ */
(function () {
  'use strict';

  var CONFIG = Object.assign({
    mode: 'once',
    storageKey: 'bw-opening-seen-v2',
    src: 'splash/index.html',
    skipButton: true,
    duration: 13500,          // 与源项目 INTRO_DURATION 对齐（秒 13.5）
    settle: true,             // 结束后保留为页面背景
    alwaysAmbient: true,      // 已看过动画时，仍保留静态 Roxy 背景
    ambientImage: 'img/opening/roxy-ambient.webp',
    ambientOpacity: 0.42,     // 背景中保留的 Roxy 可见度
    reducedMotion: 'respect'
  }, window.BW_OPENING_CONFIG || {});

  var prefersReduced = CONFIG.reducedMotion === 'respect' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = { root: null, frame: null, running: false, timer: 0, inerted: [], loaded: false, ambientRoot: null };

  function hasSeen() {
    try { return window.localStorage.getItem(CONFIG.storageKey) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { window.localStorage.setItem(CONFIG.storageKey, '1'); } catch (e) {}
  }
  function clearSeen() {
    try { window.localStorage.removeItem(CONFIG.storageKey); } catch (e) {}
  }

  function lockPage() {
    document.documentElement.classList.add('opening-lock');
    Array.prototype.slice.call(document.body.children).forEach(function (el) {
      if (el === state.root) return;
      if (!el.hasAttribute('inert')) {
        el.setAttribute('inert', '');
        state.inerted.push(el);
      }
    });
  }

  function unlockPage() {
    document.documentElement.classList.remove('opening-lock', 'opening-pending');
    state.inerted.forEach(function (el) { el.removeAttribute('inert'); });
    state.inerted = [];
  }

  function remove() {
    if (state.root) {
      state.root.remove();
      state.root = null;
    }
    state.frame = null;
    removeStaticAmbient();
    state.running = false;
    unlockPage();
    markSeen();
  }

  /* 已看过动画时：只铺一层静态 Roxy 背景 */
  function showStaticAmbient() {
    if (!CONFIG.alwaysAmbient || state.ambientRoot) return;
    var root = document.createElement('div');
    root.className = 'opening is-ambient is-static';
    root.setAttribute('aria-hidden', 'true');
    root.style.opacity = String(CONFIG.ambientOpacity);
    var img = document.createElement('img');
    img.className = 'opening-ambient-img';
    img.alt = '';
    img.decoding = 'async';
    img.src = CONFIG.ambientImage;
    root.appendChild(img);
    document.body.appendChild(root);
    state.ambientRoot = root;
    document.documentElement.classList.add('has-opening-ambient');
    document.documentElement.classList.remove('opening-pending');
  }

  function removeStaticAmbient() {
    if (!state.ambientRoot) return;
    state.ambientRoot.remove();
    state.ambientRoot = null;
    document.documentElement.classList.remove('has-opening-ambient');
  }

  /* 正常播放结束：把 iframe 换成静态的 Roxy 背景，保留在页面后方 */
  function finishAmbient(fast) {
    if (!state.root || !state.running) return;
    state.running = false;
    window.clearTimeout(state.timer);
    document.removeEventListener('keydown', onKeydown);

    if (!CONFIG.settle) {
      state.root.classList.add('is-leaving');
      window.setTimeout(remove, 950);
      return;
    }

    var frame = state.frame;
    var img = document.createElement('img');
    img.className = 'opening-ambient-img';
    img.alt = '';
    img.decoding = 'async';
    img.src = CONFIG.ambientImage;
    state.root.appendChild(img);

    if (frame) {
      frame.style.transition = 'opacity ' + (fast ? '0.4s' : '1.8s') + ' ease';
      frame.style.opacity = '0';
      frame.setAttribute('aria-hidden', 'true');
      frame.setAttribute('tabindex', '-1');
      window.setTimeout(function () {
        if (frame.parentNode) frame.parentNode.removeChild(frame);
      }, fast ? 420 : 2000);
    }

    if (fast) state.root.style.transitionDuration = '0.6s';
    state.root.style.opacity = String(CONFIG.ambientOpacity);
    state.root.classList.add('is-ambient');
    document.documentElement.classList.add('has-opening-ambient');
    unlockPage();
    markSeen();
  }

  /* 跳过：快速淡出动画，但保留 Roxy 背景 */
  function skip() {
    if (!state.root) return;
    finishAmbient(true);
  }

  function onKeydown(event) {
    if (event.key === 'Escape') skip();
  }

  function start(force) {
    if (state.root) return false;

    /* URL 参数：?opening=1 强制播放（忽略已播放记录与减少动效），?opening=0 关闭 */
    var query = '';
    try { query = new URLSearchParams(window.location.search).get('opening') || ''; } catch (e) {}
    if (query === '0') {
      document.documentElement.classList.remove('opening-pending');
      return false;
    }
    var forced = query === '1' || force;

    if (!forced && CONFIG.mode === 'once' && hasSeen()) {
      document.documentElement.classList.remove('opening-pending');
      showStaticAmbient();
      try {
        console.info('[opening] 已播放过，使用 ?opening=1 或 BWOpening.reset() 可重新播放');
      } catch (e) {}
      return false;
    }
    if (prefersReduced && !forced) {
      document.documentElement.classList.remove('opening-pending');
      showStaticAmbient();
      return false;
    }

    var root = document.createElement('div');
    root.className = 'opening';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', '开场动画');
    root.innerHTML =
      '<iframe class="opening-frame" src="' + CONFIG.src + '" title="洛琪希 · 水魔术咏唱启幕" ' +
      'allow="autoplay" scrolling="no" frameborder="0"></iframe>' +
      (CONFIG.skipButton
        ? '<button class="opening-skip" type="button" aria-label="跳过开场动画">跳过</button>'
        : '');

    removeStaticAmbient();
    state.root = root;
    state.running = true;
    document.body.appendChild(root);
    lockPage();
    document.documentElement.classList.remove('opening-pending');

    /* 预加载结尾背景图 */
    var pre = new Image();
    pre.src = CONFIG.ambientImage;

    state.frame = root.querySelector('.opening-frame');
    state.frame.addEventListener('load', function () { state.loaded = true; });

    var skipBtn = root.querySelector('.opening-skip');
    if (skipBtn) skipBtn.addEventListener('click', skip);
    document.addEventListener('keydown', onKeydown);

    /* 若 iframe 加载失败，6 秒后自动放行 */
    window.setTimeout(function () {
      if (state.root && state.running && !state.loaded) skip();
    }, 6000);

    state.timer = window.setTimeout(finishAmbient, CONFIG.duration);
    return true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { start(false); });
  } else {
    start(false);
  }

  window.BWOpening = {
    play: function () { return start(true); },
    reset: clearSeen,
    skip: skip,
    get playing() { return state.running; }
  };
})();
