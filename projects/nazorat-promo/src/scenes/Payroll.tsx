import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { data, t } from '../copy';
import { Dot } from '../Dot';
import { CARD_RIGHT, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Card, muted } from '../ui/Card';
import { Counter } from '../ui/Counter';
import { Caption } from '../ui/Text';

const TOP = 460;
const HEIGHT = 820;
const TOTAL = { from: 56, to: 86 };
const LEAVE = 135;

// Сцена 6: админка, «Зарплата → По сотрудникам»: суммы за месяц набегают, итог «К выплате».
const Payroll = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang);
  const land = glide(frame, fps, 0, 12);
  const leave = glide(frame, fps, LEAVE, 14);
  const corner = { x: CARD_RIGHT, y: TOP + HEIGHT };
  const dot = {
    x: HANDOFF.bottom.x + (corner.x - HANDOFF.bottom.x) * land + (HANDOFF.bottom.x - corner.x) * leave,
    y: HANDOFF.bottom.y + (corner.y - HANDOFF.bottom.y) * land + (HANDOFF.bottom.y - corner.y) * leave,
  };

  return (
    <AbsoluteFill style={{ color: colors.textLight }}>
      <Caption from={0} color={colors.textLight}>{texts.captions.payroll}</Caption>
      <Card top={TOP} height={HEIGHT} theme="light" from={4}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 32, color: muted('light') }}>
          <span>{texts.payroll.title} · {texts.payroll.byEmployees}</span>
          <span>{texts.payroll.month}</span>
        </div>
        {texts.names.map((name, i) => (
          <div key={name} style={{ display: 'flex', justifyContent: 'space-between', marginTop: i === 0 ? 44 : 30, fontSize: 44, fontWeight: 700, ...blurIn(frame, 10 + i * 8, 8, 24) }}>
            <span>{name}</span>
            <Counter from={14 + i * 8} to={50 + i * 8} value={data.monthByEmployee[i]} suffix={texts.currency} suffixStyle={{ fontSize: 30, color: muted('light') }} />
          </div>
        ))}
        <div style={{ height: 2, background: colors.greenTrack, margin: '44px 0 36px' }} />
        <div style={{ fontSize: 32, color: muted('light'), ...blurIn(frame, TOTAL.from - 6, 8) }}>{texts.payroll.toPay}</div>
        <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -4, marginTop: 20, ...blurIn(frame, TOTAL.from - 4, 8) }}>
          <Counter from={TOTAL.from} to={TOTAL.to} value={data.monthTotal} suffix={texts.currency} suffixStyle={{ fontSize: 44, color: muted('light') }} />
        </div>
      </Card>
      <Dot {...dot} size={36} />
    </AbsoluteFill>
  );
};

export const payroll: Scene = { id: 'payroll', Component: Payroll, theme: 'light', frames: 150, lastKeyframe: LEAVE + 14, dot: { in: HANDOFF.bottom, out: HANDOFF.bottom } };
