import { Img, interpolate, staticFile } from 'remotion';
import { blurIn } from '../motion';

const SIZE = 170;
const CENTER_Y = 190; // плитка 105–275, выше полосы y 282–318, по которой летает точка между сценами

/** Глянцевая плитка логотипа с красной тенью, как `.auth-logo` на странице входа. */
export const LogoTile = ({ size }: { size: number }) => (
  <Img src={staticFile('logo-tile.png')} style={{ width: size, height: size, filter: 'drop-shadow(0 18px 40px rgba(255,59,71,0.35))' }} />
);

// Постоянная шапка: крупная плитка логотипа вверху каждой сцены. Появляется в хуке, гаснет на финале, где логотип ещё крупнее.
export const Header = ({ frame, from, hideFrom }: { frame: number; from: number; hideFrom: number }) => {
  const show = blurIn(frame, from, 12, 20);
  const hide = interpolate(frame, [hideFrom, hideFrom + 10], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <div style={{ position: 'absolute', top: CENTER_Y - SIZE / 2, width: '100%', display: 'flex', justifyContent: 'center', ...show, opacity: show.opacity * hide }}>
      <LogoTile size={SIZE} />
    </div>
  );
};
