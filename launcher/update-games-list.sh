#!/bin/sh
# update-games-list (macOS и Linux): обновляет список игр в меню и готовит новые игры
# к запуску с диска. Запускается из корня лаунчера через update-games-list.command / .sh
#
# Для каждой папки в games (кроме начинающихся с "_"):
#  1. если index.html грузит p5.js из интернета — подключает локальную копию из libraries,
#     kit.js и info.js (старый index.html сохраняется как index.original.html);
#  2. встраивает в offline-files.js шрифты, звуки и файлы данных игры
#     (с диска браузер их иначе не прочитает);
#  3. создаёт info.js, если его нет;
# и записывает games/list.js. Порядок уже известных игр сохраняется, новые добавляются в конец.

cd "$(dirname "$0")/.." || exit 1
ROOT=$(pwd)
GAMES="$ROOT/games"
LIBS="$ROOT/libraries"
LIST="$GAMES/list.js"
WARN=""
warn() { WARN="$WARN
  - $1"; }

# Самая новая p5.js 1.x из libraries — на случай, если нужной версии нет
LATEST1=$(ls -d "$LIBS"/p5-1.* 2>/dev/null | sed 's#.*/p5-##' | sort -t. -k1,1n -k2,2n -k3,3n | tail -1)

mime() {
  case $(printf '%s' "$1" | tr 'A-Z' 'a-z') in
    *.ttf) echo font/ttf ;; *.otf) echo font/otf ;; *.woff) echo font/woff ;; *.woff2) echo font/woff2 ;;
    *.mp3) echo audio/mpeg ;; *.ogg) echo audio/ogg ;; *.wav) echo audio/wav ;; *.m4a) echo audio/mp4 ;;
    *.aac) echo audio/aac ;; *.flac) echo audio/flac ;;
    *.json) echo application/json ;; *.txt) echo text/plain ;; *.csv) echo text/csv ;; *.tsv) echo text/tab-separated-values ;;
    *.xml) echo application/xml ;; *.obj|*.mtl|*.stl) echo text/plain ;; *.frag|*.vert|*.glsl) echo text/plain ;;
    *) echo "" ;;
  esac
}
jsstr() { printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'; }

FOUND=""
NEWLINE='
'
for d in "$GAMES"/*/; do
  [ -d "$d" ] || continue
  name=$(basename "$d")
  case $name in _*) continue ;; esac
  dir="$GAMES/$name"
  index="$dir/index.html"
  if [ ! -f "$index" ]; then warn "$name: нет index.html, папка пропущена"; continue; fi

  # 2. Файлы, которые браузер не прочитает с диска -> offline-files.js
  tmp="$dir/.offline-files.tmp"
  count=0
  find "$dir" -type f | sort > "$dir/.filelist.tmp"
  {
    echo "// Файлы игры, встроенные текстом (создано update-games-list):"
    echo "// с диска браузер не может их прочитать. Не редактируйте вручную."
    echo "window.OFFLINE_FILES = {"
    while IFS= read -r f; do
      m=$(mime "$f")
      [ -n "$m" ] || continue
      rel=${f#"$dir"/}
      [ $count -gt 0 ] && echo ","
      printf '  "%s": "data:%s;base64,' "$(jsstr "$rel")" "$m"
      base64 < "$f" | tr -d '\n\r'
      printf '"'
      count=$((count + 1))
    done < "$dir/.filelist.tmp"
    echo ""
    echo "};"
  } > "$tmp"
  rm -f "$dir/.filelist.tmp"
  if [ $count -gt 0 ]; then mv "$tmp" "$dir/offline-files.js"; else rm -f "$tmp"; fi
  has_offline=0; [ -f "$dir/offline-files.js" ] && has_offline=1

  # 1. index.html из редактора p5.js -> локальные библиотеки и лаунчер
  if ! grep -q 'launcher/kit\.js' "$index"; then
    ver=$(grep -oE '<script[^>]*src="https?://[^"]*p5(@|\.js/)[0-9]+\.[0-9]+\.[0-9]+' "$index" | grep -oE '[0-9]+\.[0-9]+\.[0-9]+' | head -1)
    if [ -z "$ver" ]; then
      warn "$name: в index.html не найдено подключение p5.js. Подготовьте его по образцу games/_template/index.html"
    else
      case $ver in
        1.*)
          lib="p5-$ver"
          if [ ! -d "$LIBS/$lib" ]; then
            warn "$name: p5.js $ver нет в libraries, подключена p5.js $LATEST1"
            lib="p5-$LATEST1"
          fi
          [ -f "$dir/index.original.html" ] || cp "$index" "$dir/index.original.html"
          awk -v lib="$lib" -v off="$has_offline" '
            BEGIN { done = 0 }
            /<script[^>]*src="https?:\/\/[^"]*\/(p5|p5\.min|p5\.sound|p5\.sound\.min)\.js"/ { next }
            { print }
            !done && tolower($0) ~ /<head[ >]/ {
              print "  <!-- добавлено update-games-list: p5.js с диска и лаунчер -->"
              print "  <script src=\"../../libraries/" lib "/p5.min.js\"></script>"
              print "  <script src=\"../../libraries/" lib "/p5.sound.min.js\"></script>"
              if (off == 1) print "  <script src=\"offline-files.js\"></script>"
              print "  <script src=\"../../launcher/kit.js\"></script>"
              print "  <script src=\"info.js\"></script>"
              done = 1
            }
          ' "$dir/index.original.html" > "$index.tmp" && mv "$index.tmp" "$index"
          if ! grep -q 'launcher/kit\.js' "$index"; then
            warn "$name: в index.html нет тега <head>, подготовьте его по образцу games/_template/index.html"
            cp "$dir/index.original.html" "$index"
          else
            echo "Подготовлена к запуску с диска: $name (p5.js ${lib#p5-})"
          fi
          ;;
        *)
          warn "$name: игра на p5.js $ver. С диска запускаются игры на p5.js 1.x, эта откроется только через интернет-хостинг"
          ;;
      esac
    fi
  elif [ $has_offline -eq 1 ] && ! grep -q 'offline-files\.js' "$index"; then
    # уже подготовленная игра, в которой появились шрифты или звуки
    awk '/launcher\/kit\.js/ && !done { print "  <script src=\"offline-files.js\"></script>"; done = 1 } { print }' "$index" > "$index.tmp" && mv "$index.tmp" "$index"
  fi
  if grep -qE '<script[^>]*src="https?://' "$index"; then
    warn "$name: index.html загружает скрипты из интернета, без интернета игра может не запуститься"
  fi

  # 3. info.js
  if [ ! -f "$dir/info.js" ]; then
    title=$(printf '%s' "$name" | sed "s/'/\\\\'/g")
    cat > "$dir/info.js" <<EOF
// Карточка игры в меню. Создано update-games-list: заполните по образцу games/_template/info.js
registerGame({
  title: '$title',
  description: '',
  controls: [],
  cover: 'cover.jpg',   // положите сюда скриншот игры с таким именем
  color: '#3B4252'
});
EOF
    echo "Создан info.js: $name (заполните описание и управление)"
  fi
  FOUND="$FOUND$name$NEWLINE"
done

# games/list.js: известные игры в прежнем порядке, новые — в конце
ORDER=""
if [ -f "$LIST" ]; then
  ORDER=$(grep -oE '"[^"]+"' "$LIST" | sed 's/^"//; s/"$//')
fi
{
  echo "// Список игр для меню (названия папок внутри games)."
  echo "// Обновляется скриптом update-games-list или вручную: добавьте строку с именем папки."
  echo "window.GAME_FOLDERS = ["
  printf '%s\n' "$ORDER" | while IFS= read -r n; do
    [ -n "$n" ] && printf '%s' "$FOUND" | grep -qxF "$n" && printf '  "%s",\n' "$(jsstr "$n")"
  done
  printf '%s' "$FOUND" | while IFS= read -r n; do
    [ -n "$n" ] || continue
    printf '%s\n' "$ORDER" | grep -qxF "$n" || printf '  "%s",\n' "$(jsstr "$n")"
  done
  echo "];"
} > "$LIST.tmp" && mv "$LIST.tmp" "$LIST"

TOTAL=$(printf '%s' "$FOUND" | grep -c .)
echo ""
echo "Готово: игр в меню — $TOTAL."
if [ -n "$WARN" ]; then
  echo "Обратите внимание:$WARN"
fi
