import fs from 'node:fs'
import { Marked } from './vendor/marked.mjs'

export const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const plain = html => html.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&lt;','<').replaceAll('&gt;','>').trim()
const slug = s => s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const github = [
 ['debloat-android-adb','How to Remove Bloatware from Android Using ADB Without Root','Android','2026-12-30','app','Remove bloatware from Android without root. Find Google, Facebook and Realme packages and use ADB to disable, uninstall or restore preinstalled apps.'],
 ['any-vs-some','any vs some in Swift — From Payment Gateways to SwiftUI','Swift','2026-12-29','type','Compare any and some in Swift payment gateways, generic parameters and collections. See why SwiftUI accepts some View and AnyView for body but rejects any View.'],
 ['DI-vs-DIP','Dependency Injection vs Dependency Inversion in Swift','Architecture','2026-12-29','flow','See how checkout switches between Razorpay, Stripe and PayPal with dependency injection and a PaymentGateway protocol.'],
 ['POP-vs-OOP','Protocol-Oriented Programming vs Object-Oriented Programming in Swift','Architecture','2026-12-28','boxes','Compare POP vs OOP with FoodCart payments, UIKit analytics and bank accounts. Learn when a superclass is the better fit.'],
 ['Composition-vs-Inheritance','Composition vs Inheritance in Swift','Architecture','2026-12-28','graph','Compare delivery policies in FoodCart and reusable loading indicators in UIKit to decide when to subclass and when to compose.'],
 ['Concurrency/ClassActorStruct','Actor vs Class vs Struct in Swift','Concurrency','2026-09-30','cubes','Compare value semantics, isolation, and ownership to choose the right type for your model.'],
 ['Concurrency/Concurrency','Swift Concurrency: From Callbacks to Async/Await','Concurrency','2026-01-24','flow','Bridge an escaping callback to async code with a checked continuation, and handle failure safely.'],
 ['Migration/swift6-migration','Migrating to Swift 6','Swift','2025-09-12','six','A practical guide to strict concurrency, typed throws, ownership, and the compiler errors to look out for.'],
 ['OOPS-Concepts/OOPS-Concepts','Object-Oriented Programming in Swift','Swift','2025-09-05','boxes','Learn how classes, inheritance, and polymorphism work through Swift examples.'],
 ['MemoryManagement/MemoryManagement','Strong vs. Weak References in Swift','Swift','2025-08-27','memory','Follow an object’s lifetime and see how ARC handles reference cycles.'],
 ['UnitUITesting/UnitUITesting-Understanding','Performance Testing in iOS','Testing','2025-08-27','check','Measure time, memory, and resource use with XCTest to catch regressions.'],
 ['Design-Patterns-In-Swift','Design Patterns in Swift','Architecture','2025-08-19','layers','An illustrated index of creational, structural, and behavioral patterns with worked examples.'],
 ['Design-Patterns-In-Swift/Creational-Patterns','Creational Design Patterns','Architecture','2025-08-19','boxes','Explore six ways to construct objects, from abstract factories to singletons.'],
 ['Design-Patterns-In-Swift/Structural-Patterns','Structural Design Patterns','Architecture','2025-08-19','graph','Combine objects and interfaces using adapters, decorators, façades, and proxies.'],
 ['Design-Patterns-In-Swift/Behavioral-Patterns','Behavioral Design Patterns','Architecture','2025-08-19','flow','See how objects exchange messages and responsibilities, from commands to visitors.'],
 ['SOLID-Swift','SOLID Principles in Swift','Architecture','2025-08-19','cubes','Five design principles explained with concrete examples in Swift.'],
 ['OOPS-Concepts/POP-Conccepts','Protocol-Oriented Programming in Swift','Swift','2025-08-19','type','Use protocols, composition, and extensions to share behavior across Swift types.']
]
export const originals = github.map(([file,title,topic,date,art,summary])=>{
 const route=(topic==='Android'?'Android/':'iOS/')+file
 const raw=fs.readFileSync('content/github/'+route+'.md','utf8')
 return {route,title,topic,date,art,summary,categories:[topic],tags:[],body:raw.replace(/^# [^\n]*\n/,'').replace(/^\*\*SOLID principles with Swift\*\*/,'').trim()}
})
// Prefer the operation an article demonstrates to generic category artwork.
const subjectArt={LinkedList:'links',Recursion:'graph',BinarySearch:'search','Array-Strings':'array',String:'text',Math:'math',Sorting:'sort',StacksQueues:'layers',DynamicProgramming:'boxes'}
const operations=[
 [/peak|highest|lowest|min-max/,'peak'],
 [/matrix|grid|triangle/,'matrix'],
 [/reverse|rotat|rearrange|permutation|swap/,'swap'],
 [/stack/,'layers'],
 [/prime|divisor|gcd|sqrt|nth-root|armstrong|fibonacci|logarithm/,'math'],
 [/sum|add-.*number|product|frequency|count-|digits/,'sum'],
 [/sort-|sort$|stock/,'sort'],
 [/substring|characters|anagram|parenthes/,'text'],
 [/duplicate|missing|search-an-element|first-and-last/,'search'],
 [/subarray|sliding-window|position|subset/,'array'],
 [/pointer|node|hashset/,'graph']
]
function algorithmCover(name,categories){
 return operations.find(([pattern])=>pattern.test(name))?.[1] || categories.map(c=>subjectArt[c]).find(Boolean) || 'type'
}
export function read(folder) {
 return fs.readdirSync('content/'+folder).filter(f=>f.endsWith('.md')).map(f=>{
  const [,front,body]=fs.readFileSync('content/'+folder+'/'+f,'utf8').match(/^---\n(.*?)\n---\n(.*)$/s)
  const data=Object.fromEntries(front.split('\n').map(line=>{
   const i=line.indexOf(': ')
   return [line.slice(0,i),JSON.parse(line.slice(i+2))]
  }))
  const name=f.slice(0,-3)
  let topic='Swift', art='type'
  if(data.permalink.includes('/dsa/')){
   topic='Algorithms'
   art=algorithmCover(name,data.categories)
  } else if(/kotlin/.test(name)){topic='Kotlin';art='type'}
  else if(/uikit|uiscrollview|scrollview-constraints|uitableview/.test(name)){topic='UIKit';art='app'}
  else if(/swiftui|hide-tabbar/.test(name)){topic='SwiftUI';art=/text|font/.test(name)?'text':/list|stack|tabview/.test(name)?'layers':/check|radio/.test(name)?'check':'app'}
  else if(/solid-principles/.test(name)){topic='Architecture';art='cubes'}
  else if(/execution-time|datatask/.test(name)) art='flow'
  else if(/string|text|documentation/.test(name)) art='text'
  else if(/power-of-integer/.test(name)) art='math'
  else if(/save-struct|stored-properties/.test(name)) art='memory'
  else if(/network-api/.test(name)) art='links'
  return {...data,body,name,topic,art,route:folder==='pages'?name:'articles/'+name}
 }).filter(p=>p.status==='publish')
}

const keywords = new Set('func if case switch for where guard while in var let return import struct class public internal final static enum actor private fileprivate open override mutating nonmutating typealias init deinit async await try catch do throw throws rethrows default else true false break continue repeat nil get set protocol extension as is some any weak unowned self Self associatedtype defer lazy inout required convenience super nonisolated isolated consuming borrowing fun val when package interface suspend object'.split(' '))
function highlight(s,lang) {
 if(lang==='text'||lang==='bash') return esc(s)
 const regex=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|@\w+|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*/g
 let html='',end=0
 for (const m of s.matchAll(regex)){
   html+=esc(s.slice(end,m.index))
   const k=m[0], tok=k.startsWith('/')?'comment':k.startsWith('"')?'string':k.startsWith('@')?'attribute':/^\d/.test(k)?'number':keywords.has(k)?'key':/^[A-Z]/.test(k)?'type':s[m.index+k.length]==='('?'function':''
   html+=tok?'<span class="tok-'+tok+'">'+esc(k)+'</span>':esc(k)
   end=m.index+k.length
 }
 return html+esc(s.slice(end))
}
// Match fragment IDs exactly as linked in the original GitHub articles.
const aliases=new Map()
for(const page of originals){
 for(const m of page.body.matchAll(/https:\/\/janeshsutharios\.github\.io\/TechBlogs\/([^#)\s]+)#([^)\s]+)/g)){
   const set=aliases.get(m[1])||new Set()
   set.add(decodeURIComponent(m[2]))
   aliases.set(m[1],set)
 }
}
export function render(article,root,icon){
 const headings=[],seen=new Map()
 const renderer={
  code({text,lang}) {
   const app=lang?.startsWith('bash ')?lang.slice(5).trim():''
   const pkg=app && text.match(/^pm (?:uninstall -k|disable-user) --user "\$user_id" (com\.[\w.]+)$/)?.[1]
   const language=app?'bash':lang?.toLowerCase()||'text'
   const label=language==='swift'?'Swift':language==='kotlin'?'Kotlin':language==='bash'?'Shell':'Example'
   return `<div class="snippet"><div><span${pkg?` data-package="${esc(pkg)}"`:''}>${esc(app||label)}</span><button type="button" data-copy>${icon('copy')}<span>Copy</span></button></div><pre tabindex="0"><code class="language-${esc(language)}">${highlight(text,language)}</code></pre></div>\n`
  },
  heading({tokens,depth}) {
    const content=this.parser.parseInline(tokens)
    const text=plain(content).replace(/^[^a-zA-Z0-9@]+/,'')
    let id=slug(text)||'section'
    const count=seen.get(id)||0
    seen.set(id,count+1)
    if(count)id+='-'+count
    const level=Math.max(2,depth)
    if(text) headings.push({id,text,level})
    const legacy=[...(aliases.get(article.route)||[])].filter(key=>key!==id && slug(key).replaceAll('-','')===id.replaceAll('-',''))
    const anchors=legacy.map(key=>`<span class="legacy-anchor" id="${esc(key)}"></span>`).join('')
    return anchors+`<h${level} id="${id}">${content}</h${level}>\n`
  },
  image({href,text}) {
    if(!href.startsWith('../../docs/assets/media/')) throw Error('Unexpected media '+href)
    return `<img loading="lazy" src="${root+esc(href.slice(11))}" alt="${esc(plain(text))}">`
  },
  html({text}) {
    const disclosure=text.trim().match(/^<details><summary>([^<>\n]+)<\/summary>$/)
    if(disclosure)return `<details class="fold"><summary>${esc(disclosure[1])}</summary>\n`
    if(text.trim()==='</details>')return '</details>\n'
    if(/^<\/?(?:sub|sup|br|kbd)>$/i.test(text)) return text
    if(text==='<a id="template-method">')return '<span class="legacy-anchor" id="template-method"></span>'
    if(/^<\/a>/i.test(text))return ''
    return esc(text)
  },
  link({href,tokens}){
    let url=href.replaceAll('&amp;','&')
    const label=this.parser.parseInline(tokens)
    if(!url) return label
    if(url.startsWith('../wordpress/')) url=root+'articles/'+url.slice(13).replace(/\.md(?=#|$)/,'/index.html')
    else if(url.startsWith('../../docs/'))url=root+url.slice(11)
    else if(/^https?:\/\/(?:www\.)?janeshswift\.com\/?$/i.test(url))url=root+'index.html'
    else if(url.startsWith('https://janeshsutharios.github.io/TechBlogs/')){
      const [page,frag]=url.split('/TechBlogs/')[1].split('#')
      url=root+page+'/index.html'
      if(frag) {
       const normalized=slug(decodeURIComponent(frag)).replaceAll('-','')
       const found=originals.find(p=>p.route===page)?.headings?.find(h=>h.id.replaceAll('-','')===normalized)
       if(!found)throw Error('Missing pattern '+frag)
       url+='#'+found.id
      }
    } else if(!/^(https?:|mailto:|#)/i.test(url))return label
    return `<a href="${esc(url)}">${label}</a>`
  }
 }
 const parser=new Marked({renderer,gfm:true})
 const html=parser.parse(article.body).replaceAll('<table>','<div class="wide"><table>').replaceAll('</table>','</table></div>')
 article.headings=headings
 return html
}
