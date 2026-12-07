import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { t } from '../copy';
import { Dot } from '../Dot';
import { HANDOFF } from '../layout';
import { glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Brand } from '../ui/Brand';
import { LogoTile } from '../ui/Header';
import { Reveal, Words } from '../ui/Text';

const REST = { x: 540, y: 640 };
const LEAVE = 100;

// Сцена 3: суть продукта одной фразой — бренд, что делает, как это выглядит для сотрудника. Точка затем улетает в мини-апп.
const Title = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = glide(frame, fps, 0, 14);
  const leave = glide(frame, fps, LEAVE, 18);
  const x = REST.x + (HANDOFF.appLabel.x - REST.x) * leave;
  const y = HANDOFF.beforeBottom.y + (REST.y - HANDOFF.beforeBottom.y) * rise + (HANDOFF.appLabel.y - REST.y) * leave;
  const texts = t(lang).title;

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Reveal from={10} style={{ position: 'absolute', top: 760, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, fontSize: 100, fontWeight: 500, lineHeight: 1.1, letterSpacing: -3 }}>
        <LogoTile size={120} />
        <Brand />
      </Reveal>
      <Words from={22} style={{ position: 'absolute', top: 900, width: '100%', fontSize: 72, fontWeight: 600, lineHeight: 1.15, letterSpacing: -2 }}>{texts.line}</Words>
      <Reveal from={44} style={{ position: 'absolute', top: 1060, left: 110, width: 860, textAlign: 'center', fontSize: 46, fontWeight: 500, lineHeight: 1.3, color: colors.mutedDark }}>
        {texts.lead}
      </Reveal>
      <Dot x={x} y={y} size={44 - 16 * leave} />
    </AbsoluteFill>
  );
};

export const title: Scene = { id: 'title', Component: Title, theme: 'dark', frames: 120, lastKeyframe: LEAVE + 18, dot: { in: HANDOFF.beforeBottom, out: HANDOFF.appLabel } };
