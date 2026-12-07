import type { ComponentType } from 'react';

export type Lang = 'ru' | 'uz';
export type Point = { x: number; y: number };

/** Сцена ролика: компонент, длительность и где красная точка входит и выходит. */
export type Scene = {
  id: string;
  Component: ComponentType<{ lang: Lang }>;
  frames: number;
  /** Светлая (админка) или тёмная сцена — фон, шапка и нижний слой подстраиваются. */
  theme: 'dark' | 'light';
  /** Последний ключевой кадр анимации — должен укладываться в длительность. */
  lastKeyframe: number;
  dot: { in: Point; out: Point };
};

export type PlacedScene = Scene & { from: number };

/**
 * Раскладывает сцены по таймлайну и проверяет две ошибки, которые уже ловили в пилоте:
 * анимация длиннее сцены и точка «прыгает» на склейке (выход одной сцены ≠ вход следующей).
 */
export const placeScenes = (scenes: Scene[]): PlacedScene[] => {
  let from = 0;
  return scenes.map((scene, i) => {
    if (scene.lastKeyframe >= scene.frames) {
      throw new Error(`Сцена «${scene.id}»: ключевой кадр ${scene.lastKeyframe} не умещается в ${scene.frames} кадров`);
    }
    const next = scenes[i + 1];
    if (next && (next.dot.in.x !== scene.dot.out.x || next.dot.in.y !== scene.dot.out.y)) {
      throw new Error(`Точка прыгает на склейке «${scene.id}» → «${next.id}»`);
    }
    const placed = { ...scene, from };
    from += scene.frames;
    return placed;
  });
};

export const totalFrames = (scenes: Scene[]) => scenes.reduce((sum, s) => sum + s.frames, 0);
