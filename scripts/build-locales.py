"""Refresh the English page, localized metadata and sitemap from dist/index.html.
No dependencies or network access; the Spanish page is the authoring source.
"""
from pathlib import Path
import json, re

ROOT=Path(__file__).resolve().parents[1]
BASE='https://saul-vargas-codex.latinking26us.chatgpt.site'
source=(ROOT/'dist/index.html').read_text(encoding='utf-8')
source=re.sub(r'<!-- SEO START -->.*?<!-- SEO END -->\s*','',source,flags=re.S)
names=['VARPAL','VPPeptidesLab','SEO local','Dimensionado','Familia','Nexo Voice']
ids=['varpal','vppeptideslab','seo-local','dimensionado','familia','nexo-voice']
titles={'es':'Saúl Vargas — Diseño web, IA y automatización en Miami','en':'Saúl Vargas — Web design, AI & automation in Miami'}
descriptions={'es':'Diseño web bilingüe, automatización e IA aplicada con Saúl Vargas en Doral y Miami. Explora VARPAL, VPPeptidesLab y prototipos con Codex y Claude.', 'en':'Bilingual web design, automation and applied AI with Saúl Vargas in Doral and Miami. Explore VARPAL, VPPeptidesLab and Codex and Claude prototypes.'}
for lang,path in [('es','/'),('en','/en/')]:
    url=BASE+path
    html=re.sub(r'<html lang="[^"]+">',f'<html lang="{lang}">',source)
    html=re.sub(r'<title>.*?</title>',f'<title>{titles[lang]}</title>',html)
    html=re.sub(r'<meta name="description"[^>]*>',f'<meta name="description" content="{descriptions[lang]}">',html)
    html=re.sub(r'<link rel="canonical"[^>]*>',f'<link rel="canonical" href="{url}">',html)
    for prop,value in [('title',titles[lang]),('description',descriptions[lang]),('url',url)]:
        html=re.sub(r'<meta property="og:'+prop+r'"[^>]*>',f'<meta property="og:{prop}" content="{value}">',html)
    html=html.replace('name="twitter:card" content="summary"','name="twitter:card" content="summary_large_image"')
    html=re.sub(r' aria-current="page"','',html)
    html=html.replace(f'data-lang-button="{lang}"',f'data-lang-button="{lang}" aria-current="page"')
    if lang=='en':
        html=html.replace('alt="Página pública de VP Peptides con identidad visual negra y dorada"','alt="Public VP Peptides website with a black and gold visual identity"').replace('aria-label="Principal"','aria-label="Main navigation"')
    graph={'@context':'https://schema.org','@graph':[
      {'@type':'Person','@id':BASE+'/#saul-vargas','name':'Saúl Vargas','url':BASE+'/','sameAs':['https://github.com/latinking26us-hub'],'homeLocation':{'@type':'Place','name':'Doral, Florida'},'knowsLanguage':['es','en'],'description': 'Emprendedor que desarrolla proyectos de diseño web, automatización e IA aplicada.' if lang=='es' else 'Entrepreneur building web design, automation and applied AI projects.'},
      {'@type':'WebSite','@id':BASE+'/#website','url':BASE+'/','name':'Saúl Vargas','inLanguage':['es','en'],'publisher':{'@id':BASE+'/#saul-vargas'}},
      {'@type':'CollectionPage','@id':url+'#page','url':url,'name':titles[lang],'description':descriptions[lang],'inLanguage':lang,'isPartOf':{'@id':BASE+'/#website'},'about':{'@id':BASE+'/#saul-vargas'},'mainEntity':{'@id':url+'#project-list'}},
      {'@type':'ItemList','@id':url+'#project-list','name':'Proyectos seleccionados' if lang=='es' else 'Selected projects','numberOfItems':6,'itemListElement':[{'@type':'ListItem','position':i+1,'name':name,'url':url+'#'+ident} for i,(name,ident) in enumerate(zip(names,ids))]}]}
    meta='<!-- SEO START -->\n'+''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE+p}">\n' for l,p in [('es','/'),('en','/en/'),('x-default','/')])
    meta+=f'<meta property="og:site_name" content="Saúl Vargas"><meta property="og:locale" content="{("es_US" if lang=="es" else "en_US")}"><meta property="og:image" content="{BASE}/assets/social-preview.jpg"><meta property="og:image:alt" content="Saúl Vargas — portfolio"><meta name="twitter:image" content="{BASE}/assets/social-preview.jpg">\n'
    meta+='<script type="application/ld+json">'+json.dumps(graph,ensure_ascii=False)+'</script>\n<!-- SEO END -->\n'
    html=html.replace('</head>',meta+'</head>')
    dest=ROOT/'dist'/('index.html' if lang=='es' else 'en/index.html')
    dest.parent.mkdir(exist_ok=True,parents=True)
    dest.write_text(html,encoding='utf-8')
(ROOT/'dist/robots.txt').write_text('User-agent: *\nAllow: /\n\nSitemap: '+BASE+'/sitemap.xml\n',encoding='utf-8')
(ROOT/'dist/sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+BASE+p+'</loc></url>\n' for p in ['/','/en/'])+'</urlset>\n',encoding='utf-8')
print('Built es/en metadata, reciprocal language links, JSON-LD and sitemap.')
