// Componente de foto: se a imagem faltar ou falhar, mostra um fundo com o nome.
function foto(chave, alt, prioridade = false) {
  const caixa = document.createElement('div');
  caixa.className = 'midia';
  caixa.dataset.nome = alt;
  const f = FOTOS[chave];
  if (!f) { caixa.classList.add('vazia'); return caixa; }
  const img = new Image();
  img.alt = alt;
  img.decoding = 'async';
  if (prioridade) img.fetchPriority = 'high'; else img.loading = 'lazy';
  img.onerror = () => { caixa.classList.add('vazia'); img.remove(); };
  img.src = f.src;
  caixa.append(img);
  return caixa;
}

document.querySelector('[data-foto="hero"]').append(foto('hero', 'Chef preparando um prato no fogo', true));

document.querySelector('#pratos').append(...PRATOS.map(([chave, nome, texto]) => {
  const card = document.createElement('article');
  card.className = 'prato revela';
  card.innerHTML = `<h3>${nome}</h3><p>${texto}</p>`;
  card.prepend(foto(chave, nome));
  return card;
}));

const lightbox = document.querySelector('#lightbox');
document.querySelector('#grade').append(...GALERIA.map(([chave, legenda]) => {
  const item = document.createElement('button');
  item.className = `item item-${chave} revela`;
  item.append(foto(chave, legenda));
  item.insertAdjacentHTML('beforeend', `<span>${legenda}</span>`);
  item.onclick = () => {
    const img = item.querySelector('img');
    if (!img) return;
    lightbox.querySelector('img').src = img.src;
    lightbox.querySelector('img').alt = legenda;
    lightbox.querySelector('p').textContent = legenda;
    lightbox.showModal();
  };
  return item;
}));
lightbox.onclick = (e) => { if (e.target.tagName !== 'IMG') lightbox.close(); };

document.querySelector('#creditos').innerHTML = Object.values(FOTOS)
  .filter(f => f && f.credito)
  .map(f => `<li><a href="${f.credito}" target="_blank" rel="noopener">${f.nome} (autor e licença)</a></li>`)
  .join('');

const topo = document.querySelector('#topo');
const botao = document.querySelector('.menu-btn');
const menu = (aberto) => {
  topo.classList.toggle('aberto', aberto);
  botao.setAttribute('aria-expanded', aberto);
  botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
};
botao.onclick = () => menu(!topo.classList.contains('aberto'));
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const rolar = () => topo.classList.toggle('solido', scrollY > 40);
addEventListener('scroll', rolar, { passive: true });
rolar();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('anima');
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.revela').forEach(el => obs.observe(el));
}
