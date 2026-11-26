// Личное состояние участника: расписание и баллы. Хранится на устройстве (AsyncStorage).
// Позже переедет на сервер вместе со входом.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const KEY = 'rostforum_me_v1';
type Me = { mine: string[]; points: number; once: string[] };
const empty: Me = { mine: [], points: 0, once: [] };
type Ctx = { me: Me; toggleMine: (id: string) => void; award: (key: string, pts: number) => void };
const S = createContext<Ctx>({ me: empty, toggleMine: () => {}, award: () => {} });
export const useMe = () => useContext(S);

export const LEVELS: [number, string][] = [[0, 'Новичок'], [50, 'Участник'], [150, 'Активный'], [300, 'Лидер форума']];
export const levelOf = (p: number) => { let i = 0; LEVELS.forEach((l, k) => { if (p >= l[0]) i = k; }); return { name: LEVELS[i][1], from: LEVELS[i][0], to: LEVELS[i + 1]?.[0] ?? null }; };

export function MeProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me>(empty);
  useEffect(() => { AsyncStorage.getItem(KEY).then(v => { if (v) setMe(JSON.parse(v)); }).catch(() => {}); }, []);
  const put = (n: Me) => { setMe(n); AsyncStorage.setItem(KEY, JSON.stringify(n)).catch(() => {}); };
  const award = (key: string, pts: number) => { if (!me.once.includes(key)) put({ ...me, points: me.points + pts, once: [...me.once, key] }); };
  const toggleMine = (id: string) => {
    if (me.mine.includes(id)) return put({ ...me, mine: me.mine.filter(x => x !== id) });
    const first = !me.once.includes('m' + id);
    put({ ...me, mine: [...me.mine, id], once: first ? [...me.once, 'm' + id] : me.once, points: me.points + (first ? 5 : 0) });
  };
  return <S.Provider value={{ me, toggleMine, award }}>{children}</S.Provider>;
}
