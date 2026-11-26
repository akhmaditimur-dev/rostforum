// Цвета и размеры из дизайна сайта РОСТ. Менять здесь, а не в экранах.
export const c = {
  ink: '#101A44', blue: '#1D3A9E', teal: '#0B7F92', cyan: '#2CC3D6', apricot: '#F4A93A',
  mist: '#EEF4F6', mist2: '#E1ECF0', line: '#D3E1E6', muted: '#4C5878', soft: '#6B7796', white: '#FFFFFF',
};
// Скругление «листом»: верхний правый угол острый.
export const leaf = { borderTopLeftRadius: 20, borderTopRightRadius: 0, borderBottomRightRadius: 20, borderBottomLeftRadius: 20 } as const;
export const card = { borderWidth: 1.5, borderColor: c.line, borderRadius: 16, padding: 14, backgroundColor: c.white, marginBottom: 10 } as const;
