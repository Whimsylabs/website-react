// Metres. The floor centre is the origin. Positive z faces the aisle.
export const shell = {w:3.5, d:2, h:2.5, frame:.04}
export const benches = [-1.025, 1.025].map(x => ({x,z:-.70,w:1.27,d:.46,h:1.10}))
export const cast = {x:1.38,z:.65,w:.56,d:.54,h:.79, screen:.51}
export const zone = {x:-1.00,z:.295,w:1.16,d:1.06}
export const poster = {w:.70,h:.86,y:1.61}
export const defaultAngle = 34
// The printed sheets of the split design, in metres. `x` is the centre along
// the wall and `y` the centre above the floor. Each page in posters/ is drawn
// at these sizes, one CSS pixel per millimetre (posters.test.js checks that).
// On a side wall x runs towards the viewer's right: on the left wall that is
// towards the back of the stand, on the right wall towards the aisle.
export const sheets = {
  'sign-screen': {w:1.30, h:.41, x:benches[0].x, y:2.085},
  'poster-laptops': {w:1.30, h:1.19, x:benches[1].x, y:1.695},
  'wall-school': {w:1.44, h:1.83, x:.085, y:1.29, side:-1},
  'wall-safelab': {w:1.80, h:1.93, x:-.038, y:1.325, side:1}
}
// The part of a side-wall sheet that a table standing against that wall
// covers, in millimetres from the sheet's top left corner. A page declares it
// as a hidden zone, and posters.test.js checks the two agree.
export function coveredBy(sheet, table) {
  const mm = n => Math.round(n * 1000)
  const near = sheet.side * table.z - table.d / 2, far = near + table.d
  const edge = sheet.x - sheet.w / 2
  const left = Math.max(0, mm(near - edge)), right = Math.min(mm(sheet.w), mm(far - edge))
  const top = mm(sheet.y + sheet.h / 2 - table.h)
  return {left, top, width: right - left, height: mm(sheet.h) - top}
}
export function screenBounds(degrees) {
  const a = degrees * Math.PI / 180
  const x = Math.abs(Math.cos(a)), z = Math.abs(Math.sin(a))
  return {w:cast.screen*x + .038*z, d:cast.screen*z + .038*x}
}
