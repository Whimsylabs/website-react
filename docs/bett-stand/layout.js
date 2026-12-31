// Metres. The floor centre is the origin. Positive z faces the aisle.
export const shell = {w:3.5, d:2, h:2.5, frame:.04}
export const benches = [-1.025, 1.025].map(x => ({x,z:-.70,w:1.27,d:.46,h:1.10}))
export const cast = {x:1.38,z:.65,w:.56,d:.54,h:.79, screen:.51}
export const zone = {x:-1.00,z:.295,w:1.16,d:1.06}
export const poster = {w:.70,h:.86,y:1.61}
export const defaultAngle = 34
// A monitor's height and the gap under it, as fractions of its width, and the
// open lid of a laptop: its height, its lean in radians and how far its hinge
// is above the bench. stand.js builds both from these numbers.
export const monitorShape = {h:.565, base:.115}
export const laptopLid = {h:.225, lean:.216, lift:.02}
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
// The sheet on the front of a bench.
export const tableFront = {w:1.27, h:1.02}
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
// Every hidden zone of a page, in millimetres from its top left corner: what
// the furniture in front of that sheet hides. A zone marked `partly` is hidden
// from some places in the aisle only. Each page declares these zones, the
// export refuses words or a QR code in them, and posters.test.js checks that
// the page and this list agree, so moving a table here moves the zones too.
const mm = n => Math.round(n * 1000)
const topOf = sheet => sheet.y + sheet.h / 2
const below = (sheet, left, right, height, partly = false) => {
  const top = Math.max(0, mm(topOf(sheet) - height))
  return {left, top, width: right - left, height: mm(sheet.h) - top, partly}
}
// A table stands against a side wall if it reaches the frame on that side.
const against = (sheet, table) => sheet.side * table.x + table.w / 2 > shell.w / 2 - .15
function wallZones(sheet) {
  const tables = [...benches, cast].filter(table => against(sheet, table))
  const zones = tables.map(table => ({...coveredBy(sheet, table), partly: false}))
  if (!tables.includes(cast)) return zones
  // Someone far down the aisle looks level over the front table's screen, so
  // nothing above its top edge is ever hidden. Below it, the table and screen
  // hide more of the wall the further along the aisle the viewer stands, back
  // to the table that covers the wall anyway.
  const screenTop = cast.h + cast.screen * (monitorShape.base + monitorShape.h)
  const start = Math.max(0, ...zones.filter((zone, i) => tables[i] !== cast).map(zone => zone.left + zone.width))
  return [...zones, below(sheet, start, mm(sheet.w), screenTop, true)]
}
export const hiddenZones = {
  'wall-school': () => wallZones(sheets['wall-school']),
  'wall-safelab': () => wallZones(sheets['wall-safelab']),
  // The open laptops stand on the bench under this poster, lids leaning back.
  'poster-laptops': () => {
    const sheet = sheets['poster-laptops']
    const lidTop = benches[1].h + laptopLid.lift + laptopLid.h * Math.cos(laptopLid.lean)
    return [below(sheet, 0, mm(sheet.w), lidTop)]
  },
  // The front table stands before the right end of this table front. Seen
  // square on it hides that end from top to bottom, and more from the right.
  'drape-laptops': () => {
    const bench = benches[1], left = mm(cast.x - cast.w / 2 - (bench.x - bench.w / 2))
    return [{left, top: 0, width: mm(tableFront.w) - left, height: mm(tableFront.h), partly: true}]
  }
}
export function screenBounds(degrees) {
  const a = degrees * Math.PI / 180
  const x = Math.abs(Math.cos(a)), z = Math.abs(Math.sin(a))
  return {w:cast.screen*x + .038*z, d:cast.screen*z + .038*x}
}
