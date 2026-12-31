// Generated poster assets: QR codes, the line-drawing pattern and the SafeLab gauge.
// Run with `npm run posters:assets` from docs/bett-stand.
import {mkdir, writeFile} from 'node:fs/promises'
import {createCanvas, loadImage} from '@napi-rs/canvas'
import qr from 'qrcode'

const out = new URL('./generated/', import.meta.url)
await mkdir(out, {recursive: true})

// Short addresses keep the codes coarse enough to scan from across the stand.
const links = {
  schools: 'https://whimsylabs.ai/bett/',
  safelab: 'https://whimsylabs.ai/industrial/#pilot-enquiry',
  freelabs: 'https://whimsylabs.ai/free-virtual-labs/'
}
for (const [name, url] of Object.entries(links)) {
  const svg = await qr.toString(url, {type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: {dark: '#17124f', light: '#ffffff'}})
  await writeFile(new URL(`qr-${name}.svg`, out), svg)
}

// The site's lab doodles are a watermark with very low alpha. Lift the alpha and
// tint the lines lavender, so the file works as a plain background image. A CSS
// mask would let each poster pick a colour, but browsers refuse to load masks
// from file:// pages, which is how these pages are opened and exported.
const drawing = await loadImage(new URL('../../../public/images/Transbackground.png', import.meta.url))
const canvas = createCanvas(drawing.width, drawing.height)
const c = canvas.getContext('2d')
c.drawImage(drawing, 0, 0)
const pixels = c.getImageData(0, 0, canvas.width, canvas.height)
for (let i = 0; i < pixels.data.length; i += 4) {
  pixels.data.set([0xbe, 0x9c, 0xff], i)
  pixels.data[i + 3] = Math.min(255, pixels.data[i + 3] * 14)
}
c.putImageData(pixels, 0, 0)
await writeFile(new URL('doodle.png', out), canvas.toBuffer('image/png'))

// Pressure gauge from the earlier canvas artwork, redrawn as a vector.
const point = (r, turn) => [r * Math.cos(turn * Math.PI), r * Math.sin(turn * Math.PI)].map(n => n.toFixed(2)).join(' ')
const arc = (from, to, colour) => `<path d="M${point(131, from)} A131 131 0 0 1 ${point(131, to)}" stroke="${colour}"/>`
const ticks = Array.from({length: 11}, (_, k) => k - 5).map(i =>
  `<rect x="-4" y="-104" width="8" height="${i % 2 === 0 ? 22 : 13}" transform="rotate(${(i * .45 * 180 / Math.PI).toFixed(2)})"/>`).join('')
const gauge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -200 400 400">
<circle r="200" fill="#1d2046"/><circle r="181" fill="#e5ebff"/><circle r="163" fill="#fff"/>
<g fill="none" stroke-width="24">${arc(.77, 1.06, '#59c3ec')}${arc(1.14, 1.6, '#31ba9f')}${arc(1.68, 2.23, '#ff7068')}</g>
<g fill="#1d2046">${ticks}</g>
<g transform="rotate(26)"><path d="M-15 26 L0 -145 L15 26Z" fill="#1d2046"/></g>
<circle r="26" fill="#1d2046"/><circle r="10" fill="#fff"/></svg>`
await writeFile(new URL('gauge.svg', out), gauge)
// Glassware from the features page (src/Components/labGlassware.js): thick
// outlines with a coloured liquid inside. One file per vessel and outline colour.
const neck = 'M53.14,54.49c7.44-12.89,26.04-12.89,33.48,0l25.26,43.76,25.26,43.76c7.44,12.89-1.86,28.99-16.74,28.99h-50.53s-50.53,0-50.53,0c-14.88,0-24.18-16.11-16.74-28.99l25.26-43.76,25.26-43.76Z'
const vessels = {
  flask: {box: '-12 -8 164 190', liquid: [-6, 104, 158, 72], colours: ['#c4a6f7', '#7a50e6'],
    hollow: `<path d="${neck}"/><rect x="54.04" y="6" width="32" height="51"/>`,
    glass: `<path d="${neck}"/><path d="M54.04,6 L54.04,57 M86.04,6 L86.04,57"/>`,
    rim: [49.54, 90.54], bubbles: [[52, 150, 5], [84, 138, 3.5], [100, 160, 4.5], [66, 122, 2.5]]},
  tube: {box: '-6 -8 66 184', liquid: [11, 44, 32, 124], colours: ['#8adbfc', '#1cb4ff'],
    hollow: '<rect x="11" y="6" width="32" height="141"/><circle cx="27" cy="147" r="16"/>',
    glass: '<path d="M11,6 L11,147 M43,6 L43,147"/><path d="M11,147 a16,16 0 0 0 32,0"/>',
    rim: [6.5, 47.5], bubbles: [[22, 70, 4], [32, 98, 5], [24, 128, 3.5], [31, 146, 3]]},
  round: {box: '-12 -8 152 192', liquid: [-1, 96, 130, 80], colours: ['#fba8d8', '#ec469f'],
    hollow: '<rect x="49" y="6" width="32" height="51"/><circle cx="64" cy="108" r="64"/>',
    glass: '<circle cx="64" cy="108" r="64"/><path d="M49,6 L49,52 M81,6 L81,52"/>',
    rim: [44.5, 85.5], bubbles: [[44, 138, 5], [76, 150, 4], [92, 122, 3], [58, 116, 2.5]]},
  beaker: {box: '-6 -14 154 146', liquid: [11, 46, 121, 78], colours: ['#ffd98a', '#f7a41a'],
    hollow: '<rect x="11" y="1" width="121" height="119" rx="11.15"/>',
    glass: '<rect x="11" y="1" width="121" height="119" rx="11.15"/>',
    rim: [6.5, 135.5], bubbles: [[40, 96, 5], [72, 78, 3.5], [98, 100, 4.5], [86, 62, 2.5]]}
}
for (const [name, v] of Object.entries(vessels)) {
  for (const [tone, stroke] of [['white', '#ffffff'], ['ink', '#1f1968']]) {
    const [x, y, w, h] = v.liquid
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v.box}">
<defs><clipPath id="in">${v.hollow}</clipPath>
<linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v.colours[0]}"/><stop offset="1" stop-color="${v.colours[1]}"/></linearGradient></defs>
<g clip-path="url(#in)"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#fill)"/>
${v.bubbles.map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" opacity=".6"/>`).join('')}</g>
<g fill="none" stroke="${stroke}" stroke-width="9" stroke-linejoin="round">${v.glass}</g>
<line x1="${v.rim[0]}" y1="6.5" x2="${v.rim[1]}" y2="6.5" stroke="${stroke}" stroke-width="13" stroke-linecap="round"/></svg>`
    await writeFile(new URL(`${name}-${tone}.svg`, out), svg)
  }
}
console.log('Poster assets written to posters/generated')
