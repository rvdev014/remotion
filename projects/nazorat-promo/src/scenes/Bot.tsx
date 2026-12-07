import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { data, formatNumber, t } from '../copy';
import { Dot } from '../Dot';
import { CARD_RIGHT, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Card, muted } from '../ui/Card';
import { Caption } from '../ui/Text';

const TOP = 460;
const HEIGHT = 660;
const DOWN = 126;
const LEAVE = 136;
const CORNER = { x: CARD_RIGHT, y: TOP };

/** Строки сводки в формате AdminSummary: итог дня, по сотрудникам, заказы в работе. */
const summaryLines = (lang: Lang) => {
  const texts = t(lang);
  const first = data.orders[0];
  return [
    texts.bot.today.replace('{amount}', formatNumber(data.todayTotal)).replace('{n}', String(data.todayCount)),
    ...texts.names.map((name, i) => `• ${name} — ${formatNumber(data.todayByEmployee[i].amount)} ${texts.currency} (${data.todayByEmployee[i].qty} ${texts.unit})`),
    '',
    texts.bot.inWork,
    `• #${first.number} — ${texts.operations[first.op].toLowerCase()} ${formatNumber(first.done)}/${formatNumber(first.plan)}`,
  ];
};

// Сцена 8: бот присылает руководителю сводку за день.
const Bot = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang);
  const land = glide(frame, fps, 0, 12);
  const down = glide(frame, fps, DOWN, 10);
  const leave = glide(frame, fps, LEAVE, 12);
  const dot = {
    x: HANDOFF.topRight.x + (CORNER.x - HANDOFF.topRight.x) * land + (HANDOFF.bottom.x - CORNER.x) * leave,
    y: HANDOFF.topRight.y + (CORNER.y - HANDOFF.topRight.y) * land + HEIGHT * down + (HANDOFF.bottom.y - CORNER.y - HEIGHT) * leave,
  };

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Caption from={0} color={colors.textDark}>{texts.captions.bot}</Caption>
      <Card top={TOP} height={HEIGHT} theme="dark" from={4} style={{ borderRadius: '40px 40px 40px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 40, fontWeight: 700 }}>
          <Img src={staticFile('logo-mark.png')} style={{ width: 56, height: 56 }} />
          <span>{texts.bot.name}</span>
          <span style={{ fontSize: 30, fontWeight: 500, color: muted('dark') }}>{texts.bot.role}</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 36, lineHeight: '58px' }}>
          {summaryLines(lang).map((line, i) => (
            <div key={i} style={{ minHeight: 58, ...blurIn(frame, 12 + i * 6, 8, 20) }}>{line}</div>
          ))}
        </div>
      </Card>
      <Dot {...dot} size={36} />
    </AbsoluteFill>
  );
};

export const bot: Scene = { id: 'bot', Component: Bot, theme: 'dark', frames: 150, lastKeyframe: LEAVE + 12, dot: { in: HANDOFF.topRight, out: HANDOFF.bottom } };
