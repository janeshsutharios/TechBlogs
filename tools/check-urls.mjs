import { strict as assert } from 'node:assert'
import { fileURLToPath } from 'node:url'
import { handle } from '../preview.mjs'
import { originals, esc } from './content.mjs'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const live=process.argv.includes('--live')
const host=live?'https://janeshsutharios.github.io':'http://127.0.0.1:4173'
async function request(path) {
 if (live) {
   const response=await fetch(host+path,{redirect:'manual',signal:AbortSignal.timeout(15000)})
   return {status:response.status,location:response.headers.get('location'),body:await response.text()}
 }
 const response={}
 await handle({method:'GET',url:path,headers:{host:'127.0.0.1:4173'}},{
   writeHead(code,h){response.status=code;response.location=h.Location},
   end(data){response.body=String(data)}
 })
 return response
}
let tested=0
for(const {route,title} of originals){
 for(const suffix of ['', '.html', '/', '/index.html']){
  const start='/TechBlogs/'+route+suffix
  let p=start
  for(let redirects=0;redirects<5;redirects++){
    const r=await request(p)
    if([301,302,307,308].includes(r.status)){
      const dest=new URL(r.location,host+p)
      assert.equal(dest.origin,host)
      p=dest.pathname
      continue
    }
    assert.equal(r.status,200,start)
    assert.ok(r.body.includes('<h1>'+esc(title)+'</h1>'),start+' returned the wrong article')
    assert.ok(r.body.includes('rel="canonical" href="https://janeshsutharios.github.io/TechBlogs/'+route+'/"'),start)
    tested++
    break
  }
 }
 console.log('Checked',route)
}
assert.equal(tested,4*originals.length)
console.log('Passed',tested,live?'live':'local','article URL checks')
