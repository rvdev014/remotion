import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { colors } from '../brand';
import { t } from '../copy';
import { Dot } from '../Dot';
import { CARD, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Reveal } from '../ui/Text';

const ROWS = [720, 890, 1060];
const SWEEP = { from: 96, len: 26 };
const EDGE_X = CARD.left + 32; // колонка крестиков: точка идёт по ней и сбивает строки
const BACK = SWEEP.from + SWEEP.len + 4;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Сцена 2: «Знакомо?» — три боли владельца. Точка уходит к колонке крестиков, идёт по ней вниз и сбивает строки, затем возвращается в центр.
const Before = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const toEdge = glide(frame, fps, SWEEP.from - 16, 14);
  const sweep = glide(frame, fps, SWEEP.from, SWEEP.len);
  const back = glide(frame, fps, BACK, 12);
  const dotX = HANDOFF.hookCenter.x + (EDGE_X - HANDOFF.hookCenter.x) * (toEdge - back);
  const dotY = HANDOFF.hookCenter.y + (HANDOFF.beforeBottom.y - HANDOFF.hookCenter.y) * sweep;
  const texts = t(lang);

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Reveal from={0} style={{ position: 'absolute', top: 600, left: CARD.left, fontSize: 40, color: colors.mutedDark, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>
        {texts.before.kicker}
      </Reveal>
      {texts.before.items.map((item, i) => (
        <Row key={item} text={item} top={ROWS[i]} appear={8 + i * 8} scatter={SWEEP.from + 4 + i * 7} frame={frame} />
      ))}
      <Dot x={dotX} y={dotY} size={44} />
    </AbsoluteFill>
  );
};

/** Строка с серым крестом; после `scatter` разлетается вправо с размытием. */
const Row = ({ text, top, appear, scatter, frame }: { text: string; top: number; appear: number; scatter: number; frame: number }) => {
  const gone = interpolate(frame, [scatter, scatter + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const style = frame < scatter ? blurIn(frame, appear, 10, 40) : { opacity: 1 - gone, transform: `translateX(${gone * 500}px) rotate(${gone * 6}deg)`, filter: `blur(${gone * 16}px)` };
  return (
    <div style={{ position: 'absolute', top, left: CARD.left, display: 'flex', alignItems: 'flex-start', gap: 24, width: CARD.width, fontSize: 48, lineHeight: 1.15, fontWeight: 700, ...style }}>
      <span style={{ width: 64, height: 64, borderRadius: 32, border: `4px solid ${colors.mutedDark}`, color: colors.mutedDark, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, fontWeight: 500, flexShrink: 0 }}>✕</span>
      <span>{text}</span>
    </div>
  );
};

export const before: Scene = { id: 'before', Component: Before, theme: 'dark', frames: 150, lastKeyframe: BACK + 12, dot: { in: HANDOFF.hookCenter, out: HANDOFF.beforeBottom } };
