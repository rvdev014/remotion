import { Easing, interpolate, spring } from 'remotion';

// Помощники анимации: всё считается от номера кадра, без таймеров и случайностей.
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** Плавное появление: прозрачность 0→1 за `len` кадров начиная с `from`. */
export const fadeIn = (frame: number, from: number, len = 10) =>
  interpolate(frame, [from, from + len], [0, 1], clamp);

/** Значение между a и b по кадрам с плавным замедлением в конце. */
export const easeOut = (frame: number, from: number, to: number, a: number, b: number) =>
  interpolate(frame, [from, to], [a, b], { ...clamp, easing: Easing.out(Easing.cubic) });

/** Стиль «вылет снизу с размытием», как в референсе: за 10 кадров от `from`. */
export const blurIn = (frame: number, from: number, len = 10, shift = 40) => {
  const t = interpolate(frame, [from, from + len], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return {
    opacity: t,
    transform: `translateY(${(1 - t) * shift}px)`,
    filter: `blur(${(1 - t) * 14}px)`,
  };
};

/** Пружинное появление (масштаб 0→1) с небольшим перелётом. */
export const pop = (frame: number, fps: number, from: number) =>
  spring({ frame: frame - from, fps, config: { damping: 14, stiffness: 160, mass: 0.6 } });

/** Пружина без перелёта — для перемещений точки. */
export const glide = (frame: number, fps: number, from: number, durationInFrames = 18) =>
  spring({ frame: frame - from, fps, durationInFrames, config: { damping: 200 } });
