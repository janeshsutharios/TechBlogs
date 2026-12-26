// Local-only preview of the Pages output. Source and backups are never served.
import http from 'node:http'
import { readFile,realpath,stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { spawn } from 'node:child_process'
const base=await realpath(fileURLToPath(new URL('./docs',import.meta.url)))
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.xml':'application/xml'}
const port=4173
const host='127.0.0.1'
const address='http://'+host+':'+port
export async function handle(req,res){
  function send(status,message,headers={}){
    res.writeHead(status,{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache',...headers})
    res.end(req.method==='HEAD'?undefined:message)
  }
  if(![host+':'+port,'localhost:'+port].includes(req.headers.host))return send(400,'Invalid host')
  if(!['GET','HEAD'].includes(req.method))return send(405,'Only GET and HEAD are supported')
  try{
    const u=new URL(req.url,address)
    if(u.origin!==address||u.pathname.startsWith('//'))return send(400,'Invalid path')
    if(u.pathname==='/')return send(302,'',{Location:'/TechBlogs/'+u.search})
    const name=decodeURIComponent(u.pathname.replace(/^\/TechBlogs(?=\/|$)/,''))
    if(name.split('/').some(s=>s.startsWith('.')))return send(404,'Not found')
    let file=path.resolve(base,'.'+(name||'/'))
    if(!file.startsWith(base+path.sep)&&file!==base)return send(404,'Not found')
    if((await stat(file)).isDirectory()){
      if(!u.pathname.endsWith('/'))return send(301,'',{Location:u.pathname+'/'+u.search})
      file=path.join(file,'index.html')
    }
    file=await realpath(file)
    const type=types[path.extname(file).toLowerCase()]
    if(!type||!file.startsWith(base+path.sep))return send(404,'Not found')
    const data=await readFile(file)
    send(200,data,{'Content-Type':type,'Content-Length':data.length})
  }catch{send(404,'Not found')}
}
if(path.resolve(process.argv[1]||'')===fileURLToPath(import.meta.url)){
  const server=http.createServer(handle)
  server.on('error',error=>{
    console.error(error.code==='EADDRINUSE'?'Port 4173 is in use. No running service was changed.':error.message)
    process.exitCode=1
  })
  server.listen(port,host,()=>{
    const url=address+'/TechBlogs/'
    console.log('\nJaneshSwift preview  '+url+'\nKeep this window open. Press Control+C to stop.\n')
    if(process.argv.includes('--open')&&process.platform==='darwin'){
      const child=spawn('/usr/bin/open',[url],{stdio:'ignore'})
      child.on('error',()=>console.log('Open '+url+' in your browser.'))
    }
  })
}
