# Витрины для доменов

Установите зависимости в корне репозитория командой `npm ci`.

| Сайт | Локальный запуск | Сборка | Папка для хостинга | Архив релиза |
| --- | --- | --- | --- | --- |
| «До Связи» | `npm run dev` · порт 3000 | `npm run build` | `dist/` | `placeholder.tar.gz` |
| SnowSky | `npm run dev:snowsky` · порт 3001 | `npm run build:snowsky` | `dist-snowsky/` | `snowsky.store.tar.gz` |
| Upstream | `npm run dev:upstream` · порт 3002 | `npm run build:upstream` | `dist-upstream/` | `upstreamsrv.online.tar.gz` |

`docker compose up --build` запускает все витрины. GitHub Actions прикрепляет к релизу отдельный архив для каждого сайта.

Для snowsky.store разместите содержимое `dist-snowsky/` в корне домена. Статический сервер должен отдавать `catalog/index.html` по адресу `/catalog/`. Для локальной проверки сборки есть `npm run preview:snowsky` на порту 4001.

## SnowSky

Каталог хранится в [products.js](sites/snowsky/src/products.js). Названия, характеристики и изображения взяты из карточек [Rossignol](https://www.rossignol.com/us-en/), ссылки на конкретные модели есть в карточках магазина. Фото склона доступно по лицензии Unsplash. [Источник фотографии](https://unsplash.com/photos/a-man-riding-skis-down-a-snow-covered-slope-hzVvDUewbFg)

Избранное и корзина сохраняются в `localStorage` браузера. Интерфейс работает без бэкенда и внешних запросов за товарами, изображениями и шрифтами.

## Upstream

Разместите содержимое `dist-upstream/` в корне upstreamsrv.online. Статический сервер должен отдавать `status/index.html` по адресу `/status/`. Локальный предпросмотр сборки — `npm run preview:upstream` на порту 4002.

Статусы и история инцидентов загружаются напрямую в браузере из публичных API поставщиков. Список поставщиков находится в [providers.js](sites/upstream/src/providers.js). Подписки сохраняются в браузере. Изменения статусов отслеживаются, пока открыта вкладка. Системные оповещения требуют разрешения браузера и HTTPS или localhost.
