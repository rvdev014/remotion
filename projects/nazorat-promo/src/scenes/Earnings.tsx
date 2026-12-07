import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { data, formatNumber, t } from '../copy';
import { Dot } from '../Dot';
import { CARD_RIGHT, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Card, muted } from '../ui/Card';
import { Counter } from '../ui/Counter';
import { Caption } from '../ui/Text';

const TOP = 460;
const TOTAL = { from: 36, to: 66 };
const DOWN = 111;
const LEAVE = 121;
const HEIGHT = 820;

// Сцена 5: сотрудница видит свои записи и заработок за сегодня — честно и прозрачно.
const Earnings = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang);
  const land = glide(frame, fps, 0, 12);
  const down = glide(frame, fps, DOWN, 10);
  const leave = glide(frame, fps, LEAVE, 12);
  const dot = {
    x: HANDOFF.topRight.x + (CARD_RIGHT - HANDOFF.topRight.x) * land + (HANDOFF.bottom.x - CARD_RIGHT) * leave,
    y: HANDOFF.topRight.y + (TOP - HANDOFF.topRight.y) * land + HEIGHT * down + (HANDOFF.bottom.y - TOP - HEIGHT) * leave,
  };

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Caption from={0} color={colors.textDark}>{texts.captions.earn}</Caption>
      <Card top={TOP} height={HEIGHT} theme="dark" from={4}>
        <div style={{ fontSize: 32, color: muted('dark') }}>{texts.app.doneToday}</div>
        {data.firstEmployeeEntries.map((entry, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginTop: i === 0 ? 40 : 28, fontSize: 40, ...blurIn(frame, 8 + i * 10, 8, 24) }}>
            <span style={{ fontWeight: 600 }}>{texts.operations[entry.op]} · {entry.qty} {texts.unit}</span>
            <span style={{ fontWeight: 700 }}>{formatNumber(entry.amount)} {texts.currency}</span>
          </div>
        ))}
        <div style={{ height: 2, background: colors.borderDark, margin: '44px 0 36px' }} />
        <div style={{ fontSize: 32, color: muted('dark'), ...blurIn(frame, TOTAL.from - 6, 8) }}>{texts.app.payToday}</div>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, letterSpacing: -4, marginTop: 20, ...blurIn(frame, TOTAL.from - 4, 8) }}>
          <Counter from={TOTAL.from} to={TOTAL.to} value={data.firstEmployeeToday} suffix={texts.currency} suffixStyle={{ fontSize: 44, color: muted('dark') }} />
        </div>
      </Card>
      <Dot {...dot} size={36} />
    </AbsoluteFill>
  );
};

export const earnings: Scene = { id: 'earnings', Component: Earnings, theme: 'dark', frames: 135, lastKeyframe: LEAVE + 12, dot: { in: HANDOFF.topRight, out: HANDOFF.bottom } };
