// Карточка игры в меню лаунчера и настройки kit.js для этой игры
registerGame({
  title: 'GD',
  description: 'like GeometryDash game',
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
