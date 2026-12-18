// Карточка игры в меню лаунчера и настройки kit.js для этой игры
registerGame({
  title: 'GD',
  description: 'Раннер в духе Geometry Dash: куб сам едет вперёд, нужно перепрыгивать шипы и блоки. Порталы превращают куб в НЛО.',
  controls: [
    'Пробел, ↑ или кнопка мыши — прыжок, в режиме НЛО — набор высоты',
    'Esc — пауза, после проигрыша — заново'
  ],
  cover: 'cover.jpg',
  color: '#B3202A',   // цвет экрана меню, когда выбрана эта игра


  save: {
    store: function () { return { best: BestScore }; },
    load: function (d) { BestScore = d.best; },
    text: function (d) { return 'Лучший результат: ' + d.best + '%'; }
  }
});
