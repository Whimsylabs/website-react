import { mountRenderer } from './labRenderer';
import { titrationScene } from './titrationScene';
import { turn } from './titrationModel';

// Each choice delivers a fixed dose. At 17 degrees the existing 80 ms
// frame cap allows at most one drop per frame, even on a slow laptop.
function createScene() {
  const lab = titrationScene();
  return {
    ...lab,
    advance(state, dt) {
      lab.advance(state, dt);
      if (state.reading >= state.target) {
        turn(state, 0);
        state.growing = 0;
      }
      if (state.mixed === state.target) state.swirling = false;
    }
  };
}

export function mountPreview(canvas, model, sync, fail) {
  return mountRenderer(canvas, createScene, model, sync, fail);
}
