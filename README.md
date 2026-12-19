# p5js-games

My games made with [p5.js](https://p5js.org), bundled with all assets and libraries and a small launcher menu. No p5.js web editor and no internet connection needed: download the repository and open `index.html`.

If GitHub Pages is enabled for this repository (**Settings → Pages → Deploy from a branch**, root folder), the games can also be played in the browser at `https://<owner>.github.io/p5js-games/`.

## Games

| | |
|---|---|
| <img src="games/TOWER/cover.jpg" width="360" alt="TOWER"> | **TOWER**<br>Tower defense: build towers along the road, upgrade them and protect the castle across 13 levels, up to three stars each. Archer, mortar, fire and ice towers.<br><br>Mouse only: click a free tile to build, click a tower to upgrade or sell it. |
| <img src="games/FlappyBird/cover.jpg" width="360" alt="Flappy Bird"> | **Flappy Bird**<br>Fly between the pipes. Every 5 points the game speeds up and the gap gets narrower; day turns into night.<br><br>Space, ↑ or mouse button: fly up. Esc: pause, restart after game over. |
| <img src="games/GD/cover.jpg" width="360" alt="GD"> | **GD**<br>A Geometry Dash–style runner: the cube moves on its own, jump over spikes and blocks. Portals turn the cube into a UFO.<br><br>Space, ↑ or mouse button: jump (as a UFO: rise). Esc: pause, restart after game over. |
| <img src="games/OS_simulator/cover.jpg" width="360" alt="OS simulator"> | **OS simulator**<br>Fight off endless waves of "Windows developers": shoot, collect coins and upgrade your damage.<br><br>WASD: move. Click: shoot. Esc: start, pause, restart after game over. C: switch to mouse control (hold Space and move the mouse). |
| <img src="games/SwordHit/cover.jpg" width="360" alt="SwordHit"> | **SwordHit**<br> |


## Running the games

The launcher is made for computers with a keyboard and mouse (Windows, macOS, Linux); phones and tablets are not supported.

1. Download the repository (**Code → Download ZIP**) and unzip it, or clone it.
2. Open `index.html` in a browser.

Choose a game with the mouse or ← →, start it with **Play** (Играть) or Enter. In a game, press **F10** to return to the menu (Fn + F10 on some Macs), or use the browser's Back button.

Progress is saved automatically in the browser: unlocked levels and stars in TOWER, best scores in Flappy Bird and GD, the best wave in OS simulator. It is shown on the game's card in the menu, where it can also be reset. Saves stay in the browser you play in; clearing browser data removes them.

## Adding a game

1. In the p5.js web editor: **File → Download**, then unzip.
2. Put the game folder (with its `index.html`, scripts and assets) into `games/`. The folder name becomes the game's name in the menu until you change it in `info.js`.
3. Run the `update-games-list` script from the repository root:
   - Windows: `update-games-list.bat`
   - macOS: `update-games-list.command` (if macOS blocks it: right-click → Open)
   - Linux: `update-games-list.sh`
4. Fill in the game's `info.js`: description, controls, menu color and saved progress. [`games/_template/info.js`](games/_template/info.js) lists every option with comments. Add a 16:9 screenshot as `cover.jpg` in the game folder.

The script does the rest:

- replaces the online p5.js links in `index.html` with the local copies from `libraries/` (the original is kept as `index.original.html`);
- embeds the game's fonts, sounds and data files (`ttf`, `otf`, `mp3`, `ogg`, `wav`, `json`, `txt`, `csv` and others) into `offline-files.js`, because a page opened from disk can't read them otherwise;
- creates `info.js` if there is none and adds the game to `games/list.js`.

Run it again after changing a game's fonts, sounds or data files. The order of games in the menu is the order of lines in `games/list.js`.

Limitations: only games made with p5.js 1.x run from disk (the script warns about p5.js 2.x games, which work only from a website). Games that load other libraries from the internet may not start offline; the script warns about those too.

## How it works

Opened from disk, a p5.js sketch normally gets stuck on "Loading...": p5.js reads images, fonts and sounds with `fetch()` and `XMLHttpRequest`, and browsers block both for `file://` pages. `launcher/kit.js` is added to every game's `index.html` and works around this without changing the game code: images are loaded through a regular `<img>`, and other files come from `offline-files.js`, where they are embedded as data URLs. When the launcher is served from a website, these workarounds stay off. The same script handles F10, saving progress and fitting the canvas to the window.

```
index.html               launcher menu
games/
  list.js                games shown in the menu, in order
  <game>/                one folder per game
    index.html           the game page, using local p5.js and kit.js
    info.js              menu card and settings for the game
    cover.jpg            cover image
    offline-files.js     embedded fonts, sounds and data (when the game has any)
  _template/             example game with a fully commented info.js
libraries/               p5.js 1.6.0, 1.7.0, 1.8.0, 1.9.0, 1.11.13 with p5.sound
launcher/                kit.js, menu, fonts, update-games-list scripts
```

## License

The code is released under the [MIT License](LICENSE).

Third-party parts keep their own licenses: p5.js and p5.sound in `libraries/` (LGPL-2.1, from the p5.js project) and the Unbounded and Golos Text fonts (SIL Open Font License, see `launcher/fonts-LICENSE.txt`). Some game graphics come from other games and sources (for example, the Flappy Bird sprites and the Windows 7 wallpaper); they belong to their respective owners and are not covered by the MIT License.
