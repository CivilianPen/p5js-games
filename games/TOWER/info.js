// Карточка игры в меню лаунчера и настройки kit.js для этой игры
registerGame({
  title: 'TOWER',
  description: 'Защити замок от волн врагов: строй башни вдоль дороги, улучшай их и проходи 13 уровней на три звезды. Лучник, мортира, огненная и ледяная башни.',
  controls: [
    'Мышь — всё управление',
    'Клик по свободной клетке — построить башню',
    'Клик по башне — улучшить или продать'
  ],
  cover: 'cover.jpg',
  color: '#2F6B2A',   // цвет экрана меню, когда выбрана эта игра

  // Сохраняются открытые уровни и звёзды
  save: {
    store: function () {
      return { level: recordlvl, stars: flags.slice(0, 13).map(function (f) { return f[2]; }) };
    },
    load: function (d) {
      recordlvl = d.level;
      (d.stars || []).forEach(function (s, i) { if (flags[i]) flags[i][2] = s; });
    },
    text: function (d) {
      var done = Math.min(d.level - 1, 13);
      var stars = (d.stars || []).reduce(function (a, b) { return a + b; }, 0);
      return 'Пройдено уровней: ' + done + ' из 13, звёзд: ' + stars + ' из 39';
    }
  }
});
