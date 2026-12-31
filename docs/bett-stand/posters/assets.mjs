// Generated poster assets: QR codes and the line-drawing pattern.
// Run with `npm run posters:assets` from docs/bett-stand.
import {mkdir, writeFile} from 'node:fs/promises'
import {createCanvas, loadImage} from '@napi-rs/canvas'
import qr from 'qrcode'
import {links} from './links.js'

const out = new URL('./generated/', import.meta.url)
await mkdir(out, {recursive: true})

// The codes carry the four modules of white margin the standard asks for, so
// a page can frame one tightly.
for (const [name, url] of Object.entries(links)) {
  const svg = await qr.toString(url, {type: 'svg', margin: 4, errorCorrectionLevel: 'M', color: {dark: '#17124f', light: '#ffffff'}})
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

console.log('Poster assets written to posters/generated')
