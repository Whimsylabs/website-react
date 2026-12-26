import React from 'react';
import labels from './labFigureLabels.json';

// Return native elements so the blog index, static renderer and lazy-image
// traversal can all find the same photograph before hydration.
const assets = {
  probe: ["/images/blog-labs/probe.webp", 3144, 1759],
  manual: ["/images/blog-labs/manual.webp", 2362, 1714],
  coach: ["/images/blog-labs/coach.webp", 2000, 959],
  stocks: ["/images/blog-labs/stocks.webp", 1600, 900],
  log: ["/images/blog-labs/log.webp", 1222, 707],
  lamps: ["/images/blog-labs/lamps.webp", 1600, 1000],
  move: ["/images/blog-labs/move.webp", 1600, 1000],
  terminal: ["/images/blog-labs/terminal.webp", 1600, 1000],
  drops: ["/images/blog-labs/drops.webp", 1917, 473],
  quiz: ["/images/blog-labs/quiz.webp", 879, 651],
  goggles: ["/images/blog-labs/goggles.webp", 1520, 1120],
  practice: ["/images/blog-labs/practice.webp", 1520, 1120],
  sandbox: ["/images/blog-labs/sandbox.webp", 1520, 1120],
  trial: ["/images/blog-labs/trial.webp", 1520, 1120],
  record: ["/images/blog-labs/record.webp", 1520, 1120],
  bench: ["/images/blog-labs/bench.webp", 1280, 720],
  pink: ["/images/blog-labs/pink.webp", 1440, 1080],
  flasks: ["/images/blog-labs/flasks.webp", 1600, 900],
  quest: ["/images/blog-labs/quest.webp", 1600, 900],
  cat: ["/images/blog-labs/cat.webp", 633, 493],
  wire: ["/images/blog-labs/wire.webp", 1022, 649],
  tools: ["/images/blog-labs/tools.webp", 1600, 900],
  kidney: ["/labs/kidney/open.webp", 640, 564],
  scope: ["/labs/microscopy/preview.webp", 960, 720],
  displacement: ["/images/blog-labs/displacement.svg", 760, 600],
  custom: ["/images/custom.jpg", 1509, 1204],
  replay: ["/images/grading dashboard3.jpg", 881, 847],
};

export function labFigure(name, language) {
  const { alt, caption } = labels[name][language];
  const [src, width, height] = assets[name];
  return (
    <figure className={'lab-figure lab-figure--' + name}>
      <img src={src} width={width} height={height} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
