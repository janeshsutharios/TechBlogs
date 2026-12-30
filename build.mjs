import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import { originals,read,render,esc,plain } from './tools/content.mjs'
import { icon } from './tools/icons.mjs'
import { artwork,cover } from './tools/art.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const origin='https://janeshsutharios.github.io/TechBlogs/'
const published=read('wordpress'), pages=read('pages')
const solid=published.find(a=>a.name==='solid-principles-in-swift')
const articles=[...originals,...published.filter(a=>a!==solid)].sort((a,b)=>b.date.localeCompare(a.date))
const topics=['Algorithms','Swift','SwiftUI','UIKit','Concurrency','Architecture','Testing','Kotlin','Android']
// Keep the topic key stable for bookmarked links.
const topicLabel=t=>t==='Algorithms'?'DSA':t
const subjects={'Array-Strings':'Arrays','BinarySearch':'Binary Search','DynamicProgramming':'Dynamic Programming','LinkedList':'Linked Lists','StacksQueues':'Stacks & Queues','String':'Strings','Sorting':'Sorting','Math':'Math','Recursion':'Recursion'}
for (const a of articles){
 a.subjects=a.topic==='Algorithms'?a.categories.map(c=>subjects[c]).filter(Boolean):[]
 if(a.topic==='Algorithms'&&!a.subjects.length)a.subjects.push('General')
}
const subjectsInUse=[...new Set(articles.flatMap(a=>a.subjects))].sort()
const routeToRoot=route=>route?'../'.repeat(route.split('/').length):''
const listurl=(root,topic)=>root+'index.html?topic='+encodeURIComponent(topic)+'#articles'
const link=(root,a)=>root+a.route+'/index.html'
const homeDesc='Practical Swift and SwiftUI tutorials, iOS architecture, and algorithms with working code examples by Janesh Suthar.'
const sitemap=new Set()
function write(file,content){
 const output=path.join('docs',file)
 fs.mkdirSync(path.dirname(output),{recursive:true})
 fs.writeFileSync(output,content)
}
for(const name of ['style.css','site.js','stack.svg','hammer.png'])write('assets/'+name,fs.readFileSync('theme/'+name))
for(const id of Object.keys(artwork))write('assets/'+id+'.svg',cover(id))
write('.nojekyll','')
const fmt=d=>new Intl.DateTimeFormat('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(d))
const metric=a=>`<time datetime="${a.date}">${fmt(a.date)}</time><span class="sep">·</span><span>${a.minutes} min read</span>`
const label=a=>`<span class="tag t-${a.topic}">${esc(a.subjects[0]||a.topic)}</span>`
const save=a=>`<button type="button" class="save" data-save="${a.route}" aria-label="Save article" title="Save article" aria-pressed="false">${icon('saved')}</button>`
const brand=root=>`<a class="brand" href="${root}index.html"><img src="${root}assets/hammer.png" alt="" width="37" height="37"><span>Janesh<span>Swift</span></span></a>`
const pageTitle='Swift & iOS Field Notes'
function shell(route,title,body,{tab='Articles',description=homeDesc,article=null}={}){
 const root=routeToRoot(route)
 const canonical=origin+(route?route+'/':'')
 if(sitemap.has(canonical))throw Error('Duplicate route '+route)
 sitemap.add(canonical)
 const fullTitle=esc(title+' — JaneshSwift')
 const nav=[['Articles','index.html#articles'],['Topics','topics/index.html'],['About','about-us/index.html']]
 const schema=article?{ '@context':'https://schema.org', '@type':'TechArticle', headline:article.title, author:{'@type':'Person',name:'Janesh Suthar'},datePublished:article.date, url:canonical, description }:null
 // The shared Tag Manager container already includes GA4 destination G-06TGJC94W3.
 write((route?route+'/':'')+'index.html',`<!doctype html>
<html lang="en" data-root="${root}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K2PPKPT3"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<title>${fullTitle}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}"><meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="${article?'article':'website'}"><meta property="og:url" content="${canonical}">
<link rel="icon" href="${root}assets/hammer.png" type="image/png">
<link rel="apple-touch-icon" href="${root}assets/hammer.png">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('js-theme')||'light'}catch{}</script>
<link rel="stylesheet" href="${root}assets/style.css">
${schema?'<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>':''}
<script src="${root}assets/catalog.js" defer></script><script src="${root}assets/site.js" defer></script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="wrap topbar">
${brand(root)}
<nav id="nav" aria-label="Main">${nav.map(([name,href])=>`<a ${name===tab?'aria-current="page" ':''}href="${root+href}">${name}</a>`).join('')}</nav>
<div class="actions">
<button class="search" type="button" data-search aria-label="Search articles">${icon('search')}<span>Search articles</span><kbd>⌘ K</kbd></button>
<a class="square saved-nav" href="${root}index.html?saved=1#articles" aria-label="Saved articles" title="Saved articles">${icon('saved')}</a>
<button class="square mode" type="button" aria-label="Switch theme" title="Switch theme">${icon('moon')}${icon('sun')}</button>
<button class="square mobile-menu" type="button" aria-label="Navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}</button></div></div></header>
<main id="main">${body}</main>
<footer class="wrap footer"><div>${brand(root)}<small>© Janesh Suthar</small></div><nav aria-label="Footer"><a href="${root}about-us/index.html">About</a><a href="${root}contact-us/index.html">Contact</a><a href="${root}privacy-policy/index.html">Privacy</a><a href="${root}terms-conditions/index.html">Terms &amp; credits</a><a href="${root}sitemap/index.html">Sitemap</a><a href="https://github.com/janeshsutharios/TechBlogs">GitHub ${icon('up')}</a></nav>
<small class="credits">JaneshSwift is an independent educational blog. Third-party material belongs to its respective owners.<br>JaneshSwift is unaffiliated with Apple Inc. Swift, SwiftUI and Xcode are trademarks of Apple Inc.</small></footer>
<dialog aria-label="Search articles" id="finder"><div class="field">${icon('search')}<input type="search" autocomplete="off" spellcheck="false" id="query" placeholder="Search titles, topics, and code…" aria-label="Search titles, topics, and code"><button type="button" aria-label="Close search" class="square" data-close>${icon('close')}</button></div><div id="found" role="status"></div><div id="results"></div></dialog>
<div role="status" id="toast"></div></body></html>`)
}
function card(a,root='',lazy=true){
 return `<article class="card" data-id="${a.route}"><div class="cover"><img alt="" width="384" height="160" ${lazy?'loading="lazy" ':''}src="${root}assets/${a.art}.svg"></div>
<div class="info"><div class="row">${label(a)}<span>${icon('clock')} ${a.minutes} min read</span></div>
<h3><a href="${link(root,a)}">${esc(a.title)}</a></h3>
<div class="date"><time datetime="${a.date}">${fmt(a.date)}</time>${icon('arrow')}</div></div>${save(a)}</article>`
}
function related(a){
 const picks=articles.filter(b=>b!==a&&b.topic===a.topic)
 const similar=picks.sort((x,y)=>Number(y.categories.some(c=>a.categories.includes(c)))-Number(x.categories.some(c=>a.categories.includes(c))))
 return [...new Set([...similar,...articles.filter(b=>a!==b)])].slice(0,3)
}
// Render the pattern chapters before resolving the table's fragment links.
for (const a of [...articles,solid].reverse()) {
 const root=routeToRoot(a.route)
 a.html=render(a,root,icon)
 const clean=plain(a.html.replace(/<div class="snippet">.*?<\/pre><\/div>/gs,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ')
 a.summary ||= clean.length>55?clean.slice(0,155).replace(/\s+\S*$/,'')+(clean.length>155?'…':''):a.title+' — '+a.topic+' examples by Janesh Suthar.'
 // Estimate the main reading path without optional reference sections.
 const readingText=a.body.replace(/<details><summary>[\s\S]*?<\/details>/g,'')
 a.minutes=Math.max(1,Math.ceil(readingText.split(/\s+/).length/200+(readingText.match(/\n/g)||[]).length/50))
}
const catalog=articles.map(a=>({
 id:a.route,title:a.title,topic:a.topic,topicLabel:topicLabel(a.topic),date:a.date,minutes:a.minutes,art:a.art,subjects:a.subjects,
 keywords:[...new Set([...a.tags,...a.categories,...a.subjects,a.topic==='Algorithms'?'DSA algorithms data structures':'',a.summary,...a.headings.map(h=>h.text),...(a.body.match(/\b(?:func|struct|class|protocol|enum|actor|extension)\s+\w+/g)||[]),...Array.from(a.body.matchAll(/`([^`\n]{2,36})`/g),m=>m[1]),...(a.body.match(/\b[a-zA-Z]+[A-Z][a-zA-Z0-9]+\b/g)||[])])].join(' ')
}))
write('assets/catalog.js','window.articles='+JSON.stringify(catalog).replaceAll('<','\\u003c')+';\n')
function reader(a){
 const root=routeToRoot(a.route)
 let html=a.html
 if(a.route==='iOS/SOLID-Swift'){
   html+=`<details class="original" id="original"><summary>Earlier version · ${fmt(solid.date)}</summary>${solid.html.replaceAll(' id="',' id="original-')}</details>`
 }
 let toc=a.headings
 if(toc.length>14)toc=toc.filter(h=>h.level===Math.min(...toc.map(t=>t.level)))
 const side=toc.length<2?'':`<div class="side"><h2>On this page</h2>${toc.map(h=>`<a href="#${h.id}">${esc(h.text)}</a>`).join('')}<a class="to-top" href="#main">${icon('top')}Back to top</a></div>`
 shell(a.route,a.title,`<div class="reading ${side?'':'solo'}"><article>
 <a class="back" href="${root}index.html#articles">${icon('back')} All articles</a>
 <div class="meta"><a href="${listurl(root,a.topic)}">${label(a)}</a>${metric(a)}${save(a)}</div>
 <h1>${esc(a.title)}</h1><div class="prose">${html}</div>
 </article>${side}</div>
 <section class="wrap related"><h2>Keep reading</h2><div class="cards">${related(a).map(b=>card(b,root)).join('')}</div></section>`,{description:a.summary,article:a})
}
// Keep old Pages links usable without JS. A sibling .html URL is
// one directory closer to the project root than the canonical index.
function legacyPages(){
 for(const article of originals){
  const name=article.route+'/index.html'
  const page=fs.readFileSync(path.join('docs',name),'utf8')
  write(article.route+'.html',page.replace(/(data-root|href|src)="\.\.\//g,'$1="'))
 }
}
articles.forEach(reader)
legacyPages()
// Keep both URLs from the original phone-specific guide working.
const adbGuide='Android/debloat-android-adb/'
for (const file of ['Android/realme-3-adb/index.html','Android/realme-3-adb.html']){
 const target=origin+adbGuide
 write(file,`<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Android ADB guide moved</title><link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><a href="${'../'.repeat(file.split('/').length-1)+adbGuide}index.html">Read the Android ADB guide</a></body></html>`)
}
function home(){
 shell('',pageTitle,`<section class="wrap hero">
 <div><div class="eyebrow">By Janesh Suthar</div><h1>Swift &amp; iOS<br><em>Field Notes.</em></h1>
 <p>Hands-on tutorials, design patterns, and algorithms for iOS developers.</p></div>
 <img class="diagram" src="assets/stack.svg?v=lake-1" width="620" height="330" alt="A sailboat on an alpine lake at sunset"></section>
 <section class="wrap archive" id="articles">
 <div class="toolbar"><h2><span id="heading">All articles</span> <span id="count" aria-live="polite">${articles.length}</span></h2>
 <div class="controls"><label class="sort">${icon('sort')}<select id="order" aria-label="Sort articles"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="short">Shortest first</option><option value="az">Title A–Z</option></select>${icon('down')}</label>
 <div class="view"><button data-view="grid" title="Grid view" aria-label="Grid view" aria-pressed="true">${icon('grid')}</button><button data-view="list" title="List view" aria-label="List view" aria-pressed="false">${icon('list')}</button></div></div></div>
 <div class="filters" aria-label="Filter articles">${['All',...topics].map(t=>`<button type="button" data-topic="${t}" aria-pressed="${t==='All'}">${topicLabel(t)}</button>`).join('')}</div>
 <label id="subject-filter" hidden>Filter by subject <select id="subject"><option value="">All DSA subjects</option>${subjectsInUse.map(s=>'<option>'+esc(s)+'</option>').join('')}</select></label>
 <div id="feed" class="cards">${articles.map((a,i)=>card(a,'',i>2)).join('')}</div>
 <div id="empty" hidden><h3>No saved articles here yet</h3><p>Use the bookmark on an article to find it here later.</p><a href="index.html#articles">Browse all articles</a></div>
 <div class="pager" id="pager" aria-label="Pagination"></div>
 </section>`)
}
home()
function simple(route,title,lead,body,tab=''){
 shell(route,title,`<section class="wrap simple"><div class="eyebrow">JaneshSwift</div><h1>${esc(title)}</h1>${lead?'<p class="lead">'+lead+'</p>':''}${body}</section>`,{tab})
}
const topicCovers={Swift:'six',SwiftUI:'app',UIKit:'layers',Concurrency:'flow',Architecture:'cubes',Algorithms:'graph',Testing:'check',Kotlin:'type',Android:'app'}
const lists=topics.map(t=>({t,items:articles.filter(a=>a.topic===t)}))
simple('topics','Topics','Browse the collection by subject.',`<div class="topics">${lists.map(({t,items})=>`<a href="${listurl('../',t)}"><img alt="" width="134" height="86" src="../assets/${topicCovers[t]}.svg"><span>${topicLabel(t)}<small>${items.length} article${items.length!==1?'s':''}</small></span>${icon('arrow')}</a>`).join('')}</div>`,'Topics')
simple('sitemap','Sitemap','',lists.map(({t,items})=>`<details class="map" open><summary>${topicLabel(t)} (${items.length})</summary>${items.map(a=>`<a href="${link('../',a)}">${esc(a.title)}</a>`).join('')}</details>`).join(''))
for (const p of pages){
 if(['1158-2','sitemap'].includes(p.name))continue
 if(p.name==='about-us'){
  simple(p.route,'About Janesh','',`<div class="prose"><p>I’m Janesh Suthar. I’ve been building iOS apps since 2014, working with Objective-C, Swift, and SwiftUI.</p><p>JaneshSwift is where I share what I’ve learned, from building a first SwiftUI view to debugging reference cycles and working through algorithms in Swift.</p><p>You can find me on <a href="https://github.com/janeshsutharios">GitHub</a>, <a href="https://stackoverflow.com/users/7576100/jack">Stack Overflow</a>, and <a href="https://www.linkedin.com/in/janeshsuthar/">LinkedIn</a>.</p><p><a href="../contact-us/index.html">Get in touch ${icon('arrow')}</a></p></div>`,'About')
 } else if(p.name==='contact-us'){
  simple(p.route,'Contact','',`<div class="prose"><p>For questions about an article, feedback, or sponsorship inquiries, email <a href="mailto:janesh.stack@gmail.com">janesh.stack@gmail.com</a>.</p></div>`)
 } else {
  simple(p.route,p.title,'Updated '+fmt(p.date),'<div class="prose">'+render(p,'../',icon)+'</div>')
 }
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Array.from(sitemap,s=>'<url><loc>'+esc(s)+'</loc></url>').join('\n')+'\n</urlset>')
console.log(`${published.length} WordPress + ${originals.length} TechBlogs, 1 shared SOLID listing = ${articles.length} articles. ${sitemap.size} HTML pages.`)
