{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = !calmo && matchMedia('(hover:hover)').matches;

/* passagem entre páginas com a logo */
const troca = $('#troca');
try { if (sessionStorage.getItem('troca')) { sessionStorage.removeItem('troca'); if (!calmo) troca.classList.add('vai'); } } catch (e) {}
document.addEventListener('click', e => {
  const l = $('.lingua'); if (l.open && !e.target.closest('.lingua')) l.open = false;
  const a = e.target.closest('a[href]'); if (!a || a.target || a.origin !== location.origin || a.pathname === location.pathname) return;
  try { sessionStorage.setItem('troca', 1); } catch (e) {}
});

/* títulos em palavras */
$$('.cab h2,.fim h2,.txt h1').forEach(h => {
  const w = h.textContent.trim().split(/\s+/); h.replaceChildren(...w.flatMap((t, i) => {
    const a = document.createElement('span'), b = document.createElement('span'); a.className = 'pl'; b.textContent = t; b.style.setProperty('--p', i); a.append(b); return i ? [' ', a] : [a];
  }));
});

/* números que contam */
function conta(b) {
  const fim = b.textContent, m = fim.match(/\d[\d.,]*/);
  if (calmo || !m || /m\d/.test(fim)) return;
  const n = m[0], dec = /[.,]\d{1,2}$/.test(n) ? n.split(/[.,]/).pop().length : 0, v = +n.replace(/[.,]/g, ''), sep = n.match(/[.,]/)?.[0] || '';
  const t0 = performance.now(), D = 1300;
  (function q(t) {
    const p = Math.min(1, (t - t0) / D); if (p === 1) { b.textContent = fim; return; }
    let x = String(Math.round(v * (1 - (1 - p) ** 4)));
    if (dec) x = x.padStart(dec + 1, '0').replace(new RegExp(`(\\d{${dec}})$`), sep + '$1'); else if (sep) x = x.replace(/(\d)(?=(\d{3})+$)/g, '$1' + sep);
    b.textContent = fim.replace(n, x); requestAnimationFrame(q);
  })(t0);
}

/* revelar ao rolar */
const olho = new IntersectionObserver(l => l.forEach(({ isIntersecting: v, target: e }) => {
  if (!v) return; e.classList.add('v'); olho.unobserve(e);
  const b = e.closest('.nums') && $('b', e); if (b) conta(b);
}), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.cab,.serv li,.fotos li,.cards li,.nums li,.ponte,.metade>*,.rapido,.gigas li,.cases li,.desce li,.duplas>div,.caso,.opcao,.anob li,.anob h3,.linha5 li,.jogos li,.cartoesrede a,.fim>*,.colunas>*').forEach(e => {
  e.dataset.r = e.matches('.metade>*:first-child,.duplas>div:first-child,.colunas>*:first-child') ? 'e' : e.matches('.metade>*,.duplas>div,.colunas>*') ? 'd' : '';
  e.style.setProperty('--i', e.matches('li,.opcao,.cartoesrede a') ? [...e.parentNode.children].indexOf(e) % 8 : 0);
  olho.observe(e);
});

/* as fotos começam a carregar antes de chegar na tela */
const antes = new IntersectionObserver(l => l.forEach(({ isIntersecting: v, target: e }) => { if (v) { $('img', e).loading = 'eager'; antes.unobserve(e); } }), { rootMargin: '1200px 0px' });
$$('.qd').forEach(e => { if ($('img[loading]', e)) antes.observe(e); });

/* foto da abertura acompanha o mouse; cartões inclinam */
if (mouse) {
  $$('.hero').forEach(h => { const f = $('.fundo', h); if (f) h.onpointermove = e => { f.style.setProperty('--mx', (e.clientX / innerWidth - .5) * -18 + 'px'); f.style.setProperty('--my', (e.clientY / innerHeight - .5) * -10 + 'px'); }; });
  $$('.serv a').forEach(a => {
    a.onpointermove = e => { const r = a.getBoundingClientRect(); a.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); a.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 9 + 'deg'); };
    a.onpointerleave = () => { a.style.removeProperty('--rx'); a.style.removeProperty('--ry'); };
  });
}

/* barra de leitura e fio da evolução */
const ds = $('.desce'), fio = $('.desce .fio');
const rola = () => {
  const m = document.documentElement.scrollHeight - innerHeight; $('#barra').style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`;
  if (ds) { const r = ds.getBoundingClientRect(); fio.style.setProperty('--f', Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / r.height))); }
};
addEventListener('scroll', rola, { passive: true }); rola();

/* menu do celular */
const topo = $('#topo'), abre = $('#abre');
const menu = v => { topo.classList.toggle('aberto', v); abre.setAttribute('aria-expanded', topo.classList.contains('aberto')); };
abre.onclick = () => menu(); addEventListener('keydown', e => { if (e.key === 'Escape') { menu(false); $('.lingua').open = false; } });
$$('.menu a').forEach(a => a.addEventListener('click', () => menu(false)));

/* redes: abas */
const abas = $$('[data-aba]');
if (abas.length) {
  const aba = k => { $$('.painel').forEach(p => p.hidden = p.id !== 'painel-' + k); abas.forEach(t => t.setAttribute('aria-selected', t.dataset.aba === k)); };
  const desce = b => $('#dados').scrollIntoView({ behavior: b });
  const vai = () => { const k = location.hash.slice(1); if ($('#painel-' + k)) { aba(k); desce('instant'); } };
  abas.forEach(t => t.onclick = e => { e.preventDefault(); aba(t.dataset.aba); history.replaceState(null, '', '#' + t.dataset.aba); });
  $$('a[href^="#"]').forEach(a => { const k = a.hash.slice(1); if (!a.dataset.aba && $('#painel-' + k)) a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.hash); aba(k); desce(calmo ? 'instant' : 'smooth'); }; });
  vai(); addEventListener('hashchange', vai);
}

/* pedidos */
const val = i => $('#' + i).value.trim(), rot = i => $(`label[for=${i}]`).textContent, zap = t => 'https://wa.me/5579999416016?text=' + encodeURIComponent(t);
const junta = (tipo, l) => [$(tipo).selectedOptions[0].textContent, ...l.filter(val).map(i => rot(i) + ': ' + val(i))];
const rapido = $('#rapido'), form = $('#form'), mail = $('#mail');
if (rapido) rapido.onsubmit = e => { e.preventDefault(); open(zap(junta('#rtipo', ['rnome', 'rempresa']).join('\n')), '_blank', 'noopener'); };
if (form) {
  const pre = () => { const k = location.hash.slice(1); if ([...$('#tipo').options].some(o => o.value === k)) $('#tipo').value = k; }; pre(); addEventListener('hashchange', pre);
  form.onsubmit = e => {
    e.preventDefault(); const l = junta('#tipo', ['nome', 'empresa', 'data', 'cidade', 'jogo', 'detalhe']), t = l.join('\n');
    $('#texto').textContent = t; $('#zap').href = zap(t);
    if (mail) mail.href = mail.href.split('?')[0] + '?subject=' + encodeURIComponent(l[0]) + '&body=' + encodeURIComponent(t);
    $('#pronta').hidden = false; $('#pronta').scrollIntoView({ block: 'nearest', behavior: calmo ? 'instant' : 'smooth' });
  };
}
}
