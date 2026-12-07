import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { data, formatNumber, t } from '../copy';
import { Dot } from '../Dot';
import { CARD_RIGHT, HANDOFF } from '../layout';
import { blurIn, easeOut, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Card, muted } from '../ui/Card';
import { Progress } from '../ui/Progress';
import { Caption } from '../ui/Text';

const TOP = 460;
const LEAVE = 135;

// Сцена 7: админка, «Заказы»: по каждому видно, что сделано и сколько осталось.
const Orders = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang);
  const land = glide(frame, fps, 0, 12);
  const leave = glide(frame, fps, LEAVE, 14);
  const corner = { x: CARD_RIGHT, y: TOP };
  const dot = {
    x: HANDOFF.bottom.x + (corner.x - HANDOFF.bottom.x) * land + (HANDOFF.topRight.x - corner.x) * leave,
    y: HANDOFF.bottom.y + (corner.y - HANDOFF.bottom.y) * land + (HANDOFF.topRight.y - corner.y) * leave,
  };

  return (
    <AbsoluteFill style={{ color: colors.textLight }}>
      <Caption from={0} color={colors.textLight}>{texts.captions.orders}</Caption>
      <Card top={TOP} height={740} theme="light" from={4}>
        <div style={{ fontSize: 32, color: muted('light') }}>{texts.orders.title}</div>
        {data.orders.map((order, i) => {
          const value = easeOut(frame, 14 + i * 8, 50 + i * 8, 0, order.done / order.plan);
          return (
            <div key={order.number} style={{ marginTop: i === 0 ? 36 : 40, ...blurIn(frame, 8 + i * 8, 8, 24) }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 40, fontWeight: 700 }}>
                <span>#{order.number} · {texts.operations[order.op]}</span>
                {order.closed
                  ? <span style={{ fontSize: 28, fontWeight: 600, color: muted('light'), background: colors.greenTrack, borderRadius: 14, padding: '6px 18px' }}>{texts.orders.closed}</span>
                  : <span style={{ color: colors.green }}>{Math.round(value * 100)}%</span>}
              </div>
              <div style={{ fontSize: 30, color: muted('light'), marginTop: 6 }}>{formatNumber(Math.round(value * order.plan))} / {formatNumber(order.plan)} {texts.unit}</div>
              <div style={{ marginTop: 18 }}><Progress value={value} /></div>
            </div>
          );
        })}
      </Card>
      <Dot {...dot} size={36} />
    </AbsoluteFill>
  );
};

export const orders: Scene = { id: 'orders', Component: Orders, theme: 'light', frames: 150, lastKeyframe: LEAVE + 14, dot: { in: HANDOFF.bottom, out: HANDOFF.topRight } };
