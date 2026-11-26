# РОСТ Форум: приложение (Expo)

Каркас приложения участника форума. Экраны: главная, программа с «Моим расписанием», карта, материалы, профиль с баллами.
Пока данные берутся из `src/data/seed.ts`, а личное расписание и баллы хранятся на устройстве.

## Запуск на телефоне
1. Установите Node.js (LTS) с nodejs.org и приложение **Expo Go** на телефон.
2. В терминале:
   ```
   git clone https://github.com/akhmaditimur-dev/rostforum
   cd rostforum/app
   npm install
   npx expo start
   ```
3. Отсканируйте QR-код: на Android из Expo Go, на iPhone обычной камерой. Телефон и компьютер должны быть в одной Wi-Fi сети.

Версия для браузера: нажмите `w` в терминале.

## Команды
- `npm run typecheck` — проверка типов.
- `npm run build:web` — сборка веб-версии в `dist`.

## Публикация через Expo (EAS)
Один раз, в папке `app`:
```
npm install -g eas-cli      # или используйте npx eas-cli
eas login
eas init --id <ID проекта с expo.dev>
```
Дальше:
- `npm run deploy:web` — веб-версия на публичный адрес `*.expo.app` (пробный выпуск).
- `npm run deploy:web:prod` — то же в основной адрес проекта.
- `npm run update:preview` — выпустить версию для Expo Go (открывается по ссылке или QR-коду).
- `eas build --profile preview --platform android` — установочный файл для Android (для iPhone нужен аккаунт Apple Developer).
