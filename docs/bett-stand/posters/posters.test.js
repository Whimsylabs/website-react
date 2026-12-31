import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {links} from './links.js'
import {sheets, hiddenZones} from '../layout.js'

const here = new URL('./', import.meta.url)
const read = path => readFileSync(new URL(path, here), 'utf8')
const hashOf = url => createHash('sha256').update(readFileSync(url)).digest('hex').slice(0, 16)
const shared = JSON.parse(read('sources.json'))
// export.py reads the same two properties to size the picture.
const size = /<body[^>]*style="--w:\s*(\d+)px;\s*--h:\s*(\d+)px"/
const pages = readdirSync(here).filter(name => name.endsWith('.html') && name !== 'index.html')
  .map(name => name.slice(0, -5))
const sizeOf = page => {
  const found = read(page + '.html').match(size)
  assert.ok(found, page + ' must give its size on <body> as style="--w:…px;--h:…px", one pixel per millimetre')
  return {w: Number(found[1]), h: Number(found[2])}
}
// Every hidden zone of a page, with the part of the stand that causes it.
const zonesOf = page => [...read(page + '.html').matchAll(/<i class="hidden-zone( partly)?"([^>]*)>/g)].map(([, partly, rest]) => {
  const box = rest.match(/^ style="left:(\d+)px;top:(\d+)px;width:(\d+)px;height:(\d+)px"$/)
  assert.ok(box, page + ' has a hidden zone that export.py cannot read: write left, top, width and height in px, in that order')
  const [left, top, width, height] = box.slice(1).map(Number)
  return {left, top, width, height, partly: Boolean(partly)}
})

test('Every QR code leads to a page of this site, and to a section of that page', () => {
  const build = read('../../../build.js')
  const map = build.slice(build.indexOf('const routeComponentMap = {'))
  const routes = Object.fromEntries([...map.slice(0, map.indexOf('\n}')).matchAll(/"(\/[a-z0-9-]*)":\s*"(\w+)"/g)].map(m => [m[1], m[2]]))
  const component = name => read(`../../../src/Components/${name}.js`)
  for (const address of Object.values(links)) {
    const url = new URL(address)
    assert.equal(url.origin, 'https://whimsylabs.ai')
    assert.match(url.pathname, /^\/[a-z0-9-]+\/$/, address + ' needs its closing slash, or it costs a redirect')
    const name = routes[url.pathname.slice(0, -1)]
    assert.ok(name, address + ' is not a route in build.js')
    if (!url.hash) continue
    // The section has to be on that page: in its component or one it imports.
    const page = component(name)
    const parts = [...page.matchAll(/from ['"]\.\/(\w+)['"]/g)].map(m => m[1]).filter(part => existsSync(new URL(`../../../src/Components/${part}.js`, here)))
    assert.ok([page, ...parts.map(component)].some(code => code.includes(`id="${url.hash.slice(1)}"`)),
      `${address}: the ${name} page has no section with that id`)
  }
})

test('A printed address is the one its QR code opens', () => {
  const pathOf = address => new URL(address).pathname.replaceAll('/', '')
  for (const page of pages) {
    const html = read(page + '.html').replace(/<!--[\s\S]*?-->|<style>[\s\S]*?<\/style>/g, '')
    const codes = [...html.matchAll(/<img src="generated\/qr-(\w+)\.svg" alt="([^"]*)">/g)]
    assert.equal(codes.length, (html.match(/qr-\w+\.svg/g) || []).length, page + ': write a QR code as <img src="generated/qr-NAME.svg" alt="ADDRESS">')
    for (const [, name, alt] of codes) assert.equal('https://' + alt, links[name], `${page}: the ${name} code is described as ${alt}`)
    // Words on the sheet, without the descriptions of its pictures.
    const printed = [...html.replace(/ alt="[^"]*"/g, '').matchAll(/whimsylabs\.ai\/([a-z0-9-]+)/g)].map(m => m[1])
    const opens = (codes.length ? codes.map(([, name]) => links[name]) : Object.values(links)).map(pathOf)
    for (const path of printed) assert.ok(opens.includes(path), `${page} prints whimsylabs.ai/${path}, which is not where its QR code leads`)
  }
})

test('Every sheet page is on the review board, in the README and loaded by the stand, at one size', () => {
  const board = read('index.html'), art = read('../art.js'), readme = read('../README.md')
  for (const page of pages) {
    const {w, h} = sizeOf(page)
    assert.match(board, new RegExp(`<figure style="--w:${w};--h:${h}">\\s*<div class="frame"><iframe src="${page}\\.html#zones"`),
      `${page} must be on posters/index.html in a figure of ${w} by ${h}`)
    assert.ok(readme.includes(`| \`${page}.html\` |`) && new RegExp(`\`${page}\\.html\` \\|[^\\n]*\\| ${w} × ${h} \\|`).test(readme),
      `${page} must be in the README table as ${w} × ${h}`)
    assert.ok(art.includes(`'./artwork/posters/${page}.webp'`), page + ' is not imported by art.js')
  }
  // The stand takes the wall sheets' sizes from layout.js.
  for (const [page, sheet] of Object.entries(sheets)) {
    assert.deepEqual(sizeOf(page), {w: Math.round(sheet.w * 1000), h: Math.round(sheet.h * 1000)}, page + ' and layout.js disagree on its size')
  }
})

test('Every exported picture was made from the page as it is now', () => {
  const made = JSON.parse(read('../artwork/posters/sheets.json'))
  assert.deepEqual(Object.keys(made), [...pages].sort(), 'run npm run posters: the exported sheets do not match the pages')
  for (const page of pages) {
    // The same recipe as fingerprint() in export.py: the page, the shared
    // sources and every picture the page draws from outside this folder.
    const pictures = [...new Set([...read(page + '.html').matchAll(/(?:src="|url\()(\.\.\/[^")]+)/g)].map(m => m[1]))].sort()
    const digest = createHash('sha256')
    for (const file of [page + '.html', ...shared, ...pictures]) {
      const bytes = readFileSync(new URL(file, here))
      digest.update(/\.(html|css|js|mjs|json|svg)$/.test(file) ? bytes.toString('utf8').replaceAll('\r\n', '\n') : bytes)
    }
    assert.equal(made[page].source, digest.digest('hex').slice(0, 16), page + ' or a picture on it changed after its last export: run npm run posters')
    assert.deepEqual({w: made[page].w, h: made[page].h}, sizeOf(page), page + ' was exported at another size')
    const exported = new URL(`../artwork/posters/${page}.webp`, here)
    assert.ok(existsSync(exported), page + ' has no exported picture')
    assert.equal(hashOf(exported), made[page].picture, page + '.webp is not the picture the last export made: run npm run posters')
    const published = new URL(`../../../public/bett-stand/${page}.webp`, here)
    assert.ok(existsSync(published) && hashOf(published) === made[page].picture,
      page + '.webp on the website is not the exported one: run npm run build:tour -- --site')
  }
})

test('Hidden zones lie on their sheet and match what the stand puts in front of it', () => {
  for (const page of pages) {
    const {w, h} = sizeOf(page), zones = zonesOf(page)
    if (zones.length) assert.ok(read(page + '.html').includes('<html lang="en-GB" id="zones">'), page + ' cannot show its hidden zones')
    for (const zone of zones) assert.ok(zone.left + zone.width <= w && zone.top + zone.height <= h, page + ' has a hidden zone that runs off the sheet')
    const byPlace = (a, b) => a.left - b.left || a.top - b.top
    assert.deepEqual(zones.sort(byPlace), (hiddenZones[page]?.() || []).sort(byPlace),
      page + ': the hidden zones no longer match what layout.js puts in front of this sheet')
  }
})
