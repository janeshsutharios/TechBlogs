"""Validate built public files. Run from anywhere with Python 3.9+."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote, urljoin
from xml.etree import ElementTree
import re, json, collections

project=Path(__file__).resolve().parents[1]
docs=project/'docs'
class Page(HTMLParser):
    def __init__(self,file):
        super().__init__()
        self.file=file
        self.links=[]
        self.ids=[]
        self.code=[]
        self.images=[]
        self.in_code=False
        self.title=False
        self.canonical=''
        self.feed(file.read_text())
        self.close()
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if t=='link' and a.get('rel')=='canonical': self.canonical=a['href']
        if t=='title': self.title=True
        if t=='img':self.images.append(a['src'])
        if t=='code' and a.get('class','').startswith('language-'):
            self.in_code=True
            self.code.append('')
        for k in ['src','href']:
            if k in a and not (t=='link' and a.get('rel')=='canonical'):self.links.append(a[k])
    def handle_endtag(self,t):
        if t=='code':self.in_code=False
    def handle_data(self,data):
        if self.in_code:self.code[-1]+=data

files={p.relative_to(docs).as_posix() for p in docs.rglob('*') if p.is_file()}
pages={p:Page(docs/p) for p in files if p.endswith('.html')}
errors=[]
stats=collections.Counter()
mark=(project/'theme/hammer.png').read_bytes()
assert mark and (docs/'assets/hammer.png').read_bytes()==mark, 'Stale favicon'
media={f for f in files if f.startswith('assets/media/')}
used_media=set()
tag_src='https://www.googletagmanager.com/gtm.js?id=GTM-K2PPKPT3'
for f in files:
    assert Path(f).suffix.lower() in {'.html','.js','.css','.png','.jpeg','.jpg','.svg','.xml','.webp','.gif'} or f=='.nojekyll', f
    if f.endswith(('.svg','.xml')):ElementTree.parse(docs/f)
for p,page in pages.items():
    html=(docs/p).read_text()
    redirect=p in ('Android/realme-3-adb/index.html','Android/realme-3-adb.html')
    tags=[url for url in page.links if url.startswith('https://www.googletagmanager.com/')]
    if tags != ([] if redirect else [tag_src]):
        errors.append((p,'unexpected Google tag count or destination',tags))
    if redirect:
        assert 'http-equiv="refresh" content="0; url='+page.canonical+'"' in html,p
    elif len([src for src in page.images if src.endswith('assets/hammer.png')])!=2 or any(f'rel="{rel}" href="{("../"*p.count("/"))}assets/hammer.png"' not in html for rel in ('icon','apple-touch-icon')):
        errors.append((p,'stale header, footer or favicon'))
    for src in page.images:
        if urlsplit(src).scheme or urlsplit(src).netloc:
            errors.append((p,'unexpected external image',src))
            continue
        used_media.add(unquote(urlsplit(urljoin('/'+p,src)).path).lstrip('/'))
    canonical_path=p.removesuffix('index.html') if p.endswith('/index.html') or p=='index.html' else p.removesuffix('.html')+'/'
    if redirect:canonical_path="Android/debloat-android-adb/"
    assert page.title and page.canonical=='https://janeshsutharios.github.io/TechBlogs/'+canonical_path,p
    if len(page.ids)!=len(set(page.ids)):errors.append((p,'duplicate id'))
    for s in page.links:
        u=urlsplit(s)
        if u.scheme:
            if u.scheme not in ('http','https','mailto') or u.hostname in ('janeshswift.com','www.janeshswift.com','janeshsutharios.github.io'):
                errors.append((p,s,'unexpected remote'))
            continue
        link=urlsplit(urljoin('/TechBlogs/'+p,s))
        if not link.path.startswith('/TechBlogs/'):errors.append((p,s,'outside project'))
        local=unquote(link.path.removeprefix('/TechBlogs/'))
        if local not in files:errors.append((p,s,'no local file'))
        elif link.fragment and local in pages and unquote(link.fragment) not in pages[local].ids:errors.append((p,s,'missing section'))
        stats['internal references']+=1
    stats['code samples']+=len(page.code)
for unused in sorted(media-used_media):
    errors.append((unused,'unreferenced file in public article media'))
xml=ElementTree.parse(docs/'sitemap.xml')
assert {i.text for i in xml.findall('.//{*}loc')}=={p.canonical for p in pages.values()}
index=json.loads((docs/'assets/catalog.js').read_text().removeprefix('window.articles=').rstrip(';\n'))
routes={r['id'] for r in index}
assert len(routes)==len(index)
assert all(r+'/index.html' in pages for r in routes)
for f in (project/'content/wordpress').glob('*.md'):
    source=f.read_text()
    if 'status: "publish"' not in source: continue
    route='iOS/SOLID-Swift' if f.stem=='solid-principles-in-swift' else 'articles/'+f.stem
    if route not in routes: errors.append((f.name,'unlisted')); continue
    page=pages[route+'/index.html']
    for _,code in re.findall(r'^(`{3,})\w*\n(.*?)\n\1$',source,re.M|re.S):
        if code not in page.code:errors.append((f.name,'code changed',code[:40]))
        stats['verified WordPress blocks']+=1
    for image in re.findall(r'!\[.*?\]\(\.\./\.\./docs/(assets/media/.*?)\)',source):
        if not any(s.endswith(image) for s in page.images):errors.append((f.name,'missing media',image))
        stats['verified article images']+=1
    stats['imported posts']+=1
for f in (project/'content/github').glob('*/**/*.md'):
    route=f.relative_to(project/'content/github').with_suffix('').as_posix()
    assert route in routes, route
    original=pages[route+'/index.html']
    alias=pages[route+'.html']
    assert alias.canonical==original.canonical and alias.code==original.code and alias.ids==original.ids, route
    for target,anchor in re.findall(r'https://janeshsutharios\.github\.io/TechBlogs/([^#)\s]+)#([^)\s]+)',f.read_text()):
        for suffix in ['.html','/index.html']:
            assert unquote(anchor) in pages[target+suffix].ids, (target,anchor)
        stats['original cross-article anchors']+=1
    stats['TechBlogs posts']+=1
print(len(pages),'pages.',dict(stats))
if errors:
    print(*errors[:20],sep='\n')
    raise SystemExit(f'{len(errors)} failures')
print('Passed.')
