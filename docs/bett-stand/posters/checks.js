// Faults in a sheet that would otherwise only show up on the printed stand.
// export.py runs this in each page before it takes the picture, and stops if
// it returns anything. It returns a list of short sentences.
async () => {
  const faults = []
  const tolerance = 2
  await document.fonts.ready
  // A font that failed to load is replaced without any error on the page.
  for (const face of document.fonts) if (face.status === 'error') faults.push('font did not load: ' + face.family + ' ' + face.weight)
  if (![...document.fonts].some(face => face.status === 'loaded')) faults.push('no web font loaded')
  for (const img of document.images) if (!img.complete || !img.naturalWidth) faults.push('picture did not load: ' + img.getAttribute('src'))
  // Pictures set as CSS backgrounds, on elements and on their ::before.
  const backgrounds = new Set()
  for (const e of document.querySelectorAll('*')) for (const pseudo of [null, '::before']) {
    for (const [, url] of getComputedStyle(e, pseudo).backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)) backgrounds.add(url)
  }
  await Promise.all([...backgrounds].map(url => new Promise(done => {
    const img = new Image()
    img.onload = done
    img.onerror = () => { faults.push('background did not load: ' + url.split('/').pop()); done() }
    img.src = url
  })))

  const loaded = new Set([...document.fonts].filter(face => face.status === 'loaded').map(face => face.family.replace(/["']/g, '')))
  // Every line of words, wherever it is written: the boxes of the text itself,
  // not of the element around it, which can be wider or narrower than its words.
  const marks = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node; (node = walker.nextNode());) {
    const e = node.parentElement
    if (!node.data.trim() || e.closest('.hidden-zone, script, style, svg')) continue
    // A misspelt family is replaced by a system font without any error.
    const family = getComputedStyle(e).fontFamily.split(',')[0].trim().replace(/["']/g, '')
    if (!loaded.has(family)) faults.push('words in a font that is not one of ours (' + family + '): ' + node.data.trim().slice(0, 40))
    const range = document.createRange()
    range.selectNodeContents(node)
    for (const r of range.getClientRects()) if (r.width && r.height) marks.push({r, e, what: 'words', name: node.data.trim().slice(0, 40)})
  }
  // QR codes, by the file they show and not by a class a page may forget.
  for (const e of document.querySelectorAll('img[src*="qr-"]')) {
    marks.push({r: e.getBoundingClientRect(), e, what: 'QR code', name: (e.getAttribute('src') || 'code').split('/').pop()})
  }
  const outside = (r, b, [above, under]) => r.left < b.left - tolerance || r.right > b.right + tolerance ||
    r.top < b.top - above || r.bottom > b.bottom + under
  for (const {r, e, what, name} of marks) {
    // A line's box is taller than its letters: about a fifth of it is empty
    // above the capitals, but under the tails of g and y there is very little.
    const slack = what === 'words' ? [r.height * .2, r.height * .08] : [tolerance, tolerance]
    if (outside(r, {left: 0, top: 0, right: innerWidth, bottom: innerHeight}, slack)) faults.push(what + ' off the sheet: ' + name)
    // Cut off by its own element or by any card or panel around it that clips.
    for (let box = e; box && box !== document.body; box = box.parentElement) {
      const style = getComputedStyle(box)
      if (style.overflowX === 'visible' && style.overflowY === 'visible') continue
      if (outside(r, box.getBoundingClientRect(), slack)) faults.push(what + ' cut off by a box: ' + name)
    }
  }
  // Hidden zones are not drawn in an export, so read where the page puts them.
  // Nothing may be read in a zone that is never seen. A zone that is hidden
  // from part of the aisle may hold words, but never the only way to respond.
  for (const zone of document.querySelectorAll('.hidden-zone')) {
    const z = Object.fromEntries(['left', 'top', 'width', 'height'].map(k => [k, parseFloat(zone.style[k])]))
    const partly = zone.classList.contains('partly')
    for (const {r, what, name} of marks) {
      if (partly && what === 'words') continue
      const across = Math.min(r.right, z.left + z.width) - Math.max(r.left, z.left)
      const down = Math.min(r.bottom, z.top + z.height) - Math.max(r.top, z.top)
      if (across > tolerance && down > tolerance) faults.push(what + ' hidden on the stand (' + zone.textContent.trim() + '): ' + name)
    }
  }
  return [...new Set(faults)]
}
