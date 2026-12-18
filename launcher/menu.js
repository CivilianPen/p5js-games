// Меню лаунчера: читает список игр (games/list.js) и их info.js,
// показывает обложку, описание, управление и сохранённый прогресс.
(function () {
  'use strict';

  var folders = (window.GAME_FOLDERS || []).filter(function (f) { return typeof f === 'string' && f; });
  var games = [];
  var loading = null;
  var selected = 0;
  var DEFAULT_COLOR = '#3B4252';

  var $ = function (id) { return document.getElementById(id); };

  // info.js каждой игры вызывает registerGame({...})
  window.registerGame = function (data) { if (loading) loading.info = data || {}; };

  function storeKey(folder) { return 'p5launcher:' + folder; }
  function readSave(folder) {
    try { return JSON.parse(localStorage.getItem(storeKey(folder))); } catch (e) { return null; }
  }
  function gamePath(folder, file) { return 'games/' + encodeURIComponent(folder) + '/' + file; }
  function titleOf(g) { return (g.info && g.info.title) || g.folder; }

  // Загружаем info.js игр по очереди: так понятно, какой игре принадлежит registerGame
  function loadInfo(i) {
    if (i >= folders.length) { start(); return; }
    var g = { folder: folders[i], info: null };
    loading = g;
    var s = document.createElement('script');
    s.src = gamePath(g.folder, 'info.js');
    s.onload = s.onerror = function () { loading = null; games.push(g); loadInfo(i + 1); };
    document.head.appendChild(s);
  }

  function coverNode(g, cls) {
    var info = g.info || {};
    var letter = document.createElement('span');
    letter.className = 'letter';
    letter.textContent = titleOf(g).charAt(0).toUpperCase();
    if (!info.cover) return letter;
    var img = document.createElement('img');
    img.alt = '';
    img.src = gamePath(g.folder, info.cover);
    img.onerror = function () { img.replaceWith(letter); };
    if (cls) img.className = cls;
    return img;
  }

  function renderControls(list) {
    var dl = $('controls');
    dl.textContent = '';
    (list || []).forEach(function (line) {
      // "Клавиши — действие" показываем как клавиши слева и действие справа
      var m = /^(.+?)\s+[—–-]\s+(.+)$/.exec(line);
      if (m) {
        var dt = document.createElement('dt'); dt.textContent = m[1];
        var dd = document.createElement('dd'); dd.textContent = m[2];
        dl.appendChild(dt); dl.appendChild(dd);
      } else {
        var solo = document.createElement('dd'); solo.className = 'solo'; solo.textContent = line;
        dl.appendChild(solo);
      }
    });
  }

  function progressText(g) {
    var info = g.info || {};
    if (!info.save) return '';
    var d = readSave(g.folder);
    if (!d) return 'Прогресс будет сохраняться автоматически';
    if (typeof info.save.text === 'function') {
      try { return info.save.text(d); } catch (e) { return 'Есть сохранённый прогресс'; }
    }
    return 'Есть сохранённый прогресс';
  }

  function select(i, focus) {
    if (!games.length) return;
    selected = (i + games.length) % games.length;
    var g = games[selected];
    var info = g.info || {};
    var color = info.color || DEFAULT_COLOR;

    document.documentElement.style.setProperty('--game', color);
    document.title = titleOf(g) + ' — Мои игры';

    var cover = $('cover');
    cover.textContent = '';
    cover.appendChild(coverNode(g));
    $('title').textContent = titleOf(g);
    $('desc').textContent = info.description ||
      (g.info ? '' : 'Описания нет: в папке игры не найден info.js.');
    renderControls(info.controls);
    $('progress').textContent = progressText(g);
    $('play').href = gamePath(g.folder, 'index.html');
    $('play').textContent = 'Играть';
    $('reset').hidden = !(info.save && readSave(g.folder));

    var buttons = $('shelf').children;
    for (var k = 0; k < buttons.length; k++) buttons[k].setAttribute('aria-pressed', k === selected ? 'true' : 'false');
    var b = buttons[selected], sh = $('shelf');
    if (focus) b.focus({ preventScroll: true });
    // прокручиваем только полку по горизонтали, не всю страницу
    var pad = parseInt(getComputedStyle(sh).paddingLeft, 10) || 0;
    if (b.offsetLeft - pad < sh.scrollLeft || b.offsetLeft + b.offsetWidth + pad > sh.scrollLeft + sh.clientWidth) {
      sh.scrollLeft = b.offsetLeft - pad;
    }
    try { localStorage.setItem('p5launcher:last', g.folder); } catch (e) {}
  }

  function play() { location.href = $('play').href; }

  function start() {
    $('tip').innerHTML = 'В игре нажмите <kbd>F10</kbd>, чтобы вернуться сюда';

    if (!games.length) { $('empty').hidden = false; return; }
    $('app').hidden = false;

    var shelf = $('shelf');
    games.forEach(function (g, i) {
      var b = document.createElement('button');
      b.type = 'button';
      var thumb = document.createElement('span');
      thumb.className = 'thumb';
      thumb.appendChild(coverNode(g));
      var name = document.createElement('span');
      name.textContent = titleOf(g);
      b.appendChild(thumb);
      b.appendChild(name);
      b.addEventListener('click', function () { select(i); });
      b.addEventListener('dblclick', play);
      shelf.appendChild(b);
    });

    $('reset').addEventListener('click', function () {
      var g = games[selected];
      if (!confirm('Сбросить прогресс игры «' + titleOf(g) + '»? Отменить это будет нельзя.')) return;
      try { localStorage.removeItem(storeKey(g.folder)); } catch (e) {}
      select(selected);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); select(selected + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select(selected - 1, true); }
      else if (e.key === 'Enter' && (document.activeElement === document.body ||
               document.activeElement.parentNode === shelf)) { e.preventDefault(); play(); }
    });

    var last = null;
    try { last = localStorage.getItem('p5launcher:last'); } catch (e) {}
    var idx = games.map(function (g) { return g.folder; }).indexOf(last);
    select(idx >= 0 ? idx : 0);
  }

  // Возврат кнопкой «Назад» может показать страницу из кэша — обновим прогресс
  window.addEventListener('pageshow', function (e) { if (e.persisted && games.length) select(selected); });

  loadInfo(0);
})();
