import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { VIDEO } from './brand';
import { MUSIC, MUSIC_FADE, MUSIC_START_SECONDS, MUSIC_VOLUME } from './config';
import { FONT_FAMILY } from './fonts';
import { before } from './scenes/Before';
import { bot } from './scenes/Bot';
import { earnings } from './scenes/Earnings';
import { hook } from './scenes/Hook';
import { miniApp } from './scenes/MiniApp';
import { orders } from './scenes/Orders';
import { outro } from './scenes/Outro';
import { payroll } from './scenes/Payroll';
import { points } from './scenes/Points';
import { title } from './scenes/Title';
import { placeScenes, totalFrames, type Lang } from './timeline';
import { Backdrop } from './ui/Backdrop';
import { Header } from './ui/Header';

// Порядок сцен ролика (45 с = 1350 кадров). Сториборд с текстами и эффектами — SCRIPT.md в корне проекта.
export const SCENES = placeScenes([hook, before, title, miniApp, earnings, payroll, orders, bot, points, outro]);
export const PROMO_FRAMES = totalFrames(SCENES);
const OUTRO = SCENES[SCENES.length - 1];
const HEADER_IN = 70; // кадр хука, на котором появляется шапка с брендом

/** Сцена, идущая на глобальном кадре — для фона, шапки и нижнего слоя. */
const sceneAt = (frame: number) => SCENES.find((s) => frame >= s.from && frame < s.from + s.frames) ?? OUTRO;

/** Громкость музыки по кадрам: короткое появление в начале, затухание к концу ролика. */
const musicVolume = (frame: number) => {
  const fadeIn = MUSIC_FADE.in * VIDEO.fps;
  const fadeOut = MUSIC_FADE.out * VIDEO.fps;
  return MUSIC_VOLUME * interpolate(frame, [0, fadeIn, PROMO_FRAMES - fadeOut, PROMO_FRAMES], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export type PromoProps = { lang: Lang; music?: string | null };

/** `music` — имя файла в public/ (по умолчанию из config.ts), null — без звука. */
export const Promo = ({ lang, music = MUSIC }: PromoProps) => {
  const frame = useCurrentFrame();
  const theme = sceneAt(frame).theme;
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      {music && <Audio src={staticFile(music)} startFrom={Math.round(MUSIC_START_SECONDS * VIDEO.fps)} volume={musicVolume} />}
      <Backdrop frame={frame} theme={theme} />
      {SCENES.map(({ id, Component, from, frames }) => (
        <Sequence key={id} name={id} from={from} durationInFrames={frames}>
          <Component lang={lang} />
        </Sequence>
      ))}
      <Header frame={frame} from={HEADER_IN} hideFrom={OUTRO.from} />
    </AbsoluteFill>
  );
};
