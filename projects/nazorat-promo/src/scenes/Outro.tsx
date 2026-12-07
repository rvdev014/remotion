import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { t } from '../copy';
import { Dot } from '../Dot';
import { HANDOFF } from '../layout';
import { blurIn, pop } from '../motion';
import { Brand } from '../ui/Brand';
import { LogoTile } from '../ui/Header';
import type { Lang, Scene } from '../timeline';

const LOGO = 260;

// Сцена 10: точка становится плиткой логотипа; бренд, призыв написать в Direct и адрес сайта.
const Outro = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang).outro;
  const dotOpacity = interpolate(frame, [6, 12], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ color: colors.textDark, alignItems: 'center' }}>
      <Dot {...HANDOFF.logo} size={44} opacity={dotOpacity} />
      <div style={{ position: 'absolute', top: HANDOFF.logo.y - LOGO / 2, transform: `scale(${pop(frame, fps, 6)})` }}>
        <LogoTile size={LOGO} />
      </div>
      <div style={{ position: 'absolute', top: 920, fontSize: 96, fontWeight: 500, letterSpacing: -2, ...blurIn(frame, 10) }}>
        <Brand />
      </div>
      <div style={{ position: 'absolute', top: 1080, left: 110, width: 860, height: 112, borderRadius: 28, background: colors.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 700, color: '#fff', ...blurIn(frame, 22, 10, 24) }}>
        {texts.cta}
      </div>
      <div style={{ position: 'absolute', top: 1230, left: 110, width: 860, textAlign: 'center', fontSize: 42, fontWeight: 500, lineHeight: 1.3, color: colors.mutedDark, ...blurIn(frame, 32) }}>{texts.sub}</div>
      <div style={{ position: 'absolute', top: 1380, fontSize: 44, fontWeight: 700, color: colors.redDark, ...blurIn(frame, 40) }}>{texts.url}</div>
    </AbsoluteFill>
  );
};

export const outro: Scene = { id: 'outro', Component: Outro, theme: 'dark', frames: 105, lastKeyframe: 50, dot: { in: HANDOFF.logo, out: HANDOFF.logo } };
