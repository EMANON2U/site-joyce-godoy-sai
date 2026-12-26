(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const grande = matchMedia('(min-width: 900px)');
  const $$ = (s) => [...document.querySelectorAll(s)];

  const aviso = document.querySelector('.recesso');
  if (aviso && new Date() > new Date(aviso.dataset.fim + 'T23:59:59')) aviso.remove();

  const ondas = [
    'M0 21C70 1 140 1 203 13S320 29 390 9',
    'M0 10C97 30 214 27 281 12S359 2 390 8',
    'M0 24C117 18 164 0 257 5S351 21 390 18'
  ];
  $$('[class*="onda-"]').forEach((faixa) => {
    const d = ondas[Number(faixa.className.match(/onda-(\d)/)[1]) - 1];
    faixa.insertAdjacentHTML('afterbegin',
      `<svg class="onda" viewBox="0 0 390 30" preserveAspectRatio="none" aria-hidden="true"><path class="area" d="${d}L390 31L0 31Z"/><path class="borda" d="${d}"/></svg>`);
  });

  const barra = document.querySelector('.topo');
  const botoes = $$('.abertura .botao, #contato .botao');
  if ('IntersectionObserver' in window) {
    const aVista = new Set();
    barra.classList.add('sem-cta');
    const vigia = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? aVista.add(e.target) : aVista.delete(e.target)));
      barra.classList.toggle('sem-cta', aVista.size > 0);
    }, { rootMargin: '-68px 0px 0px 0px' });
    botoes.forEach((b) => vigia.observe(b));
  }

  const material = document.getElementById('material');
  const duvidas = document.getElementById('duvidas');
  const ordenar = () => (grande.matches ? duvidas.after(material) : duvidas.before(material));
  grande.addEventListener('change', ordenar);
  ordenar();

  const alvos = $$('.revela, .trilha');
  if ('IntersectionObserver' in window) {
    const olho = new IntersectionObserver((entradas) => {
      let ordem = 0;
      entradas.filter((e) => e.isIntersecting).forEach(({ target }) => {
        target.style.setProperty('--espera', `${Math.min(ordem++ * 0.08, 0.4)}s`);
        target.classList.add('visto');
        olho.unobserve(target);
        setTimeout(() => target.style.removeProperty('--espera'), 1400);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    alvos.forEach((el) => olho.observe(el));
  } else {
    alvos.forEach((el) => el.classList.add('visto'));
  }

  $$('details.abre').forEach((caixa) => {
    const titulo = caixa.querySelector('summary');
    const corpo = caixa.querySelector('.resposta');
    let animacao;
    titulo.addEventListener('click', (e) => {
      e.preventDefault();
      const abrir = !caixa.classList.contains('aberta');
      const de = caixa.open ? corpo.offsetHeight : 0;
      animacao?.cancel();
      caixa.classList.toggle('aberta', abrir);
      if (abrir) caixa.open = true;
      if (calmo.matches) { caixa.open = abrir; return; }
      animacao = corpo.animate(
        [{ height: `${de}px`, opacity: de ? 1 : 0 }, { height: `${abrir ? corpo.scrollHeight : 0}px`, opacity: abrir ? 1 : 0 }],
        { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }
      );
      animacao.onfinish = () => { caixa.open = abrir; animacao.cancel(); };
    });
  });

  const gaveta = document.getElementById('menu-cel');
  gaveta.addEventListener('click', (e) => { if (e.target.closest('a')) gaveta.hidePopover(); });
  grande.addEventListener('change', () => gaveta.matches(':popover-open') && gaveta.hidePopover());

  document.addEventListener('touchstart', () => {}, { passive: true });
  const topo = document.querySelector('.topo');
  const flores = $$('[data-deriva]');
  const links = $$('.menu a');
  const secoes = links.map((a) => document.querySelector(a.hash));
  let marcado = false;
  const rolar = () => {
    marcado = false;
    topo.classList.toggle('rolou', scrollY > 8);
    const meio = innerHeight * 0.4;
    links.forEach((a, i) => {
      const r = secoes[i].getBoundingClientRect();
      if (r.top <= meio && r.bottom > meio) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (calmo.matches || !grande.matches) return;
    flores.forEach((flor) => {
      const r = flor.parentElement.getBoundingClientRect();
      const longe = r.top + r.height / 2 - innerHeight / 2;
      const passo = Math.max(-26, Math.min(26, longe * Number(flor.dataset.deriva)));
      flor.style.setProperty('--deriva', `${passo.toFixed(1)}px`);
    });
  };
  addEventListener('scroll', () => { if (!marcado) { marcado = true; requestAnimationFrame(rolar); } }, { passive: true });
  addEventListener('resize', rolar);
  rolar();
})();
