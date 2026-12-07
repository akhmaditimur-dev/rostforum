// Проверка доступа к приложению в браузере.
// Пока нет сервера, сайт хранит вход и записи на форум в localStorage того же адреса:
// rost_user — вошедший пользователь, rost_joined / rost_tickets — записи и билеты.
// Правило то же, что на сайте (hasAccess в public/index.html): пускаем, если есть запись
// или билет на любой форум. Когда подключим Supabase, эта проверка уйдёт на сервер.
import { Platform } from 'react-native';

// id форумов из списка мероприятий сайта (EVENTS с project:"forum").
const FORUM_IDS = ['dushanbe', 'fergana', 'khujand'];

const read = <T,>(k: string, d: T): T => {
  try { return JSON.parse(localStorage.getItem(k) ?? 'null') ?? d; } catch { return d; }
};

export function hasWebAccess(): boolean {
  if (Platform.OS !== 'web') return true; // в iOS/Android вход появится вместе с сервером
  if (!read('rost_user', null)) return false;
  const mine = [...read<string[]>('rost_joined', []), ...read<string[]>('rost_tickets', [])];
  return FORUM_IDS.some(id => mine.includes(id));
}

// Без доступа отправляем на сайт: он сам попросит войти или записаться и затем откроет приложение.
export function leaveToSite() {
  const target = window.top ?? window;
  target.location.href = '/#forumapp';
}
