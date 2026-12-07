import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { colors } from '../brand';
import { data, formatNumber, t } from '../copy';
import { Dot } from '../Dot';
import { CARD, CENTER_X, HANDOFF } from '../layout';
import { blurIn, glide } from '../motion';
import type { Lang, Scene } from '../timeline';
import { Card, muted } from '../ui/Card';
import { Counter } from '../ui/Counter';

const TOP = 400;
const Y = { hello: 56, sub: 120, label: 230, number: 290, button: 560, toast: 700 };
const COUNT = { from: 10, to: 40 };
const PRESS = 52;
const TOAST = 58;
const EXIT = 129; // влево к краю карточки, вверх вдоль края, затем вправо над карточкой
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Сцена 4: сотрудница записывает работу в мини-аппе — заказ, вид работы, количество, «Записать», «Записано: сумма».
const MiniApp = ({ lang }: { lang: Lang }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texts = t(lang);
  const press = interpolate(frame, [PRESS, PRESS + 4, PRESS + 10], [1, 0.95, 1], clamp);
  const dot = dotPosition(frame, fps);

  return (
    <AbsoluteFill style={{ color: colors.textDark }}>
      <Card top={TOP} height={880} theme="dark" style={{ padding: 0 }}>
        <div style={{ position: 'absolute', left: CARD.pad, top: Y.hello, fontSize: 44, fontWeight: 700 }}>{texts.app.hello} {texts.names[0]}</div>
        <div style={{ position: 'absolute', left: CARD.pad, top: Y.sub, fontSize: 32, color: muted('dark') }}>{texts.app.order} #{data.order} · {texts.operations[0]}</div>
        <div style={{ position: 'absolute', left: CARD.pad, top: Y.label, fontSize: 34, color: muted('dark'), ...blurIn(frame, 4, 8) }}>
          {texts.app.howMany} <span style={{ opacity: 0.7 }}>{texts.app.max.replace('{n}', formatNumber(data.maxBefore))}</span>
        </div>
        <div style={{ position: 'absolute', left: CARD.pad, top: Y.number, fontSize: 150, fontWeight: 800, lineHeight: 1, letterSpacing: -4, ...blurIn(frame, COUNT.from - 4, 8) }}>
          <Counter from={COUNT.from} to={COUNT.to} value={data.firstEntry.qty} suffix={texts.unit} suffixStyle={{ fontSize: 48, color: muted('dark') }} />
        </div>
        <div style={{ position: 'absolute', left: CARD.pad, right: CARD.pad, top: Y.button, height: 104, ...blurIn(frame, 0, 8, 24) }}>
          <div style={{ height: '100%', borderRadius: 24, background: colors.red, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 700, color: '#fff', transform: `scale(${press})` }}>
            {texts.app.record}
          </div>
        </div>
        <div style={{ position: 'absolute', left: CARD.pad, right: CARD.pad, top: Y.toast, height: 84, borderRadius: 24, background: colors.surfaceDarkRaised, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', fontSize: 36, fontWeight: 600, ...blurIn(frame, TOAST, 8, 20) }}>
          <span style={{ width: 44, height: 44, borderRadius: 22, background: colors.green, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>✓</span>
          {texts.app.recorded} {formatNumber(data.firstEntry.amount)} {texts.currency}
        </div>
      </Card>
      <Dot {...dot} />
    </AbsoluteFill>
  );
};

/** Точка: ярлык «Сколько?» → кнопка → галочка «Записано» → улетает вверх-вправо в следующую сцену. */
const dotPosition = (frame: number, fps: number) => {
  const stops = [
    HANDOFF.appLabel,
    { x: CENTER_X, y: TOP + Y.button + 52 },
    { x: CARD.left + CARD.pad + 46, y: TOP + Y.toast + 42 },
    { x: CARD.left, y: TOP + Y.toast + 42 },
    { x: CARD.left, y: HANDOFF.topRight.y },
    HANDOFF.topRight,
  ];
  const starts = [42, 60, EXIT, EXIT + 4, EXIT + 12];
  const lengths = [10, 10, 6, 12, 8];
  let { x, y } = stops[0];
  starts.forEach((start, i) => {
    const k = glide(frame, fps, start, lengths[i]);
    x += (stops[i + 1].x - stops[i].x) * k;
    y += (stops[i + 1].y - stops[i].y) * k;
  });
  const onButton = frame >= PRESS && frame < 60 ? 1 : 0;
  return { x, y, size: 28 + 16 * onButton };
};

export const miniApp: Scene = { id: 'miniApp', Component: MiniApp, theme: 'dark', frames: 150, lastKeyframe: EXIT + 20, dot: { in: HANDOFF.appLabel, out: HANDOFF.topRight } };
