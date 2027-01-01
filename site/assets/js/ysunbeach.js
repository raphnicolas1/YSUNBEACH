/* Ysunbeach · interações em JS puro (mesmo padrão do tema Ipanema, sem jQuery).
   A sacola aqui é só demonstração: na loja, quem cuida dela é a Nuvemshop. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const real = (v) => "R$ " + v.toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0 });
  const guarda = {
    le(k, d) { try { return JSON.parse(localStorage.getItem("ysb-" + k)) ?? d; } catch { return d; } },
    poe(k, v) { try { localStorage.setItem("ysb-" + k, JSON.stringify(v)); } catch { /* sem armazenamento */ } },
  };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* recado rápido */
  let some;
  const recado = (t) => {
    const r = $("#recado"); r.textContent = t; r.hidden = false;
    clearTimeout(some); some = setTimeout(() => (r.hidden = true), 4200);
  };

  /* janelas */
  $$("[data-abre]").forEach((b) => b.addEventListener("click", () => $("#" + b.dataset.abre).showModal()));
  $$("dialog").forEach((d) => d.addEventListener("click", (e) => {
    if (e.target === d || e.target.closest("[data-fecha]")) d.close();
  }));

  /* sacola */
  let sacola = guarda.le("sacola", []);
  const desenha = () => {
    const n = sacola.length, c = $("#conta");
    c.textContent = n; c.hidden = !n;
    $("#sacola-lista").innerHTML = n
      ? sacola.map((i, x) => `<div class="item"><img src="${esc(i.img)}" alt="" width="84" height="112"><div><b>${esc(i.nome)}</b><small>${esc(i.cor)}, veste ${i.veste.join(" a ")}</small><button type="button" data-tira="${x}">Remover</button></div><strong>${real(i.preco)}</strong></div>`).join("")
      : `<div class="vazio"><p>Sua sacola está vazia.</p><a class="bt" href="colecao.html">Ver as peças</a></div>`;
    $("#sacola-pe").hidden = !n;
    $("#sacola-total").textContent = real(sacola.reduce((s, i) => s + i.preco, 0));
    guarda.poe("sacola", sacola);
    document.dispatchEvent(new Event("sacola"));
  };
  $("#sacola-lista").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tira]"); if (!b) return;
    sacola.splice(+b.dataset.tira, 1); desenha();
  });
  $("#finaliza").addEventListener("click", () => recado("Protótipo: nenhuma compra foi feita. Na loja, aqui abre o checkout."));

  /* número que a cliente veste: vale para o site todo */
  let numero = guarda.le("numero", 0);
  const serve = (el) => el.dataset.veste.split(";").some((v) => { const [a, b] = v.split("-"); return numero >= +a && numero <= +b; });
  const pecas = (n) => (n === 1 ? "1 peça" : n + " peças");
  const troca = (fn) => (document.startViewTransition && !matchMedia("(prefers-reduced-motion:reduce)").matches ? document.startViewTransition(fn) : fn());

  const ops = $$(".num__ops input");
  const marca = () => ops.forEach((i) => (i.checked = +i.value === numero));
  marca();

  /* página inicial: sem número mostra a vitrine; com número mostra tudo que serve */
  const vit = $("#vitrine");
  if (vit) {
    const cards = $$(".selo", vit);
    const filtra = () => {
      let n = 0;
      cards.forEach((c) => { const v = numero ? serve(c) : !c.hasAttribute("data-extra"); c.hidden = !v; n += v; });
      $("#num-res").textContent = numero ? `${pecas(n)} no ${numero}, prontas para envio.`.replace("1 peça no " + numero + ", prontas", "1 peça no " + numero + ", pronta") : "";
    };
    filtra();
    ops.forEach((i) => i.addEventListener("change", () => { numero = +i.value; guarda.poe("numero", numero); troca(filtra); }));
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { vit.classList.add("viu"); o.disconnect(); } }, { rootMargin: "0px 0px -12% 0px" }).observe(vit);
  }

  /* busca */
  const limpa = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  $("#form-busca").addEventListener("submit", (e) => {
    e.preventDefault();
    const t = limpa($("#q").value); if (!t) return;
    $("#busca").close();
    location.href = "colecao.html#busca-" + t.replace(/ /g, "-");
  });

  /* catálogo */
  const cat = $("#catalogo");
  if (cat) {
    const cards = $$(".selo", cat), abas = $$(".abas button");
    let tipo = "", tecido = "", termo = "";
    // o filtro vem no endereço: #tipo-croche, #tecido-tule ou #busca-hot-pant
    const leEndereco = () => {
      const [, k, v] = location.hash.match(/^#(tipo|tecido|busca)-([\w-]+)$/) || [];
      tipo = k === "tipo" ? v : ""; tecido = k === "tecido" ? v : ""; termo = k === "busca" ? v.replace(/-/g, " ") : "";
    };
    const endereco = (h) => { try { history.replaceState(null, "", h || location.pathname); } catch { /* quadro restrito */ } };
    leEndereco();
    const filtra = () => {
      let n = 0;
      cards.forEach((c) => {
        const v = (!tipo || c.dataset.grupo.split(" ").includes(tipo)) && (!tecido || c.dataset.tecido === tecido) &&
          (!termo || limpa(c.dataset.busca).includes(limpa(termo))) && (!numero || serve(c));
        c.hidden = !v; n += v;
      });
      abas.forEach((b) => b.setAttribute("aria-pressed", b.dataset.tipo === tipo && !tecido && !termo));
      const aba = abas.find((b) => b.dataset.tipo === tipo);
      $("#cat-titulo").textContent = termo ? `Busca: ${termo}` : tecido ? $("#catalogo").dataset["t" + tecido] : tipo ? aba.textContent : "Todas as peças";
      $("#cat-conta").textContent = pecas(n) + (numero ? ` no ${numero}` : "") + ". Uma unidade de cada.";
      $("#cat-vazio").hidden = n > 0;
      $$(".topo nav a").forEach((a) => a.toggleAttribute("aria-current", tipo && a.hash === "#tipo-" + tipo));
    };
    filtra();
    addEventListener("hashchange", () => { leEndereco(); troca(filtra); scrollTo(0, 0); });
    abas.forEach((b) => b.addEventListener("click", () => {
      tipo = b.dataset.tipo; tecido = termo = "";
      endereco(tipo && "#tipo-" + tipo); troca(filtra);
    }));
    ops.forEach((i) => i.addEventListener("change", () => { numero = +i.value; guarda.poe("numero", numero); troca(filtra); }));
    $("#cat-limpa").addEventListener("click", () => { numero = 0; tipo = tecido = termo = ""; guarda.poe("numero", 0); marca(); endereco(); troca(filtra); });
  }

  /* cartão-postal: vira sozinho ao aparecer e depois por clique */
  const cartao = $("#cartao");
  if (cartao) {
    const vira = () => { const v = cartao.classList.toggle("virado"); $(".cartao__verso", cartao).toggleAttribute("inert", !v); };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) vira();
    else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); setTimeout(vira, 900); } }, { threshold: 0.55 }).observe(cartao);
    $("#vira").addEventListener("click", vira);
  }

  /* página do produto */
  const prod = $("#produto");
  if (prod) {
    const p = JSON.parse($("#dados").textContent), trilho = $(".gal__t"), minis = $$(".gal__m button");
    const vai = (i) => trilho.scrollTo({ left: i * trilho.clientWidth, behavior: "smooth" });
    minis.forEach((b, i) => b.addEventListener("click", () => vai(i)));
    trilho.addEventListener("scroll", () => {
      const a = Math.round(trilho.scrollLeft / trilho.clientWidth);
      minis.forEach((b, i) => b.setAttribute("aria-current", i === a));
    }, { passive: true });

    let v = p.var[0];
    const regua = $$(".regua__l button"), compra = $$("[data-compra]");
    const pinta = () => {
      const [a, b] = v.veste;
      regua.forEach((t) => { const n = +t.value; t.classList.toggle("ok", n >= a && n <= b); t.setAttribute("aria-pressed", n === numero); });
      $("#veste").textContent = `Veste do ${a} ao ${b}`;
      $("#serve").textContent = !numero ? "Toque no seu número para conferir." : numero >= a && numero <= b ? `Serve no seu ${numero}.` : `Não é o ideal para o ${numero}. Veja outras peças no seu número.`;
      const ja = sacola.some((i) => i.id === p.id && i.cor === v.cor);
      compra.forEach((c) => { c.textContent = ja ? "Já está na sacola" : "Colocar na sacola"; c.disabled = ja; });
      $(".gal .carimbo").classList.toggle("bateu", ja);
      $("#zap-prod").href = "https://wa.me/5591985993072?text=" + encodeURIComponent(`Oi! Tenho uma dúvida sobre: ${p.nome} (${v.cor}, ${a} a ${b}).`);
    };
    regua.forEach((t) => t.addEventListener("click", () => { numero = numero === +t.value ? 0 : +t.value; guarda.poe("numero", numero); pinta(); }));
    $$(".cores input").forEach((r) => r.addEventListener("change", () => { v = p.var[+r.value]; if (v.foto) vai(v.foto - 1); pinta(); }));
    compra.forEach((c) => c.addEventListener("click", () => {
      sacola.push({ id: p.id, nome: p.nome, preco: p.preco, cor: v.cor, veste: v.veste, img: `assets/img/p/${p.id}-${v.foto || 1}-480.webp` });
      desenha();
      const s = $("#bt-sacola"); s.classList.remove("pulou"); void s.offsetWidth; s.classList.add("pulou");
      setTimeout(() => $("#sacola").showModal(), 750);
    }));
    document.addEventListener("sacola", pinta);
    pinta();
    new IntersectionObserver((e) => $(".barra").classList.toggle("on", !e[0].isIntersecting)).observe($(".ficha__b"));
  }

  $("#news").addEventListener("submit", (e) => { e.preventDefault(); recado("Protótipo: seu e-mail não foi enviado nem guardado."); });
  desenha();
})();
