// Interações da home. Tudo é melhoria progressiva: sem JS, o conteúdo aparece e os links funcionam.

const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* WhatsApp comercial: abre em nova aba; se o navegador bloquear, abre na mesma */
const WA = document.body.dataset.wa || 'https://wa.me/555491712703';
function abrirWhats(texto: string) {
  const url = `${WA}?text=${encodeURIComponent(texto)}`;
  // window.open com 'noopener' sempre devolve null; abre normal e corta o vínculo depois
  const janela = window.open(url, '_blank');
  if (janela) janela.opener = null;
  else window.location.href = url;
  return url;
}

/* Revelação na rolagem + gatilhos de mapa, gráfico e contador */
const io = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      const alvos = el.dataset.revealProxy !== undefined ? [...el.querySelectorAll(':scope > [data-reveal="mask"]')] : [el];
      alvos.forEach((a) => a.classList.add('is-in'));
      if (el.matches('[data-contador]')) contar(el);
      io.unobserve(el);
    }
  },
  { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
);
document.querySelectorAll<HTMLElement>('[data-reveal], [data-mapa], [data-grafico], [data-contador]').forEach((el) => {
  if (el.dataset.reveal === 'mask' && el.parentElement) {
    el.parentElement.dataset.revealProxy = '';
    io.observe(el.parentElement);
  } else io.observe(el);
});

function contar(el: HTMLElement) {
  const fim = Number(el.dataset.contador);
  if (reduz || !fim) return;
  const t0 = performance.now();
  const dur = 1400;
  const passo = (t: number) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = String(Math.round(fim * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/* Cabeçalho: sólido após o hero, some ao descer e volta ao subir */
const cab = document.querySelector<HTMLElement>('[data-cab]');
const linha = document.querySelector<HTMLElement>('[data-linha]');
let ultimoY = window.scrollY;
function aoRolar() {
  const y = window.scrollY;
  if (cab) {
    cab.classList.toggle('is-solid', y > window.innerHeight * 0.55);
    const menuAberto = cab.classList.contains('is-menu');
    const buscaAberta = !!cab.querySelector('.busca:focus-within');
    cab.classList.toggle('is-hidden', y > 600 && y > ultimoY + 4 && !menuAberto && !buscaAberta);
    if (y < ultimoY - 4) cab.classList.remove('is-hidden');
  }
  if (linha) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    linha.style.setProperty('--p', String(max > 0 ? y / max : 0));
  }
  ultimoY = y;
}
window.addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

/* Menu do celular */
const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
burger?.addEventListener('click', () => {
  const aberto = cab!.classList.toggle('is-menu');
  burger.setAttribute('aria-expanded', String(aberto));
  burger.querySelector('.sr-only')!.textContent = aberto ? 'Fechar menu' : 'Abrir menu';
});
document.querySelectorAll('#menu-principal a').forEach((a) =>
  a.addEventListener('click', () => {
    cab?.classList.remove('is-menu');
    burger?.setAttribute('aria-expanded', 'false');
  }),
);

/* Busca: lupa abre o campo; com texto, envia */
const busca = document.querySelector<HTMLFormElement>('[data-busca]');
if (busca) {
  const campo = busca.querySelector('input')!;
  // Sem busca de catálogo no site por enquanto: o termo vai para o WhatsApp comercial
  busca.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const termo = campo.value.trim();
    if (!termo) {
      busca.classList.add('is-open');
      campo.focus();
      return;
    }
    abrirWhats(`Olá! Estou procurando: ${termo}`);
  });
  campo.addEventListener('input', () => busca.classList.toggle('is-open', !!campo.value));
  campo.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      campo.value = '';
      busca.classList.remove('is-open');
      campo.blur();
    }
  });
  campo.addEventListener('blur', () => {
    if (!campo.value) busca.classList.remove('is-open');
  });
}

/* Vitrine: filtros e setas */
document.querySelectorAll<HTMLElement>('[data-vitrine]').forEach((v) => {
  const trilho = v.querySelector<HTMLElement>('[data-trilho]')!;
  const cards = [...v.querySelectorAll<HTMLElement>('.pc[data-tipo]')];
  const [ant, prox] = [...v.querySelectorAll<HTMLButtonElement>('.seta-btn')];
  const atualizaSetas = () => {
    ant.disabled = trilho.scrollLeft < 8;
    prox.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 8;
  };
  v.querySelectorAll<HTMLButtonElement>('[data-filtro]').forEach((b) =>
    b.addEventListener('click', () => {
      v.querySelectorAll('[data-filtro]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filtro;
      cards.forEach((c) => (c.hidden = f !== 'todos' && c.dataset.tipo !== f));
      trilho.scrollTo({ left: 0, behavior: reduz ? 'auto' : 'smooth' });
      requestAnimationFrame(atualizaSetas);
    }),
  );
  [ant, prox].forEach((b) =>
    b.addEventListener('click', () => {
      const card = cards.find((c) => !c.hidden);
      const passo = (card?.offsetWidth ?? 280) + 18;
      trilho.scrollBy({ left: Number(b.dataset.dir) * passo * 2, behavior: reduz ? 'auto' : 'smooth' });
    }),
  );
  trilho.addEventListener('scroll', atualizaSetas, { passive: true });
  atualizaSetas();
});

/* Formulário: prepara o pedido no aplicativo de e-mail da pessoa. */
const form = document.querySelector<HTMLFormElement>('[data-form]');
if (form) {
  const rotulo = form.querySelector<HTMLElement>('[data-rotulo]')!;
  const radios = form.querySelectorAll<HTMLInputElement>('input[name="tipo"]');
  const msg = form.querySelector<HTMLTextAreaElement>('#f-msg')!;
  const sync = () => {
    const cot = form.querySelector<HTMLInputElement>('input[name="tipo"]:checked')?.value === 'cotacao';
    rotulo.textContent = cot ? 'Pedir cotação' : 'Agendar visita técnica';
  };
  radios.forEach((r) => r.addEventListener('change', sync));

  document.querySelectorAll<HTMLElement>('[data-intencao]').forEach((a) =>
    a.addEventListener('click', () => {
      const alvo = form.querySelector<HTMLInputElement>(`input[value="${a.dataset.intencao}"]`);
      if (alvo) alvo.checked = true;
      if (a.dataset.produto && !msg.value) msg.value = `Cotação de: ${a.dataset.produto}`;
      sync();
    }),
  );

  const erro = form.querySelector<HTMLElement>('[data-erro]')!;
  const ok = form.querySelector<HTMLElement>('[data-ok]')!;
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    let valido = true;
    form.querySelectorAll<HTMLInputElement>('[required]').forEach((c) => {
      const bad = c.type === 'checkbox' ? !c.checked : !c.value.trim() || !c.checkValidity();
      c.setAttribute('aria-invalid', String(bad));
      if (c.type === 'checkbox') c.closest('.consent')?.toggleAttribute('data-invalido', bad);
      if (bad) valido = false;
    });
    erro.hidden = valido;
    if (!valido) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    const d = new FormData(form);
    const v = (k: string) => String(d.get(k) ?? '').trim();
    const cot = v('tipo') === 'cotacao';
    const linhas = [
      cot ? 'Olá! Vim pelo site da Anay e quero pedir uma cotação.' : 'Olá! Vim pelo site da Anay e quero agendar uma visita técnica.',
      '',
      `Nome: ${v('nome')}`,
      `Empresa: ${v('empresa')}`,
      v('cargo') && `Cargo: ${v('cargo')}`,
      `Cidade: ${v('cidade')} / ${v('uf')}`,
      `E-mail: ${v('email')}`,
      `Telefone: ${v('telefone')}`,
      v('posto') && `Posto: ${v('posto')}`,
      v('mensagem') && `Mensagem: ${v('mensagem')}`,
    ];
    // mantém a linha em branco depois da saudação e descarta campos opcionais vazios
    const texto = linhas.filter((x, i) => x || i === 1).join('\n');
    const assunto = cot ? 'Pedido de cotação pelo site Anay' : 'Agendamento de visita técnica pelo site Anay';
    const url = `mailto:${form.dataset.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(texto)}`;
    const link = ok.querySelector<HTMLAnchorElement>('[data-ok-link]');
    if (link) link.href = url;
    window.location.href = url;
    // Destino extra opcional (ex.: CRM), quando houver endpoint configurado
    const endpoint = form.dataset.endpoint;
    if (endpoint) fetch(endpoint, { method: 'POST', body: d }).catch(() => {});
    form.querySelectorAll('.form__tipo, .form__campos, .consent, .form__enviar').forEach((el) => ((el as HTMLElement).hidden = true));
    ok.hidden = false;
    ok.focus();
  });
}

/* Barra fixa do celular some perto do formulário */
const barra = document.querySelector<HTMLElement>('[data-barra]');
const contato = document.getElementById('contato');
if (barra && contato) {
  new IntersectionObserver(([e]) => barra.classList.toggle('is-hidden', e.isIntersecting), { threshold: 0.05 }).observe(contato);
}

/* FAQ: no celular, só as perguntas ficam visíveis */
if (window.matchMedia('(max-width: 760px)').matches) {
  document.querySelectorAll<HTMLDetailsElement>('.faq details[open]').forEach((d) => (d.open = false));
  document.querySelectorAll<HTMLDetailsElement>('[data-acordeao]').forEach((d) => (d.open = false));
}
