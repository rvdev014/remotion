import { colors } from '../brand';

/** Полоса готовности: зелёная на сером, без красного (статусы не красим). */
export const Progress = ({ value, height = 24 }: { value: number; height?: number }) => (
  <div style={{ height, borderRadius: height / 2, background: colors.greenTrack, overflow: 'hidden' }}>
    <div style={{ width: `${Math.min(1, value) * 100}%`, height: '100%', borderRadius: height / 2, background: colors.green }} />
  </div>
);
