import test from 'node:test'
import assert from 'node:assert/strict'
import {shell, benches, cast, zone, poster, screenBounds} from './layout.js'
test('All four footprints fit inside the frame without overlap', () => {
  assert.equal(shell.w * shell.d, 7)
  const parts = [...benches, cast, zone]
  for (const [i,p] of parts.entries()) {
    assert.ok(Math.abs(p.x)+p.w/2 <= shell.w/2-shell.frame)
    assert.ok(Math.abs(p.z)+p.d/2 <= shell.d/2-shell.frame)
    for (const q of parts.slice(i+1)) {
      assert.ok(Math.abs(p.x-q.x) > (p.w+q.w)/2 || Math.abs(p.z-q.z) > (p.d+q.d)/2)
    }
  }
  assert.ok(benches[1].x-benches[0].x-benches[0].w > poster.w)
})
test('The angled screen stays over its table throughout the slider range', () => {
  for (let angle=-60;angle<=60;angle++) {
    const bounds = screenBounds(angle)
    assert.ok(bounds.w<cast.w && bounds.d<cast.d)
  }
})
