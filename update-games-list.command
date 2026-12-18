#!/bin/sh
# macOS: двойной клик обновляет список игр в меню и готовит новые игры к запуску с диска.
cd "$(dirname "$0")" && sh launcher/update-games-list.sh
echo ""
echo "Окно можно закрыть."
