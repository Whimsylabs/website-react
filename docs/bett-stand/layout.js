// Metres. The floor centre is the origin. Positive z faces the aisle.
export const shell = {w:3.5, d:2, h:2.5, frame:.04}
export const benches = [-1.025, 1.025].map(x => ({x,z:-.70,w:1.27,d:.46,h:1.10}))
export const cast = {x:1.38,z:.65,w:.56,d:.54,h:.79, screen:.51}
export const zone = {x:-1.00,z:.295,w:1.16,d:1.06}
export const poster = {w:.70,h:.86,y:1.61}
export const defaultAngle = 34
export function screenBounds(degrees) {
  const a = degrees * Math.PI / 180
  const x = Math.abs(Math.cos(a)), z = Math.abs(Math.sin(a))
  return {w:cast.screen*x + .038*z, d:cast.screen*z + .038*x}
}
