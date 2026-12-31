import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'

const port=Number(process.env.PORT || 4178)
const path='/bett/tour/'
const mime={html:'text/html; charset=utf-8',js:'text/javascript',webm:'video/webm',mp4:'video/mp4',webp:'image/webp',png:'image/png'}
createServer(async(req,res)=>{
  const url=new URL(req.url,'http://localhost').pathname
  if(url==='/'||url==='/bett/tour'){
    res.writeHead(302,{Location:path}).end()
    return
  }
  const shared=url==='/labs/titration/tour.mp4'
  const name=shared?'tour.mp4':url.slice(path.length)||'index.html'
  const type=mime[name.split('.').pop()]
  if((!shared&&!url.startsWith(path))||!type||!/^[\w-]+\.\w+$/.test(name)){
    res.writeHead(404).end()
    return
  }
  try{
    let body=await readFile(shared?'../../public/labs/titration/tour.mp4':'preview/site/bett/tour/'+name)
    res.setHeader('Content-Type',type)
    res.setHeader('Cache-Control','no-cache')
    res.setHeader('X-Robots-Tag','noindex')
    if(type.startsWith('text/')&&req.headers['accept-encoding']?.includes('gzip')){
      res.setHeader('Content-Encoding','gzip')
      body=gzipSync(body)
    }
    if(type.startsWith('video/')){
      res.setHeader('Accept-Ranges','bytes')
      const parts=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'')
      if(parts){
        const start=Number(parts[1]),end=Math.min(body.length-1,Number(parts[2]||Infinity))
        if(start>end){res.writeHead(416).end();return}
        res.statusCode=206
        res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+body.length)
        body=body.subarray(start,end+1)
      }
    }
    res.setHeader('Content-Length',body.length)
    res.end(body)
  }catch{res.writeHead(404).end('Build the tour first.')}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+path))
