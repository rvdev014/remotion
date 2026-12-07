import { colors } from './brand';

type Props = { x: number; y: number; size?: number; opacity?: number; glow?: boolean };

// Красная точка — единственный сквозной герой ролика: переносит зрителя между сценами.
export const Dot = ({ x, y, size = 44, opacity = 1, glow = true }: Props) => (
  <div
    style={{
      position: 'absolute',
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: '50%',
      background: colors.red,
      opacity,
      boxShadow: glow ? `0 0 ${size}px ${size / 4}px rgba(226,30,44,0.35)` : 'none',
    }}
  />
);
