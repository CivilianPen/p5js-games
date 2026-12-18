// kit.js — помощник лаунчера внутри каждой игры. Код самой игры он не меняет.
// Подключается в index.html игры после p5.js и p5.sound.js, до info.js и скриптов игры.
//
// Что делает:
//  1. Даёт игре запуститься с диска (file://) без интернета и сайта p5.js.
//  2. F10 — выход в меню лаунчера.
//  3. Сохраняет прогресс игры в браузере (что именно — описано в info.js игры).
//  4. Подгоняет холст под размер окна.
(function () {
  'use strict';

  var MENU_URL = '../../index.html';
  var parts = location.pathname.split('/');
  var GAME_ID = decodeURIComponent(parts[parts.length - 2] || 'game');
  var STORE_KEY = 'p5launcher:' + GAME_ID;
  var info = {};

  // info.js игры вызывает registerGame({...})
  window.registerGame = function (data) { info = data || {}; };

  // ---------------------------------------------------------------------------
  // 1. Запуск с диска (file://)
  // p5.js 1.x читает файлы через fetch() и XMLHttpRequest, а браузеры запрещают
  // и то и другое для страниц, открытых с диска: игра навсегда остаётся на
  // "Loading...". Поэтому картинки грузятся обычным <img>, а остальные файлы
  // (шрифты, звуки, json, txt...) берутся из offline-files.js игры, где они
  // встроены текстом (его создаёт update-games-list).
  // При открытии по http(s) этот блок ничего не меняет.
  // ---------------------------------------------------------------------------
  var gameDir = location.href.replace(/[^\/]*([?#].*)?$/, '');
  function offlineFile(url) {
    var files = window.OFFLINE_FILES;
    if (!files) return null;
    if (url && typeof url === 'object' && url.url) url = url.url;   // объект Request
    if (typeof url !== 'string') return null;
    var key = url.indexOf(gameDir) === 0 ? url.slice(gameDir.length) : url;
    key = key.replace(/^\.\//, '');
    try { key = decodeURIComponent(key); } catch (e) {}
    return files[key] || null;
  }

  if (location.protocol === 'file:') {
    var xhrOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var data = offlineFile(url);
      if (!data) return xhrOpen.apply(this, arguments);
      var args = Array.prototype.slice.call(arguments);
      args[1] = data;
      return xhrOpen.apply(this, args);
    };
    if (window.fetch) {
      var fetchOrig = window.fetch;
      window.fetch = function (input, init) {
        var data = offlineFile(input);
        return data ? fetchOrig.call(window, data) : fetchOrig.apply(window, arguments);
      };
    }

    p5.prototype.loadImage = function (path, successCallback, failureCallback) {
      var pImg = new p5.Image(1, 1, this);
      var self = this;
      var img = new Image();
      img.onload = function () {
        pImg.width = pImg.canvas.width = img.width;
        pImg.height = pImg.canvas.height = img.height;
        pImg.drawingContext.drawImage(img, 0, 0);
        pImg.modified = true;
        if (typeof successCallback === 'function') successCallback(pImg);
        self._decrementPreload();
      };
      img.onerror = function (e) {
        console.error('Не удалось загрузить картинку: ' + path +
          ' (проверьте, что файл лежит в папке игры и имя совпадает буква в букву)');
        if (typeof failureCallback === 'function') failureCallback(e);
        self._decrementPreload();
      };
      img.src = offlineFile(path) || path;
      return pImg;
    };

    // Если шрифта нет, p5 зависает на "Loading..."; здесь игра всё равно запустится
    var loadFont = p5.prototype.loadFont;
    p5.prototype.loadFont = function (path, onSuccess, onError) {
      var self = this;
      return loadFont.call(this, path, onSuccess || function () {}, function (err) {
        console.error('Не удалось загрузить шрифт: ' + path +
          ' (запустите update-games-list, чтобы встроить шрифты игры в offline-files.js)');
        if (typeof onError === 'function') onError(err);
        self._decrementPreload();
      });
    };

    // p5.sound ждёт загрузки своих аудиомодулей, прежде чем запустить preload,
    // а с диска браузер их не даёт. Без этого игра зависла бы на "Loading...".
    if (window.AudioWorklet && AudioWorklet.prototype.addModule) {
      var addModule = AudioWorklet.prototype.addModule;
      AudioWorklet.prototype.addModule = function () {
        return addModule.apply(this, arguments).catch(function (e) {
          console.warn('p5.sound: аудиомодуль недоступен при запуске с диска', e);
        });
      };
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Выход в меню
  // ---------------------------------------------------------------------------
  function backToMenu() {
    saveNow();
    location.href = MENU_URL;
  }
  window.addEventListener('keydown', function (e) {
    if (e.key === 'F10' || e.keyCode === 121) {
      e.preventDefault();
      e.stopPropagation();
      backToMenu();
    }
  }, true);

  // ---------------------------------------------------------------------------
  // 3. Сохранение прогресса (localStorage браузера)
  // info.save.store(prev) -> что сохранить (вызывается каждый кадр)
  // info.save.load(data)  -> вернуть сохранённое в игру (один раз, перед первым кадром)
  // ---------------------------------------------------------------------------
  var saved = null, savedJson = 'null', loaded = false;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY)); savedJson = JSON.stringify(saved); } catch (e) { saved = null; }

  function saveNow() {
    if (!loaded || !info.save || typeof info.save.store !== 'function') return;
    var data;
    try { data = info.save.store(saved); } catch (e) { return; }
    var json = JSON.stringify(data);
    if (json === savedJson) return;
    saved = data;
    savedJson = json;
    try { localStorage.setItem(STORE_KEY, json); } catch (e) { /* хранилище недоступно — играем без сохранения */ }
  }
  window.addEventListener('pagehide', saveNow);

  p5.prototype.registerMethod('pre', function () {
    if (loaded) return;
    loaded = true;
    if (saved && info.save && typeof info.save.load === 'function') {
      try { info.save.load(saved); } catch (e) { console.warn('Не удалось восстановить сохранение', e); }
    }
  });
  p5.prototype.registerMethod('post', function () {
    saveNow();
    fitCanvas();
  });

  // ---------------------------------------------------------------------------
  // 4. Холст по размеру окна (пропорции сохраняются, поля — чёрные).
  // p5 сам пересчитывает координаты мыши под масштаб.
  // В info.js можно отключить: fit: false
  // ---------------------------------------------------------------------------
  function fitCanvas() {
    if (info.fit === false) return;
    var c = document.querySelector('canvas.p5Canvas');
    if (!c || !window.width || !window.height) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var s = Math.min(vw / window.width, vh / window.height);
    var w = Math.floor(window.width * s) + 'px', h = Math.floor(window.height * s) + 'px';
    var left = Math.floor((vw - parseInt(w, 10)) / 2) + 'px', top = Math.floor((vh - parseInt(h, 10)) / 2) + 'px';
    // p5 сбрасывает размер холста при каждом createCanvas/resizeCanvas, поэтому сверяемся с фактическим
    var st = c.style;
    if (st.width === w && st.height === h && st.left === left && st.top === top && st.position === 'fixed') return;
    st.setProperty('width', w, 'important');
    st.setProperty('height', h, 'important');
    st.setProperty('position', 'fixed', 'important');
    st.setProperty('left', left, 'important');
    st.setProperty('top', top, 'important');
  }
  window.addEventListener('resize', fitCanvas);

  // ---------------------------------------------------------------------------
  // Оформление страницы игры и подсказка про F10
  // ---------------------------------------------------------------------------
  var css = [
    'html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#000;-webkit-user-select:none;user-select:none}',
    '.pl-hint{position:fixed;z-index:1000;left:50%;top:14px;transform:translateX(-50%);padding:9px 14px;',
    '  border-radius:999px;background:rgba(0,0,0,.62);color:#fff;letter-spacing:.02em;pointer-events:none;',
    '  font:600 15px/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;transition:opacity .6s}',
    '.pl-hint kbd{font:inherit;padding:2px 7px;margin-right:6px;border-radius:5px;background:#fff;color:#111}'
  ].join('\n');

  function buildUI() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var hint = document.createElement('div');
    hint.className = 'pl-hint';
    hint.innerHTML = '<kbd>F10</kbd>выход в меню';
    document.body.appendChild(hint);
    setTimeout(function () { hint.style.opacity = '0'; }, 3500);
    setTimeout(function () { hint.remove(); }, 4300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI);
  else buildUI();
})();
