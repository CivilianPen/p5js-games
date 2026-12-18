# update-games-list (Windows): обновляет список игр в меню и готовит новые игры
# к запуску с диска. Запускается двойным кликом по update-games-list.bat в корне лаунчера.
#
# Для каждой папки в games (кроме начинающихся с "_"):
#  1. если index.html грузит p5.js из интернета — подключает локальную копию из libraries,
#     kit.js и info.js (старый index.html сохраняется как index.original.html);
#  2. встраивает в offline-files.js шрифты, звуки и файлы данных игры
#     (с диска браузер их иначе не прочитает);
#  3. создаёт info.js, если его нет;
# и записывает games\list.js. Порядок уже известных игр сохраняется, новые добавляются в конец.

$ErrorActionPreference = 'Stop'
$Root  = Split-Path -Parent $PSScriptRoot
$Games = Join-Path $Root 'games'
$Libs  = Join-Path $Root 'libraries'
$List  = Join-Path $Games 'list.js'
$Utf8  = New-Object System.Text.UTF8Encoding($false)
$Warn  = New-Object System.Collections.Generic.List[string]

function Read-Text($path) { return [System.IO.File]::ReadAllText($path, $Utf8) }
function Write-Text($path, $text) { [System.IO.File]::WriteAllText($path, $text, $Utf8) }
function Js-Str($s) { return $s.Replace('\', '\\').Replace('"', '\"') }

$Mime = @{
  '.ttf' = 'font/ttf'; '.otf' = 'font/otf'; '.woff' = 'font/woff'; '.woff2' = 'font/woff2';
  '.mp3' = 'audio/mpeg'; '.ogg' = 'audio/ogg'; '.wav' = 'audio/wav'; '.m4a' = 'audio/mp4';
  '.aac' = 'audio/aac'; '.flac' = 'audio/flac';
  '.json' = 'application/json'; '.txt' = 'text/plain'; '.csv' = 'text/csv'; '.tsv' = 'text/tab-separated-values';
  '.xml' = 'application/xml'; '.obj' = 'text/plain'; '.mtl' = 'text/plain'; '.stl' = 'text/plain';
  '.frag' = 'text/plain'; '.vert' = 'text/plain'; '.glsl' = 'text/plain'
}

# Самая новая p5.js 1.x из libraries — на случай, если нужной версии нет
$Latest1 = Get-ChildItem -LiteralPath $Libs -Directory | Where-Object { $_.Name -like 'p5-1.*' } |
  ForEach-Object { $_.Name.Substring(3) } | Sort-Object { [version]$_ } | Select-Object -Last 1

$CdnScript = '<script[^>]*src="https?://[^"]*/(p5|p5\.min|p5\.sound|p5\.sound\.min)\.js"'
$Found = New-Object System.Collections.Generic.List[string]

foreach ($dirItem in (Get-ChildItem -LiteralPath $Games -Directory | Sort-Object Name)) {
  $name = $dirItem.Name
  if ($name.StartsWith('_')) { continue }
  $dir = $dirItem.FullName
  $index = Join-Path $dir 'index.html'
  if (-not (Test-Path -LiteralPath $index)) { $Warn.Add("${name}: нет index.html, папка пропущена"); continue }

  # 2. Файлы, которые браузер не прочитает с диска -> offline-files.js
  $entries = New-Object System.Collections.Generic.List[string]
  foreach ($f in (Get-ChildItem -LiteralPath $dir -File -Recurse | Sort-Object FullName)) {
    $ext = $f.Extension.ToLower()
    if (-not $Mime.ContainsKey($ext)) { continue }
    $rel = $f.FullName.Substring($dir.Length + 1).Replace('\', '/')
    $b64 = [Convert]::ToBase64String([System.IO.File]::ReadAllBytes($f.FullName))
    $entries.Add('  "' + (Js-Str $rel) + '": "data:' + $Mime[$ext] + ';base64,' + $b64 + '"')
  }
  if ($entries.Count -gt 0) {
    $text = "// Файлы игры, встроенные текстом (создано update-games-list):`n" +
            "// с диска браузер не может их прочитать. Не редактируйте вручную.`n" +
            "window.OFFLINE_FILES = {`n" + ($entries -join ",`n") + "`n};`n"
    Write-Text (Join-Path $dir 'offline-files.js') $text
  }
  $hasOffline = Test-Path -LiteralPath (Join-Path $dir 'offline-files.js')

  # 1. index.html из редактора p5.js -> локальные библиотеки и лаунчер
  $html = Read-Text $index
  if ($html -notmatch 'launcher/kit\.js') {
    $m = [regex]::Match($html, '<script[^>]*src="https?://[^"]*p5(?:@|\.js/)(\d+\.\d+\.\d+)')
    if (-not $m.Success) {
      $Warn.Add("${name}: в index.html не найдено подключение p5.js. Подготовьте его по образцу games\_template\index.html")
    } elseif (-not $m.Groups[1].Value.StartsWith('1.')) {
      $Warn.Add("${name}: игра на p5.js $($m.Groups[1].Value). С диска запускаются игры на p5.js 1.x, эта откроется только через интернет-хостинг")
    } else {
      $ver = $m.Groups[1].Value
      $lib = 'p5-' + $ver
      if (-not (Test-Path -LiteralPath (Join-Path $Libs $lib))) {
        $Warn.Add("${name}: p5.js $ver нет в libraries, подключена p5.js $Latest1")
        $lib = 'p5-' + $Latest1
      }
      $original = Join-Path $dir 'index.original.html'
      if (-not (Test-Path -LiteralPath $original)) { Copy-Item -LiteralPath $index -Destination $original }
      $block = @(
        '  <!-- добавлено update-games-list: p5.js с диска и лаунчер -->',
        "  <script src=""../../libraries/$lib/p5.min.js""></script>",
        "  <script src=""../../libraries/$lib/p5.sound.min.js""></script>"
      )
      if ($hasOffline) { $block += '  <script src="offline-files.js"></script>' }
      $block += '  <script src="../../launcher/kit.js"></script>'
      $block += '  <script src="info.js"></script>'
      $out = New-Object System.Collections.Generic.List[string]
      $inserted = $false
      foreach ($line in ((Read-Text $original) -split "`r?`n")) {
        if ($line -match $CdnScript) { continue }
        $out.Add($line)
        if (-not $inserted -and $line -match '(?i)<head[ >]') { $out.AddRange([string[]]$block); $inserted = $true }
      }
      if ($inserted) {
        Write-Text $index (($out -join "`n"))
        Write-Host "Подготовлена к запуску с диска: $name (p5.js $($lib.Substring(3)))"
      } else {
        $Warn.Add("${name}: в index.html нет тега <head>, подготовьте его по образцу games\_template\index.html")
      }
    }
  } elseif ($hasOffline -and $html -notmatch 'offline-files\.js') {
    # уже подготовленная игра, в которой появились шрифты или звуки
    $kitLine = [regex]'(?m)^([ \t]*)(<script src="\.\./\.\./launcher/kit\.js"></script>)'
    $html = $kitLine.Replace($html, '$1<script src="offline-files.js"></script>' + "`n" + '$1$2', 1)
    Write-Text $index $html
  }
  if ((Read-Text $index) -match '<script[^>]*src="https?://') {
    $Warn.Add("${name}: index.html загружает скрипты из интернета, без интернета игра может не запуститься")
  }

  # 3. info.js
  $info = Join-Path $dir 'info.js'
  if (-not (Test-Path -LiteralPath $info)) {
    $title = $name.Replace('\', '\\').Replace("'", "\'")
    Write-Text $info ("// Карточка игры в меню. Создано update-games-list: заполните по образцу games/_template/info.js`n" +
      "registerGame({`n  title: '$title',`n  description: '',`n  controls: [],`n" +
      "  cover: 'cover.jpg',   // положите сюда скриншот игры с таким именем`n  color: '#3B4252'`n});`n")
    Write-Host "Создан info.js: $name (заполните описание и управление)"
  }
  $Found.Add($name)
}

# games\list.js: известные игры в прежнем порядке, новые — в конце
$order = @()
if (Test-Path -LiteralPath $List) {
  $order = [regex]::Matches((Read-Text $List), '"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
}
$lines = New-Object System.Collections.Generic.List[string]
foreach ($n in $order) { if ($Found.Contains($n) -and -not $lines.Contains($n)) { $lines.Add($n) } }
foreach ($n in $Found) { if (-not $lines.Contains($n)) { $lines.Add($n) } }
$text = "// Список игр для меню (названия папок внутри games).`n" +
        "// Обновляется скриптом update-games-list или вручную: добавьте строку с именем папки.`n" +
        "window.GAME_FOLDERS = [`n"
foreach ($n in $lines) { $text += '  "' + (Js-Str $n) + "`",`n" }
$text += "];`n"
Write-Text $List $text

Write-Host ''
Write-Host "Готово: игр в меню — $($lines.Count)."
if ($Warn.Count -gt 0) {
  Write-Host 'Обратите внимание:'
  foreach ($w in $Warn) { Write-Host "  - $w" }
}
