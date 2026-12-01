"""Check the public portfolio's locale, links and structured-content contract."""
from pathlib import Path
from html.parser import HTMLParser
import json, re, xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]/'dist'
BASE='https://saul-vargas-codex.latinking26us.chatgpt.site'
class Page(HTMLParser):
    def __init__(self,text):
        super().__init__(); self.tags=[]; self.feed(text)
    def handle_starttag(self,tag,attrs): self.tags.append((tag,dict(attrs)))
for lang,path in [('es','index.html'),('en','en/index.html')]:
    text=(ROOT/path).read_text(encoding='utf-8'); p=Page(text)
    ids=[a['id'] for _,a in p.tags if 'id' in a]
    assert len(ids)==len(set(ids)), 'Duplicate IDs'
    assert sum(t=='h1' for t,_ in p.tags)==1
    assert ('html',{'lang':lang}) in p.tags
    projects=[a for _,a in p.tags if 'data-category' in a]
    assert len(projects)==6
    assert any(a.get('id')=='vppeptideslab' for a in projects)
    canonical=BASE+('/en/' if lang=='en' else '/')
    assert any(a.get('rel')=='canonical' and a.get('href')==canonical for _,a in p.tags)
    alternates={a['hreflang']:a['href'] for _,a in p.tags if a.get('rel')=='alternate'}
    assert alternates=={'es':BASE+'/','en':BASE+'/en/','x-default':BASE+'/'}
    for _,a in p.tags:
        for attr in ('href','src'):
            url=a.get(attr,'')
            if url.startswith('#'): assert url[1:] in ids,url
            if url.startswith('/') and not url.startswith('//'):
                local=ROOT/url[1:]
                assert local.exists(),url
    graph=json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>',text,re.S)[1])['@graph']
    listing=next(x for x in graph if x['@type']=='ItemList')
    assert listing['numberOfItems']==len(projects)
    assert all(x['url'].split('#')[1] in ids for x in listing['itemListElement'])
    print(lang+': title, canonical, hreflang, six project IDs, local assets and JSON-LD passed')
urls=[e.text for e in ET.parse(ROOT/'sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert urls==[BASE+'/',BASE+'/en/']
assert 'Sitemap: '+BASE+'/sitemap.xml' in (ROOT/'robots.txt').read_text()
print('Sitemap and robots passed; no search ranking or indexation claim.')
