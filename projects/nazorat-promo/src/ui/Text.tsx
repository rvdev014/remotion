import type { CSSProperties, ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { blurIn } from '../motion';

type Props = { from: number; children: ReactNode; style?: CSSProperties; step?: number };

/** Строка, вылетающая словами с размытием (как в референсе). `step` — задержка между словами. */
export const Words = ({ from, children, style, step = 5 }: Props) => {
  const frame = useCurrentFrame();
  const words = String(children).split(' ');
  return (
    <div style={{ textAlign: 'center', ...style }}>
      {words.map((word, i) => (
        <span key={i} style={{ display: 'inline-block', margin: '0 0.14em', ...blurIn(frame, from + i * step) }}>
          {word}
        </span>
      ))}
    </div>
  );
};

/** Блок целиком с размытием. */
export const Reveal = ({ from, children, style }: Props) => {
  const frame = useCurrentFrame();
  return <div style={{ ...blurIn(frame, from), ...style }}>{children}</div>;
};

/** Подпись сцены сверху: что именно показываем. */
export const Caption = ({ from, children, color }: { from: number; children: ReactNode; color: string }) => (
  <Reveal from={from} style={{ position: 'absolute', top: 340, width: '100%', textAlign: 'center', fontSize: 56, fontWeight: 700, color, letterSpacing: -1 }}>
    {children}
  </Reveal>
);
