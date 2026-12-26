import {build} from 'esbuild'
import {readFile, mkdir, writeFile} from 'node:fs/promises'

const read = path => readFile(path, 'utf8')
const js = await build({
  entryPoints: ['viewer.js'], bundle: true, write: false, minify: true,
  loader: {'.png':'dataurl', '.jpg':'dataurl','.webp':'dataurl', '.svg':'dataurl'}
})
const css = await read('viewer.css')
const license = '<!-- Three.js\n' + await read('node_modules/three/LICENSE') + '-->'
const html = (await read('viewer.html'))
  .replace('/*skin*/', () => css)
  .replace('/*viewer*/', () => js.outputFiles[0].text.replaceAll('</script', '<\\/script'))
  .replace('<!--license-->', () => license)
await mkdir('preview', {recursive:true})
await writeFile('preview/index.html', html)
console.log('Open docs/bett-stand/preview/index.html offline')
