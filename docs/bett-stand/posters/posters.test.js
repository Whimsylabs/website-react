import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, existsSync} from 'node:fs'
import {links} from './links.js'

const here = new URL('./', import.meta.url)
const read = path => readFileSync(new URL(path, here), 'utf8')
// export.py reads the same two properties to size the picture.
const size = /<body[^>]*style="--w:\s*(\d+)px;\s*--h:\s*(\d+)px"/
const pages = readdirSync(here).filter(name => name.endsWith('.html') && name !== 'index.html')
  .map(name => name.slice(0, -5))

test('Every QR code leads to a page and section that this site builds', () => {
  const build = read('../../../build.js')
  const routes = build.slice(build.indexOf('routeComponentMap'))
  const components = readdirSync(new URL('../../../src/Components/', here)).filter(name => name.endsWith('.js'))
    .map(name => read('../../../src/Components/' + name)).join('\n')
  for (const address of Object.values(links)) {
    const url = new URL(address)
    assert.equal(url.origin, 'https://whimsylabs.ai')
    assert.match(url.pathname, /^\/[a-z0-9-]+\/$/, address + ' needs its closing slash, or it costs a redirect')
    assert.ok(routes.includes(`"${url.pathname.slice(0, -1)}":`), address + ' is not a route in build.js')
    if (url.hash) assert.ok(components.includes(`id="${url.hash.slice(1)}"`), address + ' names a section no page has')
  }
})

test('Every sheet page is exported, shown on the review board and loaded by the stand', () => {
  assert.equal(pages.length, 8)
  const board = read('index.html'), art = read('../art.js')
  for (const page of pages) {
    const html = read(page + '.html')
    assert.match(html, size, page + ' must give its size on <body>, at one pixel per millimetre')
    assert.ok(existsSync(new URL(`../artwork/posters/${page}.webp`, here)), page + ' has no exported picture: run npm run posters')
    assert.ok(board.includes(`src="${page}.html#zones"`), page + ' is missing from posters/index.html')
    assert.ok(art.includes(`'./artwork/posters/${page}.webp'`), page + ' is not imported by art.js')
  }
})

test('A hidden zone lies on its sheet and the page can show it', () => {
  for (const page of pages) {
    const html = read(page + '.html')
    const [, w, h] = html.match(size).map(Number)
    const zones = [...html.matchAll(/class="hidden-zone" style="left:(\d+)px;top:(\d+)px;width:(\d+)px;height:(\d+)px"/g)]
    assert.equal(zones.length, (html.match(/class="hidden-zone"/g) || []).length, page + ' has a hidden zone the export cannot read')
    if (zones.length) assert.ok(html.includes('<html lang="en-GB" id="zones">'), page + ' cannot show its hidden zones')
    for (const [, left, top, width, height] of zones.map(zone => zone.map(Number))) {
      assert.ok(left + width <= w && top + height <= h, page + ' has a hidden zone that runs off the sheet')
    }
  }
})
