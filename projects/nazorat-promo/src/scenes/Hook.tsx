import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { t } from '../copy';
import { Dot } from '../Dot';
import { HANDOFF } from '../layout';
import { pop } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Reveal, Words } from '../ui/Text';

const SUB = 52;

// Сцена 1: хук для владельца — кому ролик, вопрос про тетрадь и цена ошибки. Бренд — в постоянной шапке (Header в Promo.tsx).
const Hook = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang).hook;
  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Dot {...HANDOFF.hookCenter} size={44 * pop(frame, fps, 0)} />
      <Reveal from={2} style={{ position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontSize: 34, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', color: colors.mutedDark }}>
        {texts.eyebrow}
      </Reveal>
      <Words from={10} style={{ position: 'absolute', top: 800, width: '100%', fontSize: 86, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2 }}>{texts.title[0]}</Words>
      <Words from={22} style={{ position: 'absolute', top: 910, width: '100%', fontSize: 86, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2 }}>{texts.title[1]}</Words>
      <Reveal from={SUB} style={{ position: 'absolute', top: 1160, width: '100%', textAlign: 'center', fontSize: 52, fontWeight: 500, color: colors.mutedDark }}>
        {texts.sub}
      </Reveal>
    </AbsoluteFill>
  );
};

export const hook: Scene = { id: 'hook', Component: Hook, theme: 'dark', frames: 120, lastKeyframe: SUB + 10, dot: { in: HANDOFF.hookCenter, out: HANDOFF.hookCenter } };
