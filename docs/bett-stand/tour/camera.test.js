import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraPath,scrollPose} from './camera.js'

test('direct jumps tween the two views without following intervening chapters',()=>{
  for(const small of [true,false]){
    for(const [a,b] of [[0,5],[6,1],[1.6,4],[4,0]]){
      const path=cameraPath()
      const start=path.sample(a,small,false,0)
      const end=scrollPose(b,small,false)
      assert.deepEqual(path.sample(b,small,false,100,true),start)
      const halfway=path.sample(b,small,false,420)
      halfway.forEach((value,i)=>assert.ok(Math.abs(value-(start[i]+end[i])/2)<1e-8))
      assert.deepEqual(path.sample(b,small,false,740),end)
      assert.equal(path.moving,false)
    }
  }
})

test('a second click starts at the last rendered view and manual scrolling resumes',()=>{
  const path=cameraPath()
  path.sample(0,false,false,0)
  path.sample(5,false,false,10,true)
  const halfway=path.sample(5,false,false,330)
  assert.deepEqual(path.sample(2,false,false,340,true),halfway)
  assert.deepEqual(path.sample(2.4,false,false,980),scrollPose(2.4,false,false))
  assert.deepEqual(path.sample(2.6,false,false,995),scrollPose(2.6,false,false))
})

test('reduced motion or pausing a flight snaps to the requested stop',()=>{
  const path=cameraPath()
  path.sample(1,false,false,0)
  path.sample(6,false,false,10,true)
  assert.deepEqual(path.sample(6,false,true,20),scrollPose(6,false,true))
  assert.deepEqual(path.sample(2,false,true,30,true),scrollPose(2,false,true))
  assert.equal(path.moving,false)
})
