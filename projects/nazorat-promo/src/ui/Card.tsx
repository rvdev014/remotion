import type { CSSProperties, ReactNode } from 'react';
import { useCurrentFrame } from 'remotion';
import { colors } from '../brand';
import { CARD } from '../layout';
import { blurIn } from '../motion';

type Props = { top: number; height?: number; from?: number; theme: 'dark' | 'light'; children: ReactNode; style?: CSSProperties };

/** Карточка-макет экрана: тёмная как мини-апп, светлая как админка. */
export const Card = ({ top, height, from = 0, theme, children, style }: Props) => {
  const frame = useCurrentFrame();
  const look = theme === 'dark'
    ? { background: colors.surfaceDark, border: `2px solid ${colors.borderDark}`, color: colors.textDark }
    : { background: colors.surfaceLight, boxShadow: '0 20px 60px rgba(20,21,27,0.08)', color: colors.textLight };
  return (
    <div style={{ position: 'absolute', left: CARD.left, top, width: CARD.width, height, padding: 56, boxSizing: 'border-box', borderRadius: 40, ...look, ...blurIn(frame, from, 10, 30), ...style }}>
      {children}
    </div>
  );
};

export const muted = (theme: 'dark' | 'light') => (theme === 'dark' ? colors.mutedDark : colors.mutedLight);
