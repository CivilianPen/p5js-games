// Карточка игры в меню лаунчера и настройки kit.js для этой игры
registerGame({
  title: 'Flappy Bird',
  description: 'Flappy Bird game',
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
