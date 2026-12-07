// Геометрия кадра 1080×1920. Безопасная зона Reels: ~270 сверху и ~380 снизу закрывает интерфейс Instagram,
// поэтому содержимое держим между y=300 и y=1500. Точки передачи (handoff) — где красная точка уходит из сцены.
export const CARD = { left: 110, width: 860, pad: 56 };
export const CENTER_X = 540;
export const CARD_RIGHT = CARD.left + CARD.width;

export const HANDOFF = {
  hookCenter: { x: CENTER_X, y: 700 },
  beforeBottom: { x: CENTER_X, y: 1180 },
  appLabel: { x: CARD_RIGHT - CARD.pad, y: 640 },
  topRight: { x: 960, y: 300 },
  bottom: { x: CENTER_X, y: 1700 },
  logo: { x: CENTER_X, y: 760 },
};
