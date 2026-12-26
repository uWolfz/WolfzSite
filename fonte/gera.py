#!/usr/bin/env python3
"""Gera as páginas de site/ a partir de fonte/layout.html (o layout aprovado).
Uso: python3 fonte/gera.py   (precisa de: pip install beautifulsoup4 pillow)
Textos: fonte/layout.html (português no conteúdo, inglês em data-en, espanhol em data-es).
O e-mail de contato entra na publicação, por fonte/contato.mjs."""
import copy, hashlib, html, json, os, re
from bs4 import BeautifulSoup, Comment
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); S = os.path.normpath(os.path.join(AQUI, '..', 'site')); URL = 'https://www.wolfz.com.br'; DIA = '2026-12-22'  # no schema.org a data precisa de hora e fuso (exigência do Google)
P = {
 'inicio': ('/', '/en', '/es'), 'narracao': ('/narrador-de-esports', '/en/esports-caster', '/es/narrador-de-esports'),
 'apresentacao': ('/apresentador-eventos-gamer', '/en/event-host', '/es/presentador-de-eventos'),
 'publicidade': ('/publicidade-gamer', '/en/gaming-campaigns', '/es/publicidad-gamer'),
 'palestras': ('/palestras-esports', '/en/esports-talks', '/es/charlas-esports'), 'trabalhos': ('/trabalhos', '/en/work', '/es/trabajos'),
 'redes': ('/redes-sociais', '/en/channels', '/es/redes-sociales'), 'sobre': ('/sobre', '/en/about', '/es/sobre-wolfz'), 'contato': ('/contato', '/en/contact', '/es/contacto')}
M = {
 'inicio': [('Wolfz | Narrador, apresentador e creator de esports', 'Wolfz é narrador, apresentador e creator de esports, com mais de 350 projetos, três edições da Esports World Cup e cinco Mundiais de COD Mobile.'),
  ('Wolfz | Esports caster, host and creator from Brazil', 'Wolfz is a Brazilian esports caster, host and creator with more than 350 projects, three Esports World Cups and five COD Mobile Worlds.'),
  ('Wolfz | Narrador, presentador y creador de esports', 'Wolfz es narrador, presentador y creador de esports de Brasil, con más de 350 proyectos, tres Esports World Cup y cinco Mundiales de COD Mobile.')],
 'narracao': [('Narrador de esports para campeonatos | Wolfz', 'Narração em português para campeonatos, co-streams e eventos presenciais: Call of Duty, Counter-Strike 2, Valorant, Free Fire e mais de 20 jogos.'),
  ('Portuguese esports caster for tournaments | Wolfz', 'Portuguese casting for tournaments, co-streams and on-site events: Call of Duty, Counter-Strike 2, Valorant, Free Fire and more than 20 games.'),
  ('Narrador de esports en portugués | Wolfz', 'Narración en portugués para torneos, co-streams y eventos presenciales: Call of Duty, Counter-Strike 2, Valorant, Free Fire y más de 20 juegos.')],
 'apresentacao': [('Apresentador de eventos gamer | Wolfz', 'Host para palcos, estandes e feiras de games. O Wolfz já apresentou para HAVIT, XPG, ExitLag, Ronaldo TV e Multilaser na BGS e na Gamescom LATAM.'),
  ('Gaming event host in Brazil | Wolfz', 'Host for stages, booths and gaming expos. Wolfz has hosted for HAVIT, XPG, ExitLag, Ronaldo TV and Multilaser at BGS and Gamescom LATAM.'),
  ('Presentador de eventos gamer | Wolfz', 'Host para escenarios, stands y ferias de videojuegos. Wolfz ya presentó para HAVIT, XPG, ExitLag, Ronaldo TV y Multilaser en BGS y Gamescom LATAM.')],
 'publicidade': [('Publicidade gamer para marcas | Wolfz', 'Campanhas para o público gamer no YouTube, Instagram, TikTok e X. O Wolfz participou da campanha Caça ao Neymar, Grand Prix em Cannes.'),
  ('Gaming campaigns for brands in Brazil | Wolfz', 'Campaigns for gaming audiences on YouTube, Instagram, TikTok and X. Wolfz took part in Call of Discounts, a Cannes Grand Prix winner.'),
  ('Publicidad gamer para marcas | Wolfz', 'Campañas para el público gamer en YouTube, Instagram, TikTok y X. Wolfz participó en Caza a Neymar, Grand Prix en Cannes.')],
 'palestras': [('Palestras sobre games e esports | Wolfz', 'Palestras sobre games, tecnologia e carreira para escolas, empresas e prefeituras, com o Wolfz ou com o projeto completo da Arretados Educação.'),
  ('Talks on gaming and esports | Wolfz', 'Talks on gaming, technology and careers for schools, companies and cities, with Wolfz or the full Arretados Educação project.'),
  ('Charlas sobre videojuegos y esports | Wolfz', 'Charlas sobre videojuegos, tecnología y carrera para escuelas, empresas y municipios, con Wolfz o el proyecto completo de Arretados Educação.')],
 'trabalhos': [('Trabalhos: mais de 350 projetos em esports | Wolfz', 'Esports World Cup, Mundial de COD Mobile, Majors, BGS, Gamescom LATAM e outros trabalhos do Wolfz, ano a ano, desde 2020.'),
  ('Work: more than 350 esports projects | Wolfz', 'Esports World Cup, COD Mobile Worlds, Majors, BGS, Gamescom LATAM and other work by Wolfz, year by year, since 2020.'),
  ('Trabajos: más de 350 proyectos de esports | Wolfz', 'Esports World Cup, Mundial de COD Mobile, Majors, BGS, Gamescom LATAM y otros trabajos de Wolfz, año a año, desde 2020.')],
 'redes': [('Redes sociais e dados de público | Wolfz', 'Alcance, público e desempenho do Wolfz no YouTube, Instagram, TikTok e X. São mais de 100 mil seguidores somados.'),
  ('Social channels and audience data | Wolfz', 'Reach, audience and performance of Wolfz on YouTube, Instagram, TikTok and X. More than 100K combined followers.'),
  ('Redes sociales y datos de público | Wolfz', 'Alcance, público y desempeño de Wolfz en YouTube, Instagram, TikTok y X. Más de 100 mil seguidores en total.')],
 'sobre': [('Quem é o Wolfz | De pro player a narrador de esports', 'Iago "Wolfz" Matheus foi jogador profissional de Call of Duty e é narrador desde 2020. Conheça a trajetória, ano a ano.'),
  ('About Wolfz | From pro player to esports caster', 'Iago "Wolfz" Matheus is a former professional Call of Duty player and has been a caster since 2020. See his path, year by year.'),
  ('Quién es Wolfz | De pro player a narrador de esports', 'Iago "Wolfz" Matheus fue jugador profesional de Call of Duty y narra desde 2020. Conoce su trayectoria, año a año.')],
 'contato': [('Contato e propostas | Wolfz', 'Peça uma proposta de narração, apresentação, campanha, locução ou palestra com o Wolfz.'),
  ('Contact and proposals | Wolfz', 'Request a proposal for casting, hosting, campaigns, voice-over or talks with Wolfz.'),
  ('Contacto y propuestas | Wolfz', 'Pide una propuesta de narración, presentación, campaña, locución o charla con Wolfz.')]}
SV = {'narracao': ('Narração de campeonatos de esports', 'Esports tournament casting', 'Narración de torneos de esports'), 'apresentacao': ('Apresentação de eventos gamer', 'Gaming event hosting', 'Presentación de eventos gamer'),
 'publicidade': ('Campanhas para o público gamer', 'Campaigns for gaming audiences', 'Campañas para el público gamer'), 'palestras': ('Palestras sobre games e esports', 'Talks on gaming and esports', 'Charlas sobre videojuegos y esports')}
SUB = {'apr-palcos': 'apresentacao', 'pal-temas': 'palestras', 'nar-costream': 'narracao', 'nar-locucao': 'narracao', 'arretados': 'inicio'}
# nomes que no layout só existem em português: (português, inglês, espanhol)
N = [('Seleção Brasileira de Pro Clubs', 'Brazil Pro Clubs national team', 'Selección Brasileña de Pro Clubs'), ('Mundial de COD Mobile', 'COD Mobile Worlds', 'Mundial de COD Mobile'), ('Lançamento de MW2 e Warzone 2.0', 'MW2 and Warzone 2.0 launch', 'Lanzamiento de MW2 y Warzone 2.0'), ('Lançamento de Warzone Mobile', 'Warzone Mobile launch', 'Lanzamiento de Warzone Mobile'),
 ('Estande da HAVIT na BGS', 'HAVIT booth at BGS', 'Stand de HAVIT en BGS'), ('Estande da XPG na Gamescom', 'XPG booth at Gamescom', 'Stand de XPG en Gamescom'), ('Palco ExitLag na BGS', 'ExitLag stage at BGS', 'Escenario ExitLag en BGS'), ('Palco Monster na BGS', 'Monster stage at BGS', 'Escenario Monster en BGS'), ('Palco da HAVIT na BGS', 'HAVIT stage at BGS', 'Escenario de HAVIT en BGS'), ('Palcos Warrior e TikTok na BGS', 'Warrior and TikTok stages at BGS', 'Escenarios Warrior y TikTok en BGS'),
 (' na Brasil Game Show', ' at Brasil Game Show', ' en Brasil Game Show'), (' na BGS', ' at BGS', ' en BGS'), (' na CCXP', ' at CCXP', ' en CCXP'), (' na GaulesTV', ' on GaulesTV', ' en GaulesTV'), ('finais globais', 'global finals', 'finales globales'), ('classificatórias', 'qualifiers', 'clasificatorias'), ('classificatória', 'qualifier', 'clasificatoria'), ('temporadas 4 e 5', 'seasons 4 and 5', 'temporadas 4 y 5'), (' temporadas', ' seasons', ' temporadas'),
 ('Caça ao Neymar', 'Call of Discounts', 'Caza a Neymar'), ('Desafio de Halloween', 'Halloween Challenge', 'Desafío de Halloween'), ('Desafio COD Mobile da Trovo', 'Trovo COD Mobile Challenge', 'Desafío COD Mobile de Trovo')]
AR = {'Wolfz, início': ('Wolfz, home', 'Wolfz, inicio'), 'Principal': ('Main', 'Principal'), 'Idioma': ('Language', 'Idioma'), 'Rodapé': ('Footer', 'Pie de página')}
L = ['pt', 'en', 'es']; HL = ['pt-BR', 'en', 'es']
v = lambda f: hashlib.md5(open(f'{S}/{f}', 'rb').read()).hexdigest()[:8]
D = BeautifulSoup(open(AQUI + '/layout.html', encoding='utf-8').read(), 'html.parser')
def opcional(e): e.insert_before(Comment('email')); e.insert_after(Comment('/email'))
for a in D.select('a[href^=mailto]'): opcional(a if a.get('id') else a.find_parent('li'))

def menores():
    for n in sorted(os.listdir(S + '/img')):
        if n.endswith('-m.webp') or not n.endswith('.webp'): continue
        im = Image.open(f'{S}/img/{n}'); d = f'{S}/img/{n[:-5]}-m.webp'; w = 800 if im.width >= 1000 else 480 if im.width >= 780 else 0
        if w and not os.path.exists(d): im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(d, quality=80, method=6)

def destino(a, i, pag):
    a = a[1:]
    if a == 'conteudo': return '#conteudo'
    if a in P: return P[a][i]
    if a in SUB: return ('' if SUB[a] == pag else P[SUB[a]][i]) + '#' + a
    if a.startswith('contato-'): return P['contato'][i] + '#' + a[8:]
    if a.startswith('redes-'): return ('' if pag == 'redes' else P['redes'][i]) + '#' + a[6:]
    raise SystemExit('link sem destino: ' + a)

def troca(t, i):
    for n in N: t = t.replace(n[0], n[i])
    return re.sub(r'^(\d+),(\d)%$', r'\1.\2%', t) if i == 1 else t

def dados(pag, i):
    u = URL + P[pag][i]; t, d = M[pag][i]; w = {'@id': URL + '/#wolfz'}
    g = [{'@type': 'Person', **w, 'name': 'Wolfz', 'alternateName': ['Iago Matheus', 'Iago "Wolfz" Matheus', 'uWolfz'], 'url': URL + '/', 'image': URL + '/img/h-contato.webp',
          'jobTitle': ['Narrador, apresentador e creator de esports', 'Esports caster, host and creator', 'Narrador, presentador y creador de esports'][i], 'knowsLanguage': ['pt-BR', 'en'],
          'address': {'@type': 'PostalAddress', 'addressLocality': 'Aracaju', 'addressRegion': 'SE', 'addressCountry': 'BR'}, 'worksFor': {'@type': 'Organization', 'name': 'Arretados', 'url': 'https://www.arretados.com.br'},
          'knowsAbout': ['Esports', 'Call of Duty: Mobile', 'Call of Duty: Warzone', 'Counter-Strike 2', 'Valorant', 'Free Fire'], 'sameAs': ['https://www.youtube.com/@uWolfz', 'https://www.instagram.com/uwolfz', 'https://www.tiktok.com/@uwolfz', 'https://x.com/uwolfz']},
         {'@type': 'WebSite', '@id': URL + '/#site', 'url': URL + '/', 'name': 'Wolfz', 'inLanguage': HL, 'publisher': w},
         {'@type': {'sobre': 'ProfilePage', 'contato': 'ContactPage'}.get(pag, 'WebPage'), '@id': u + '#pagina', 'url': u, 'name': t, 'description': d, 'inLanguage': HL[i], 'isPartOf': {'@id': URL + '/#site'}, 'about': w, 'dateModified': DIA + 'T12:00:00-03:00', **({'mainEntity': w} if pag == 'sobre' else {})}]
    if pag in SV: g.append({'@type': 'Service', 'name': SV[pag][i], 'description': d, 'url': u, 'provider': w, 'areaServed': ['Brasil', 'Brazil', 'Brasil'][i]})
    if pag != 'inicio': g.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': ['Início', 'Home', 'Inicio'][i], 'item': URL + P['inicio'][i]}, {'@type': 'ListItem', 'position': 2, 'name': t.split(' | ')[0], 'item': u}]})
    return json.dumps({'@context': 'https://schema.org', '@graph': g}, ensure_ascii=False).replace('</', '<\\/')

def cabeca(pag, i, pre):
    t, d = map(html.escape, M[pag][i]); u = URL + P[pag][i]
    alt = ''.join(f'<link rel="alternate" hreflang="{a}" href="{URL + P[pag][k]}">' for k, a in [*enumerate(HL), (0, 'x-default')])
    return f'''<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title>
<meta name="description" content="{d}"><link rel="canonical" href="{u}">{alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="Wolfz"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{u}"><meta property="og:image" content="{URL}/compartilhar.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:locale" content="{['pt_BR', 'en_US', 'es_419'][i]}">
<meta name="msvalidate.01" content="C11DAED5EF6427DFE00495D948B38560"><meta name="google-site-verification" content="Yq7YQH_xL9LYrsTo8RK7JMMg8W7ya_1HFpa8u3zO5yY"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@uWolfz"><meta name="theme-color" content="#12151C">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/icone-192.png"><link rel="apple-touch-icon" href="/icone-180.png"><link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fontes/rubik-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fontes/rubik-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>{pre}
<link rel="stylesheet" href="/estilo.css?v={v('estilo.css')}"><script>document.documentElement.classList.add('js')</script><script type="application/ld+json">{dados(pag, i)}</script>'''

def pagina(pag, i):
    b = copy.copy(D.body)
    for e in b.select('.pagina'):
        if e['id'] != 'p-' + pag: e.decompose()
    del b.select_one('.pagina')['hidden']; prontos = set()
    for e in b.select('[data-en]'):
        if i: e.string = e['data-' + L[i]]
        prontos.add(id(e)); del e['data-en'], e['data-es']
    if i:
        for t in b.find_all(string=True):
            if isinstance(t, Comment) or id(t.parent) in prontos or t.parent.name == 'script': continue
            x = troca(str(t), i)
            if x != t: t.replace_with(x)
        for e in b.select('[aria-label]'):
            if e['aria-label'] in AR: e['aria-label'] = AR[e['aria-label']][i - 1]
    for a in b.select('a[href^="#"]'): a['href'] = destino(a['href'], i, pag)
    for a in b.select('.menu a:not(.bt)'):
        if a['href'] == P[pag][i]: a['aria-current'] = 'page'
    b.select_one('#sigla').string = L[i].upper(); q = b.select_one('.idiomas'); q.clear()
    for k, n in enumerate(['Português', 'English', 'Español']):
        a = D.new_tag('a', href=P[pag][k], hreflang=HL[k], lang=HL[k]); a.string = n; q.append(a)
        if k == i: a['aria-current'] = 'true'
    for t in b.select_one('main').find_all(string=re.compile(r'Counter-Strike( 2)?|[Cc]o-stream')):
        if t.find_parent(['option', 'script', 'button', 'a', 'h1', 'h2']) or isinstance(t, Comment): continue
        t.replace_with(BeautifulSoup(re.sub(r'Counter-Strike(?: 2)?|[Cc]o-streams?', lambda m: f'<nao-quebra>{m[0]}</nao-quebra>', html.escape(str(t), quote=False)), 'html.parser'))
    pre = ''; prim = True
    for m in b.select('img'):
        s = m['src']; m['src'] = '/' + s; foto = s.startswith('img/') and 'logo' not in s
        if i and m.get('alt') and foto:
            li = m.find_parent('li'); c = li.select_one('.leg b, h3, .dz b') if li else None
            m['alt'] = 'Wolfz, ' + c.get_text() if c else 'Wolfz'
        p = f'{S}/{s[:-5]}-m.webp'
        if foto and os.path.exists(p):
            W = int(m['width']); m['srcset'] = f'/{s[:-5]}-m.webp {Image.open(p).width}w, /{s} {W}w'
            m['sizes'] = '(max-width:680px) 100vw, 64vw' if W > 1300 else '(max-width:680px) 80vw, 600px' if W >= 1000 else '(max-width:680px) 50vw, 400px'
        if prim and foto and m.get('loading') != 'lazy':
            m['fetchpriority'] = 'high'; prim = False
            pre = f'<link rel="preload" as="image" href="{m["src"]}" fetchpriority="high"' + (f' imagesrcset="{m["srcset"]}" imagesizes="{m["sizes"]}"' if m.has_attr('srcset') else '') + '>'
    if pag == 'redes': del b.select_one('#painel-youtube')['hidden']; b.select_one('[data-aba=youtube]')['aria-selected'] = 'true'
    j = b.select_one('script[src]'); j['src'] = f'/site.js?v={v("site.js")}'; j['defer'] = ''
    f = S + ('/index' if P[pag][i] == '/' else P[pag][i]) + '.html'; os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w', encoding='utf-8').write(f'<!DOCTYPE html>\n<html lang="{HL[i]}"><head>{cabeca(pag, i, pre)}</head>{b}</html>\n')

menores()
for pag in P:
    for i in range(3): pagina(pag, i)
x = ''.join(f'<url><loc>{URL + P[p][i]}</loc><lastmod>{DIA}</lastmod>' + ''.join(f'<xhtml:link rel="alternate" hreflang="{a}" href="{URL + P[p][k]}"/>' for k, a in [*enumerate(HL), (0, 'x-default')]) + '</url>\n' for p in P for i in range(3))
def grava(n, t): open(f'{S}/{n}', 'w', encoding='utf-8').write(t)
grava('sitemap.xml', f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n{x}</urlset>\n')
robos = 'Googlebot Bingbot OAI-SearchBot ChatGPT-User GPTBot ClaudeBot Claude-SearchBot Claude-User PerplexityBot Perplexity-User Google-Extended Applebot Applebot-Extended DuckDuckBot CCBot Meta-ExternalAgent'.split()
grava('robots.txt', 'User-agent: *\nAllow: /\n\n' + '\n'.join('User-agent: ' + r for r in robos) + f'\nAllow: /\n\nSitemap: {URL}/sitemap.xml\n')
lista = lambda i: ''.join(f'- [{M[p][i][0].split(" | ")[0]}]({URL + P[p][i]}): {M[p][i][1]}\n' for p in P)
grava('llms.txt', f'''# Wolfz

> Iago "Wolfz" Matheus é narrador, apresentador e creator de esports do Brasil. Ex-jogador profissional de Call of Duty, narra desde 2020 e soma mais de 350 eventos e projetos. Atende em português e inglês.

- Cidade: Aracaju, Sergipe, Brasil
- Esports World Cup: três edições (2024, 2025 e 2026)
- Mundial de Call of Duty: Mobile: cinco edições seguidas, de 2022 a 2026 (narração oficial em 2024 e 2025, co-stream oficial em 2022, 2023 e 2026)
- Majors de Counter-Strike: classificatórias de Paris, Copenhagen e Austin
- Dirige a Arretados, produtora de esports: https://www.arretados.com.br
- Contato: {URL}/contato

## Páginas
{lista(0)}
## English
{lista(1)}
## Español
{lista(2)}''')
grava('site.webmanifest', json.dumps({'name': 'Wolfz', 'short_name': 'Wolfz', 'lang': 'pt-BR', 'start_url': '/', 'display': 'browser', 'background_color': '#12151C', 'theme_color': '#12151C', 'icons': [{'src': f'/icone-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png'} for n in (192, 512)]}, ensure_ascii=False))
grava('404.html', f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Página não encontrada | Wolfz</title><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/estilo.css?v={v('estilo.css')}"></head><body><main class="perdida"><img src="/img/logo.webp" alt="Wolfz" width="96" height="96"><h1>Esta página não existe</h1><p>O endereço pode ter mudado. Volte ao início ou fale direto com o Wolfz.</p><div class="bts"><a class="bt" href="/">Ir para o início</a><a class="bt linha" href="/contato">Falar com o Wolfz</a></div></main></body></html>
''')
print('ok', len(P) * 3, 'páginas')
