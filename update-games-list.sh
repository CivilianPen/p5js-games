#!/bin/sh
# Linux: обновляет список игр в меню и готовит новые игры к запуску с диска.
cd "$(dirname "$0")" && exec sh launcher/update-games-list.sh
