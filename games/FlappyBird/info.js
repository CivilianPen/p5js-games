// Карточка игры в меню лаунчера и настройки kit.js для этой игры
registerGame({
  title: 'Flappy Bird',
  description: 'Пролетай между трубами. Каждые 5 очков игра ускоряется, а проход сужается. День сменяется ночью.',
  controls: [
    'Пробел, ↑ или кнопка мыши — лететь вверх',
    'Esc — пауза, после проигрыша — заново'
  ],
  cover: 'cover.jpg',
  color: '#1B7A92',   // цвет экрана меню, когда выбрана эта игра


  save: {
    store: function () { return { best: BestScore }; },
    load: function (d) { BestScore = d.best; },
    text: function (d) { return 'Рекорд: ' + d.best; }
  }
});
