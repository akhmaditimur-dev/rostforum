// Стартовые данные форума. Позже их будет вести админ-панель, а хранить сервер.
export type Zone = { id: string; name: string; floor: string; kind: 'hall' | 'expo' | 'net' | 'service'; x: number; y: number; w: number; h: number; room: boolean };
export type Speaker = { id: string; name: string; role: string; company: string };
export type Session = { id: string; day: string; start: string; end: string; title: string; format: string; zone: string; speakers: string[]; desc: string };
export type Doc = { id: string; title: string; type: string; session: string };
export type Announcement = { id: string; title: string; text: string; pinned: boolean };

export const event = { name: 'Бизнес Форум РОСТ Душанбе', slogan: 'Предпринимай!', city: 'Душанбе', date: 'Апрель 2027', days: ['День 1', 'День 2'], floors: ['Этаж 1', 'Этаж 2'], contact: 'partners@rostforum.tj · +992 88 778 7779' };

export const zones: Zone[] = [
  { id: 'z1', name: 'Регистрация', floor: 'Этаж 1', kind: 'service', x: 4, y: 50, w: 22, h: 16, room: false },
  { id: 'z2', name: 'Главный зал', floor: 'Этаж 1', kind: 'hall', x: 30, y: 6, w: 44, h: 34, room: true },
  { id: 'z3', name: 'Выставка партнёров', floor: 'Этаж 1', kind: 'expo', x: 30, y: 44, w: 44, h: 22, room: true },
  { id: 'z4', name: 'Кофе-зона', floor: 'Этаж 1', kind: 'net', x: 78, y: 44, w: 18, h: 22, room: true },
  { id: 'z5', name: 'Вход', floor: 'Этаж 1', kind: 'service', x: 4, y: 6, w: 22, h: 14, room: false },
  { id: 'z6', name: 'Зал 2', floor: 'Этаж 2', kind: 'hall', x: 6, y: 8, w: 40, h: 30, room: true },
  { id: 'z7', name: 'Зал 3', floor: 'Этаж 2', kind: 'hall', x: 52, y: 8, w: 40, h: 30, room: true },
  { id: 'z8', name: 'Нетворкинг', floor: 'Этаж 2', kind: 'net', x: 6, y: 44, w: 86, h: 20, room: true },
];
export const speakers: Speaker[] = [
  { id: 's1', name: 'Имя Фамилия (пример)', role: 'Министр / Председатель', company: 'Государственный сектор' },
  { id: 's2', name: 'Имя Фамилия (пример)', role: 'Генеральный директор', company: 'Компания-партнёр' },
  { id: 's3', name: 'Имя Фамилия (пример)', role: 'Инвестиционный директор', company: 'Банк' },
  { id: 's4', name: 'Имя Фамилия (пример)', role: 'Эксперт', company: 'Международная организация' },
];
export const sessions: Session[] = [
  { id: 'e1', day: 'День 1', start: '09:00', end: '10:00', title: 'Регистрация и приветственный кофе', format: 'Регистрация', zone: 'z1', speakers: [], desc: 'Получите бейдж и материалы форума.' },
  { id: 'e2', day: 'День 1', start: '10:00', end: '11:00', title: 'Открытие форума', format: 'Пленарная сессия', zone: 'z2', speakers: ['s1', 's2'], desc: 'Приветственные слова организаторов и партнёров форума.' },
  { id: 'e3', day: 'День 1', start: '11:15', end: '12:45', title: 'Бизнес и инвестиции: куда растёт регион', format: 'Панельная дискуссия', zone: 'z2', speakers: ['s2', 's3', 's4'], desc: 'Эксперты обсуждают инвестиционный климат и точки роста.' },
  { id: 'e4', day: 'День 1', start: '11:15', end: '12:15', title: 'Финансирование МСП: практика банков', format: 'Сессия', zone: 'z6', speakers: ['s3'], desc: 'Продукты и программы для малого и среднего бизнеса.' },
  { id: 'e5', day: 'День 1', start: '13:00', end: '14:00', title: 'Обед и нетворкинг', format: 'Нетворкинг', zone: 'z4', speakers: [], desc: '' },
  { id: 'e6', day: 'День 1', start: '14:00', end: '15:30', title: 'Мастер-класс: найм и удержание персонала', format: 'Мастер-класс', zone: 'z7', speakers: ['s4'], desc: 'По итогам аналитического отчёта РОСТ об МСП.' },
  { id: 'e7', day: 'День 2', start: '10:00', end: '11:30', title: 'Маркетинг и технологии для бизнеса', format: 'Сессия', zone: 'z2', speakers: ['s2'], desc: 'Инструменты продвижения и цифровые решения.' },
  { id: 'e8', day: 'День 2', start: '12:00', end: '13:00', title: 'Питч-сессия молодых предпринимателей', format: 'РОСТ Молодёжь', zone: 'z6', speakers: ['s1', 's4'], desc: 'Проекты участников молодёжного трека.' },
  { id: 'e9', day: 'День 2', start: '15:00', end: '16:00', title: 'Закрытие и подведение итогов', format: 'Пленарная сессия', zone: 'z2', speakers: ['s1'], desc: '' },
];
export const partners = ['Генеральный партнёр', 'Партнёр форума', 'Банк-партнёр', 'Информационный партнёр'];
export const docs: Doc[] = [
  { id: 'd1', title: 'Презентация: открытие форума', type: 'Презентация', session: 'e2' },
  { id: 'd2', title: 'Запись: бизнес и инвестиции', type: 'Запись', session: 'e3' },
  { id: 'd3', title: 'Аналитический отчёт РОСТ: МСП и персонал', type: 'Документ', session: '' },
];
export const announcements: Announcement[] = [
  { id: 'a1', title: 'Добро пожаловать на форум!', text: 'Сохраните программу в «Моём расписании».', pinned: true },
  { id: 'a2', title: 'Регистрация открыта с 09:00', text: 'Бейдж можно получить на первом этаже у входа.', pinned: false },
];
