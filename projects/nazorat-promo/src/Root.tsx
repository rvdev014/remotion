import { Composition } from 'remotion';
import { Promo, PROMO_FRAMES } from './Promo';
import { VIDEO } from './brand';
import './fonts';

export const Root = () => (
  <>
    <Composition id="Promo-ru" component={Promo} durationInFrames={PROMO_FRAMES} {...VIDEO} defaultProps={{ lang: 'ru' as const }} />
    <Composition id="Promo-uz" component={Promo} durationInFrames={PROMO_FRAMES} {...VIDEO} defaultProps={{ lang: 'uz' as const }} />
  </>
);
