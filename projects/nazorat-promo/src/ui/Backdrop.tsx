import { AbsoluteFill } from 'remotion';
import { colors, VIDEO } from '../brand';

type Theme = 'dark' | 'light';

/** Пятно мягкого света: радиальный градиент с центром (cx, cy). */
const blob = (cx: number, cy: number, radius: number, color: string) =>
  `radial-gradient(circle at ${cx.toFixed(0)}px ${cy.toFixed(0)}px, ${color} 0px, transparent ${radius}px)`;

const GLOW = 1800; // диаметр красного свечения сверху, как .auth-glow на странице входа (900px на экране ноутбука)

// Фон под всеми сценами, как на лендинге и странице входа: красное «дышащее» свечение сверху, сетка линиями с радиальной
// маской, плюс медленно плывущие холодные пятна света. Кадр глобальный (вне Sequence), движение не сбрасывается на склейках.
export const Backdrop = ({ frame, theme }: { frame: number; theme: Theme }) => {
  const t = frame / VIDEO.fps;
  const dark = theme === 'dark';
  const a = dark ? 0.22 : 0.1;
  const blobs = [
    blob(260 + 220 * Math.sin(t * 0.21), 720 + 160 * Math.cos(t * 0.17), 760, `rgba(72,104,255,${a})`),
    blob(860 + 200 * Math.cos(t * 0.15 + 1), 1480 + 220 * Math.sin(t * 0.19), 720, `rgba(0,186,214,${a * 0.75})`),
    blob(560 + 260 * Math.sin(t * 0.12 + 2), 1100 + 280 * Math.cos(t * 0.1 + 1), 860, `rgba(132,84,255,${a * 0.65})`),
  ];
  const breathe = 0.8 + 0.2 * (0.5 + 0.5 * Math.sin((t / 9) * Math.PI * 2)); // auth-breathe: 9 с, 0.8–1
  const glow = `rgba(255,59,71,${((dark ? 0.34 : 0.16) * breathe).toFixed(3)})`;
  const line = dark ? 'rgba(255,255,255,0.05)' : 'rgba(20,21,27,0.07)';
  const mask = 'radial-gradient(ellipse at 50% 20%, #000 15%, transparent 65%)';
  return (
    <AbsoluteFill style={{ background: `${blobs.join(', ')}, ${dark ? colors.bgDark : colors.bgLight}` }}>
      <div style={{ position: 'absolute', width: GLOW, height: GLOW, left: VIDEO.width / 2 - GLOW / 2, top: -300 - GLOW / 2, background: `radial-gradient(closest-side, ${glow}, transparent 70%)` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`, backgroundSize: '96px 96px', maskImage: mask, WebkitMaskImage: mask }} />
    </AbsoluteFill>
  );
};
