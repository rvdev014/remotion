import type { CSSProperties } from 'react';
import { useCurrentFrame } from 'remotion';
import { formatNumber } from '../copy';
import { easeOut } from '../motion';

type Props = { from: number; to: number; value: number; suffix?: string; style?: CSSProperties; suffixStyle?: CSSProperties };

/** Число, набегающее от 0 до value между кадрами from и to; суффикс — единица или валюта. */
export const Counter = ({ from, to, value, suffix, style, suffixStyle }: Props) => {
  const frame = useCurrentFrame();
  const current = Math.round(easeOut(frame, from, to, 0, value));
  return (
    <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>
      {formatNumber(current)}
      {suffix && <span style={{ fontWeight: 500, ...suffixStyle }}> {suffix}</span>}
    </span>
  );
};
