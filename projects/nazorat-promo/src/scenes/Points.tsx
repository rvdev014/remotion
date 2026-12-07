import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { t } from '../copy';
import { Dot } from '../Dot';
import { CARD, CENTER_X, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';

const ROWS = [820, 960, 1100];
const REST = { x: CENTER_X, y: 600 };
const LEAVE = 101;

// Сцена 9: три факта с лендинга — ничего не ставить, вход по приглашению, три языка.
const Points = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = glide(frame, fps, 0, 12);
  const leave = glide(frame, fps, LEAVE, 14);
  const y = HANDOFF.bottom.y + (REST.y - HANDOFF.bottom.y) * rise + (HANDOFF.logo.y - REST.y) * leave;

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      {t(lang).points.map((point, i) => (
        <div key={point} style={{ position: 'absolute', top: ROWS[i], left: CARD.left, display: 'flex', alignItems: 'center', gap: 28, fontSize: 52, fontWeight: 700, ...blurIn(frame, 10 + i * 10, 10, 40) }}>
          <span style={{ width: 64, height: 64, borderRadius: 32, background: colors.green, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, flexShrink: 0 }}>✓</span>
          <span>{point}</span>
        </div>
      ))}
      <Dot x={CENTER_X} y={y} size={44} />
    </AbsoluteFill>
  );
};

export const points: Scene = { id: 'points', Component: Points, theme: 'dark', frames: 120, lastKeyframe: LEAVE + 14, dot: { in: HANDOFF.bottom, out: HANDOFF.logo } };
