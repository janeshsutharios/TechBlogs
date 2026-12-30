(() => {
  'use strict'
  const $ = (s,parent=document) => parent.querySelector(s)
  const all = (s,parent=document) => Array.from(parent.querySelectorAll(s))
  const root=document.documentElement.dataset.root
  const catalog=window.articles
  const storage={
    read(k,backup){try{return localStorage.getItem('js-'+k)??backup}catch{return backup}},
    write(k,v){try{localStorage.setItem('js-'+k,v);return true}catch{return false}}
  }
  let saved=new Set()
  try{saved=new Set(JSON.parse(storage.read('saved','[]')))}catch{}
  let timer
  function toast(message){
    const el=$('#toast')
    el.textContent=message
    el.classList.add('visible')
    clearTimeout(timer)
    timer=setTimeout(()=>el.classList.remove('visible'),2100)
  }
  const mode=$('.mode')
  function describeTheme(){
    const to=document.documentElement.dataset.theme==='dark'?'light':'dark'
    mode.title='Use '+to+' mode'
    mode.setAttribute('aria-label',mode.title)
  }
  describeTheme()
  mode.onclick=()=>{
    const next=document.documentElement.dataset.theme==='dark'?'light':'dark'
    document.documentElement.dataset.theme=next
    storage.write('theme',next)
    describeTheme()
  }
  const menu=$('.mobile-menu')
  function closeMenu(){menu.setAttribute('aria-expanded','false');$('#nav').classList.remove('open')}
  menu.onclick=()=>menu.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))
  document.addEventListener('click',e=>{if(!e.target.closest('.mobile-menu'))closeMenu()})

  const dialog=$('#finder'), query=$('#query'), results=$('#results')
  function search(){
    const words=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    const matches=catalog.map(a=>{
      const title=a.title.toLowerCase(), t=a.topic.toLowerCase(), index=a.keywords.toLowerCase()
      let score=0
      for(const w of words){
        if(title.includes(w))score+=5
        else if(t.includes(w))score+=3
        else if(index.includes(w))score++
        else return null
      }
      return {a,score}
    }).filter(Boolean).sort((a,b)=>b.score-a.score)
    $('#found').textContent=words.length?(matches.length?matches.length+' result'+(matches.length===1?'':'s'):'No results. Try SwiftUI, binary search, or ARC.'):'Recent articles'
    results.replaceChildren()
    for(const {a} of words.length?matches:matches.slice(0,6)){
      const link=document.createElement('a')
      link.href=root+a.id+'/index.html'
      const img=document.createElement('img')
      img.alt='';img.src=root+'assets/'+a.art+'.svg'
      const text=document.createElement('span'),meta=document.createElement('small')
      text.textContent=a.title;meta.textContent=(a.topicLabel||a.topic)+' · '+a.minutes+' min read'
      text.append(meta);link.append(img,text);results.append(link)
    }
    results.scrollTop=0
  }
  function openSearch(){
    if(!dialog.open){
      query.value='';search();dialog.showModal()
    }
    query.focus()
  }
  $('[data-search]').onclick=openSearch
  $('[data-close]').onclick=()=>dialog.close()
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
  query.oninput=search
  document.addEventListener('keydown',e=>{
    if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')||(!dialog.open&&e.key==='/'&&!e.altKey)){
      e.preventDefault();openSearch()
    }else if(e.key==='Escape')closeMenu()
    else if(dialog.open){
      if(e.key==='ArrowDown'){e.preventDefault();(document.activeElement===query?results.firstElementChild:document.activeElement.nextElementSibling)?.focus()}
      if(e.key==='ArrowUp'){e.preventDefault();(document.activeElement.previousElementSibling||query).focus()}
      if(e.key==='Enter'&&document.activeElement===query){e.preventDefault();results.firstElementChild?.click()}
    }
  })
  function updateSaved(){
    all('[data-save]').forEach(btn=>{
      const yes=saved.has(btn.dataset.save)
      btn.title=yes?'Remove bookmark':'Save article'
      btn.setAttribute('aria-label',btn.title+': '+(catalog.find(a=>a.id===btn.dataset.save)?.title||''))
      btn.setAttribute('aria-pressed',yes)
    })
    $('.saved-nav').classList.toggle('filled',saved.size>0)
  }
  updateSaved()
  const feed=$('#feed')
  let refresh=()=>{}
  document.addEventListener('click',e=>{
    const btn=e.target.closest('[data-save]')
    if(!btn)return
    const id=btn.dataset.save
    if(saved.has(id))saved.delete(id)
    else saved.add(id)
    const stored=storage.write('saved',JSON.stringify([...saved]))
    toast(stored?(saved.has(id)?'Article saved':'Bookmark removed'):'Storage unavailable. Changes last until you close this page.')
    updateSaved()
    if(feed&&new URLSearchParams(location.search).has('saved'))refresh()
  })
  window.addEventListener('pageshow',()=>{
    try{saved=new Set(JSON.parse(storage.read('saved','[]')))}catch{}
    updateSaved();refresh()
  })
  if(feed){
    const limit=12, elements=new Map(all('.card',feed).map(c=>[c.dataset.id,c]))
    const subject=$('#subject')
    subject.onchange=()=>navigate({subject:subject.value,page:null})
    const order=$('#order'), pager=$('#pager'), filters=all('[data-topic]')
    function setView(type){
      feed.classList.toggle('list',type==='list')
      all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===type))
    }
    setView(storage.read('view','grid'))
    all('[data-view]').forEach(b=>b.onclick=()=>{setView(b.dataset.view);storage.write('view',b.dataset.view)})
    function url(changes){
      const u=new URL(location.href)
      Object.entries(changes).forEach(([key,value])=>value?u.searchParams.set(key,value):u.searchParams.delete(key))
      u.hash='articles'
      return u
    }
    function navigate(changes,scroll=false){
      const u=url(changes)
      try{history.pushState({},'',u)}catch{location.href=u;return}
      refresh()
      if(scroll)$('#articles').scrollIntoView()
    }
    filters.forEach(b=>b.onclick=()=>navigate({topic:b.dataset.topic==='All'?null:b.dataset.topic,subject:null,page:null}))
    order.onchange=()=>navigate({sort:order.value==='new'?null:order.value,page:null})
    $('.saved-nav').onclick=e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey)return
      e.preventDefault();navigate({saved:new URLSearchParams(location.search).has('saved')?null:1,topic:null,subject:null,page:null},true)
    }
    refresh=()=>{
      const args=new URLSearchParams(location.search)
      const topic=filters.find(b=>b.dataset.topic===args.get('topic'))?.dataset.topic||'All'
      const only=args.has('saved')
      $('.saved-nav').classList.toggle('current',only)
      $('.saved-nav').title=only?'Show all articles':'Saved articles'
      $('#heading').textContent=only?'Saved articles':'All articles'
      filters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.topic===topic))
      $('#subject-filter').hidden=topic!=='Algorithms'
      subject.value=topic==='Algorithms'?(args.get('subject')||''):''
      if(subject.selectedIndex<0)subject.value=''
      const rows=catalog.filter(a=>(!only||saved.has(a.id))&&(topic==='All'||a.topic===topic)&&(!subject.value||a.subjects.includes(subject.value)))
      order.value=['old','short','az'].includes(args.get('sort'))?args.get('sort'):'new'
      if(order.value==='old')rows.sort((a,b)=>a.date.localeCompare(b.date))
      else if(order.value==='short')rows.sort((a,b)=>a.minutes-b.minutes)
      else if(order.value==='az')rows.sort((a,b)=>a.title.localeCompare(b.title))
      $('#count').textContent=rows.length
      $('#empty').hidden=!!rows.length
      const pages=Math.ceil(rows.length/limit)
      const page=Math.max(1,Math.min(pages,parseInt(args.get('page'),10)||1))
      feed.replaceChildren(...rows.slice((page-1)*limit,page*limit).map(a=>elements.get(a.id)))
      updateSaved()
      pager.replaceChildren()
      if(pages<=1)return
      function pageButton(label,n){
        const btn=document.createElement('button')
        btn.textContent=label;btn.disabled=n<1||n>pages
        btn.setAttribute('aria-label',label==='‹'?'Previous page':label==='›'?'Next page':'Page '+label)
        if(n===page)btn.setAttribute('aria-current','page')
        btn.onclick=()=>navigate({page:n===1?null:n},true)
        pager.append(btn)
      }
      pageButton('‹',page-1)
      for(let n=1;n<=pages;n++){
        if(n===1||n===pages||Math.abs(n-page)<=1)pageButton(String(n),n)
        else if(Math.abs(n-page)===2)pager.append('…')
      }
      pageButton('›',page+1)
    }
    window.addEventListener('popstate',refresh)
    refresh()
  }
  // The original snippets remain readable in Markdown and without JavaScript.
  const packageActions={
    'Check package':pkg=>`pm list packages -s --user "$user_id" | grep -Fx 'package:${pkg}'`,
    Disable:pkg=>`pm disable-user --user "$user_id" ${pkg}`,
    Enable:pkg=>`pm enable --user "$user_id" ${pkg}`,
    Uninstall:pkg=>`pm uninstall -k --user "$user_id" ${pkg}`,
    Restore:pkg=>`cmd package install-existing --user "$user_id" ${pkg}`
  }
  all('.prose .fold').forEach(group=>{
    const apps=all('[data-package]',group)
    if(!apps.length)return
    const controls=document.createElement('div')
    controls.className='package-controls'
    function picker(title,options){
      const label=document.createElement('label'),select=document.createElement('select')
      label.append(title,select)
      for(const value of options) select.add(new Option(value,value))
      controls.append(label)
      return select
    }
    const app=picker('App',apps.map(el=>el.textContent))
    const action=picker('Action',Object.keys(packageActions))
    const snippet=apps[0].closest('.snippet')
    snippet.before(controls)
    const packages=apps.map(el=>el.dataset.package)
    apps[0].removeAttribute("data-package")
    for(const el of apps.slice(1))el.closest('.snippet').remove()
    const code=$('code',snippet)
    code.setAttribute('aria-live','polite')
    function updateCommand(){
      apps[0].textContent=app.value
      code.textContent=packageActions[action.value](packages[app.selectedIndex])
      $('[data-copy] span',snippet).textContent='Copy'
    }
    app.onchange=()=>{action.selectedIndex=0;updateCommand()}
    action.onchange=updateCommand
    updateCommand()
  })
  all('[data-copy]').forEach(btn=>btn.onclick=async()=>{
    const code=$('code',btn.closest('.snippet'))
    try{await navigator.clipboard.writeText(code.textContent)}
    catch{
      const r=document.createRange(),sel=window.getSelection()
      r.selectNodeContents(code);sel.removeAllRanges();sel.addRange(r)
      if(!document.execCommand('copy')){toast('Code selected. Press ⌘C or Ctrl+C to copy.');return}
      sel.removeAllRanges()
    }
    $('span',btn).textContent='Copied!'
    setTimeout(()=>$('span',btn).textContent='Copy',1800)
  })
  // Preserve existing links with GitHub's older heading punctuation and emoji slugs.
  function legacyFragment(){
    if(!location.hash || !$('.prose'))return
    let name
    try{name=decodeURIComponent(location.hash.slice(1))}catch{return}
    if(document.getElementById(name))return
    const compact=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'')
    const match=all('.prose [id]').find(h=>compact(h.id)===compact(name))
    if(match)match.scrollIntoView()
  }
  window.addEventListener('hashchange',legacyFragment)
  legacyFragment()
  const sections=all('.side a:not(.to-top)')
  if(sections.length){
    const pairs=sections.map(el=>[el,document.getElementById(el.hash.slice(1))])
    function markSection(){
      const current=pairs.filter(([,h])=>h&&h.getBoundingClientRect().top<155).at(-1)||pairs[0]
      for(const pair of pairs)pair[0].classList.toggle('active',current===pair)
    }
    document.addEventListener('scroll',markSection,{passive:true});markSection()
  }
})()
