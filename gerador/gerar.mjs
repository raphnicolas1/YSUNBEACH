// Gera as páginas do protótipo: node gerador/gerar.mjs
// Cada função de seção abaixo corresponde a uma futura section (.tpl) do tema Ipanema.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { produtos, grupos, tecidos, real } from "./produtos.mjs";

const site = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const numeros = [34, 36, 38, 40, 42, 44, 46];
const svg = (n) => fs.readFileSync(path.join(site, "assets/img", n), "utf8");
const attr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const por = (id) => produtos.find((p) => p.id === id);
const veste = (p) => { const u = [...new Set(p.var.map((v) => v.veste.join(" a ")))]; return "Veste " + u.join(" e "); };
const pag = (p) => `produto-${p.id}.html`;

const icone = {
  busca: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  conta: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.500-6s6.700 2 7.500 6"/></svg>',
  sacola: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12.500H4L5 8Z"/><path d="M8.500 10.500V7a3.500 3.500 0 0 1 7 0v3.500"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  fecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  zap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a9.900 9.900 0 0 0-8.500 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-3.100.8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.300.8 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3Z"/></svg>',
};

// carimbo postal redondo, com as ondas do cancelamento
const carimbo = (id, meio, abaixo, ondas = true) => `<svg class="carimbo" viewBox="0 0 ${ondas ? 250 : 150} 150" aria-hidden="true"><defs><path id="${id}a" d="M21 75a54 54 0 0 1 108 0"/><path id="${id}b" d="M14 75a61 61 0 0 0 122 0"/></defs>
<g fill="none" stroke="currentColor" stroke-width="3"><circle cx="75" cy="75" r="71"${ondas ? "" : ' fill="#fff" fill-opacity=".9"'}/><circle cx="75" cy="75" r="45" stroke-width="2"/>${ondas ? '<path d="M150 50q12-9 24 0t24 0 24 0 24 0M152 67q12-9 24 0t24 0 24 0 22 0M152 84q12-9 24 0t24 0 24 0 22 0M150 101q12-9 24 0t24 0 24 0 24 0"/>' : ""}</g>
<g fill="currentColor" font-family="Figtree,sans-serif" font-weight="800" font-size="15" text-anchor="middle"><text letter-spacing="2.500"><textPath href="#${id}a" startOffset="50%">YSUNBEACH</textPath></text><text letter-spacing="2.500"><textPath href="#${id}b" startOffset="50%">BELÉM PARÁ</textPath></text></g>
<g fill="currentColor" font-family="Bevan,serif" text-anchor="middle"><text x="75" y="${abaixo ? 72 : 82}" font-size="${abaixo ? 19 : 21}">${meio}</text>${abaixo ? `<text x="75" y="93" font-size="19">${abaixo}</text>` : ""}</g></svg>`;

const foto = (p, n, { sizes = "(max-width:700px) 46vw, (max-width:900px) 30vw, 320px", pressa = false, alt = "" } = {}) =>
  `<img src="assets/img/p/${p.id}-${n}-480.webp" srcset="assets/img/p/${p.id}-${n}-480.webp 480w, assets/img/p/${p.id}-${n}-960.webp 960w" sizes="${sizes}" alt="${attr(alt)}"${pressa ? "" : ' loading="lazy"'} decoding="async">`;

const selo = (p, { extra = false, i = 0, classe = "", enfeite = "", pressa = false } = {}) => `<a class="selo ${classe}" href="${pag(p)}" style="--i:${i}" data-veste="${p.var.map((v) => v.veste.join("-")).join(";")}" data-grupo="${p.grupo.join(" ")}" data-tecido="${p.tecido}" data-busca="${attr([p.nome, p.frase, tecidos[p.tecido], ...p.var.map((v) => v.cor), ...p.det].join(" "))}"${extra ? " data-extra" : ""}>
  <span class="selo__papel"><span class="selo__foto">${foto(p, 1, { pressa, alt: `${p.nome}, ${p.var[0].cor.toLowerCase()}` })}${p.fotos > 1 && !classe ? foto(p, 2) : ""}</span>
  <span class="selo__pe"><span class="selo__nome">${p.nome}</span><span class="selo__valor">${real(p.preco)}</span><span class="selo__veste">${veste(p)}</span></span></span>${enfeite}</a>`;

const escolhe = (rotulo) => `<fieldset class="num__ops"><legend class="so-leitor">${rotulo}</legend>
  <label class="todos"><input type="radio" name="numero" value="0" checked><span>Todos</span></label>
  ${numeros.map((n) => `<label><input type="radio" name="numero" value="${n}"><span>${n}</span></label>`).join("")}</fieldset>`;

const nav = Object.entries(grupos).map(([k, v]) => `<li><a href="colecao.html#tipo-${k}">${v}</a></li>`).join("");

const pagina = ({ titulo, desc, corpo, classe = "" }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipo: ${titulo}</title>
<meta name="description" content="${attr(desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#C5EBFF">
<link rel="icon" href="assets/img/simbolo.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/bevan.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/ysunbeach.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body class="${classe}">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<p class="previa"><strong>Protótipo.</strong> Esta não é a loja oficial.</p>
<p class="aviso">Enviamos para todo o Brasil. Troca em até 7 dias.</p>
<header class="topo"><div class="larg topo__in">
  <nav aria-label="Categorias"><ul>${nav}</ul></nav>
  <button class="ic abre-menu" type="button" data-abre="menu" aria-label="Abrir menu">${icone.menu}</button>
  <a class="topo__logo" href="index.html" aria-label="Ysunbeach, página inicial"><img src="assets/img/logo-completa.svg" alt="" width="94" height="62"></a>
  <div class="topo__ac">
    <button class="ic" type="button" data-abre="busca" aria-label="Buscar">${icone.busca}</button>
    <a class="ic conta" href="https://ysunbeach.lojavirtualnuvem.com.br/account/login/" aria-label="Minha conta">${icone.conta}</a>
    <button class="ic" type="button" id="bt-sacola" data-abre="sacola" aria-label="Abrir sacola">${icone.sacola}<b id="conta" hidden>0</b></button>
  </div>
</div></header>
<main id="conteudo">
${corpo}
</main>
${rodape()}
<a class="zap" href="https://wa.me/5591985993072" aria-label="Falar com a Ysunbeach no WhatsApp">${icone.zap}</a>
<dialog class="gaveta" id="sacola" aria-labelledby="sacola-t">
  <div class="gaveta__c"><h2 id="sacola-t">Sua sacola</h2><button class="ic" type="button" data-fecha aria-label="Fechar sacola">${icone.fecha}</button></div>
  <div class="gaveta__l" id="sacola-lista"></div>
  <div class="gaveta__p" id="sacola-pe" hidden><div class="tot"><span>Subtotal</span><strong id="sacola-total"></strong></div><p>Protótipo: nenhuma compra é feita aqui. Na loja, o frete é calculado pelo CEP no próximo passo.</p><button class="bt" type="button" id="finaliza">Finalizar compra</button></div>
</dialog>
<dialog class="gaveta esq menu" id="menu" aria-label="Menu">
  <div class="gaveta__c"><img src="assets/img/logo-nome.svg" alt="Ysunbeach" width="150" height="40"><button class="ic" type="button" data-fecha aria-label="Fechar menu">${icone.fecha}</button></div>
  <ul><li><a href="colecao.html">Todas as peças</a></li>${nav}</ul>
  <ul class="peq"><li><a href="index.html#giovanna" data-fecha>Quem faz a Ysunbeach</a></li><li><a href="index.html#duvidas" data-fecha>Envio, troca e pagamento</a></li><li><a href="https://ysunbeach.lojavirtualnuvem.com.br/account/login/">Minha conta</a></li><li><a href="https://wa.me/5591985993072">WhatsApp</a></li></ul>
</dialog>
<dialog class="busca" id="busca" aria-labelledby="busca-l"><form id="form-busca"><div style="flex:1;min-width:0"><label id="busca-l" for="q">O que você procura?</label><div style="display:flex;gap:10px"><input id="q" name="q" type="search" placeholder="Hot pant, crochê, vermelho…" required><button class="bt">Buscar</button></div></div></form></dialog>
<div class="recado" id="recado" role="status" hidden></div>
<script src="assets/js/ysunbeach.js" defer></script>
</body>
</html>
`;

const partes = svg("logo-nome.svg").match(/<path[^>]* d="([^"]+)"/)[1];
const rodape = () => `<footer class="rod"><div class="larg">
  <div class="rod__g">
    <div class="rod__news"><h3>Saiba quando chegar peça nova</h3><p>Como é uma unidade de cada, quem fica sabendo antes escolhe primeiro.</p>
      <form id="news"><label class="so-leitor" for="email">Seu e-mail</label><input id="email" type="email" name="email" placeholder="Seu e-mail" autocomplete="email" required><button class="bt">Quero saber</button></form></div>
    <div><h3>Ajuda</h3><ul><li><a href="index.html#duvidas">Envio e prazo</a></li><li><a href="https://ysunbeach.lojavirtualnuvem.com.br/trocas-e-devolucoes/">Trocas e devoluções</a></li><li><a href="https://ysunbeach.lojavirtualnuvem.com.br/como-comprar/">Como comprar</a></li><li><a href="https://ysunbeach.lojavirtualnuvem.com.br/politica-de-privacidade/">Política de privacidade</a></li></ul></div>
    <div><h3>Fale com a gente</h3><ul><li><a href="https://wa.me/5591985993072">WhatsApp (91) 98599-3072</a></li><li><a href="https://www.instagram.com/ysunbeach/">Instagram @ysunbeach</a></li><li><a href="mailto:ysunbeach@gmail.com">ysunbeach@gmail.com</a></li></ul></div>
  </div>
  <svg class="rod__marca" viewBox="270 1170 2470 660" role="img" aria-label="Ysunbeach"><path fill-rule="evenodd" d="${partes}"/></svg>
  <div class="rod__fim"><span>© 2027 Ysunbeach, Giovanna Parente</span><span>Belém, Pará</span><span>Site feito por <strong>Raphael Nicolas</strong></span></div>
</div></footer>`;

/* ---------- seções da página inicial ---------- */
const raios = Array.from({ length: 8 }, (_, i) => `<rect x="94.500" y="2" width="11" height="34" rx="5.500" transform="rotate(${i * 45} 100 100)"/>`).join("");
const capa = () => `<section class="capa">
  <svg class="capa__sol" viewBox="0 0 200 200" fill="#FFC928" aria-hidden="true"><circle cx="100" cy="100" r="53"/><g>${raios}</g></svg>
  <h1><span>O verão de </span><strong class="letreiro" data-t="Belém">Belém</strong><span> vai pelo correio</span></h1>
  <div class="capa__mar"><div class="onda onda-1"></div><div class="onda onda-2"></div>
    <p>Biquínis, maiôs e saídas de praia escolhidos um a um pela Giovanna e enviados para todo o Brasil.</p>
    <div class="capa__bts"><a class="bt" href="#numero">Achar no meu número</a><a class="bt bt-liso" href="colecao.html">Ver todas as peças</a></div>
  </div>
  <div class="capa__selos">${["yara", "babadinho", "thalita-bicolor", "anita"].map((id, i) => selo(por(id), { classe: "s" + (i + 1), pressa: true, enfeite: i === 2 ? carimbo("cp", "2027") : "" })).join("")}</div>
</section>`;

const vitrine = () => `<section class="sec" id="numero"><div class="larg">
  <div class="num"><div><h2>Que número você veste?</h2><p class="num__txt">Temos uma unidade de cada peça. Escolha o seu número e veja só o que serve em você.</p></div>
  ${escolhe("Seu número")}<p class="num__res" id="num-res" aria-live="polite"></p></div>
  <div class="grade cai" id="vitrine">${produtos.map((p, i) => selo(p, { extra: i > 7, i: i % 8 })).join("")}</div>
  <p class="mais"><a class="link" href="colecao.html">Ver as ${produtos.length} peças da loja</a></p>
</div></section>`;

const conta = (g) => { const n = produtos.filter((p) => p.grupo.includes(g)).length; return n === 1 ? "1 peça" : n + " peças"; };
const categorias = () => `<section class="sec" style="padding-top:0"><div class="larg">
  <div class="sec__cab"><h2>Da areia à academia</h2></div>
  <div class="cats">${[["biquinis", "thalita-bicolor", 1, "50% 20%"], ["saidas", "longo", 1, "50% 30%"], ["croche", "top-croche", 1, "50% 30%"], ["maios", "mykonos", 1, "50% 40%"], ["fitness", "runner", 2, "50% 25%"]]
    .map(([g, id, n, pos]) => `<a class="cat" href="colecao.html#tipo-${g}" style="--p:${pos}">${foto(por(id), n, { sizes: "(max-width:700px) 92vw, 480px" })}<span>${grupos[g]}<small>${conta(g)}</small></span></a>`).join("")}</div>
</div></section>`;

const tecido = () => `<section class="sec tec"><div class="larg">
  <div class="sec__cab"><h2>Como cada tecido é no corpo</h2><p>Comprar biquíni sem tocar dá insegurança. Aqui vai o que você sentiria na mão.</p></div>
  <div class="tec__l">${[
    ["gloss", "bianca", 4, "Brilho acetinado de verdade, com proteção UVA e UVB."],
    ["suplex", "virginia", 2, "Toque macio, forro duplo e zero transparência. 92% poliéster e 8% elastano."],
    ["croche", "top-croche", 3, "Feito à mão com fios de alta qualidade. Nenhuma sai exatamente igual à outra."],
    ["tule", "gringo", 2, "Leve e fluido, com elastano. Cobre sem esconder o biquíni."],
  ].map(([t, id, n, txt]) => `<a class="tec__i" href="colecao.html#tecido-${t}">${foto(por(id), n, { sizes: "(max-width:900px) 46vw, 520px" })}<div class="tec__t"><h3>${tecidos[t]}</h3><p>${txt}</p></div></a>`).join("")}</div>
</div></section>`;

const postal = () => `<section class="postal" id="giovanna"><div class="larg">
  <h2 class="so-leitor">Quem faz a Ysunbeach</h2>
  <div class="cartao" id="cartao"><div class="cartao__g">
    <div class="cartao__frente" aria-hidden="true">${foto(por("longo"), 3, { sizes: "980px" })}<strong>Saudações<br>de Belém</strong></div>
    <div class="cartao__verso">
      <div class="cartao__msg"><p>Oi! Eu sou a Giovanna Yasmin, tenho 20 anos e estudo Pedagogia na UFPA.</p><p>A Ysunbeach nasceu do meu amor pelo sol e pelo mar. Escolho cada peça com cuidado, pensando em corpos e estilos diferentes, para você se sentir bonita e segura na praia ou fora dela.</p><p>Aqui, o verão é um estado de espírito.</p><p class="ass">Giovanna</p></div>
      <div class="cartao__end"><div class="selo"><div class="selo__papel"><div class="selo__foto"><img src="assets/img/simbolo.svg" alt="" width="100" height="60"></div></div></div>${carimbo("cg", "2027")}
        <div class="linhas"><span>Para: você</span><span>Onde o verão nunca termina</span><span>Brasil</span></div></div>
    </div>
  </div></div>
  <button class="bt bt-liso postal__bt" type="button" id="vira">Virar o cartão</button>
</div></section>`;

const duvidas = () => `<section class="sec" id="duvidas"><div class="larg duv">
  <div class="duv__l"><h2>Antes de pedir</h2><p>Ficou alguma dúvida sobre tamanho, cor ou caimento? Chama a Giovanna no WhatsApp.</p><a class="link" href="https://wa.me/5591985993072">Perguntar no WhatsApp</a></div>
  <div>
    <details open><summary>Quanto tempo demora para chegar?</summary><div><p>Normalmente de 3 a 7 dias úteis depois que o pagamento é aprovado, conforme o frete escolhido. Em Belém, também entregamos por moto.</p></div></details>
    <details><summary>Quanto custa o frete?</summary><div><p>O valor é calculado pelo seu CEP e pelo total da compra, antes de você confirmar o pedido.</p></div></details>
    <details><summary>E se não servir?</summary><div><p>Você tem até 7 dias corridos depois de receber para pedir troca ou devolução. A peça precisa estar sem uso, sem lavagem, com etiqueta e na embalagem original. Dá para trocar por outra peça, ficar com crédito na loja ou receber o valor de volta, com o frete.</p></div></details>
    <details><summary>Como posso pagar?</summary><div><p>Aceitamos Pix e cartão. As opções aparecem na hora de finalizar a compra.</p></div></details>
    <details><summary>A peça pode voltar ao estoque?</summary><div><p>Trabalhamos com poucas unidades, e alguns modelos não têm reposição. Se você gostou e está no seu número, vale garantir.</p></div></details>
  </div>
</div></section>`;

/* ---------- páginas ---------- */
const inicio = pagina({ titulo: "Ysunbeach | Biquínis e moda praia de Belém para todo o Brasil", desc: "Biquínis, maiôs, saídas de praia e crochê escolhidos um a um em Belém do Pará. Enviamos para todo o Brasil.",
  corpo: [capa(), vitrine(), categorias(), tecido(), postal(), duvidas()].join("\n") });

const colecao = pagina({ titulo: "Todas as peças | Ysunbeach", desc: "Veja todas as peças da Ysunbeach e filtre pelo número que você veste.", corpo: `
<section class="cab-cat"><div class="larg"><h1 id="cat-titulo">Todas as peças</h1><p id="cat-conta" aria-live="polite"></p></div></section>
<div class="larg" style="padding-bottom:clamp(60px,8vw,110px)">
  <div class="filtros"><div class="abas" role="group" aria-label="Tipo de peça"><button type="button" data-tipo="" aria-pressed="true">Todas</button>${Object.entries(grupos).map(([k, v]) => `<button type="button" data-tipo="${k}" aria-pressed="false">${v}</button>`).join("")}</div>${escolhe("Seu número")}</div>
  <div class="grade" id="catalogo" ${Object.entries(tecidos).map(([k, v]) => `data-t${k}="${v}"`).join(" ")}>${produtos.map((p) => selo(p)).join("")}</div>
  <div class="vazio" id="cat-vazio" hidden><p>Nenhuma peça combina com esses filtros agora.</p><button class="bt" type="button" id="cat-limpa">Limpar filtros</button></div>
</div>` });

const toca = (a, b) => a.var.some((x) => b.var.some((y) => x.veste[0] <= y.veste[1] && y.veste[0] <= x.veste[1]));
const produto = (p) => {
  const rel = produtos.filter((o) => o !== p && toca(o, p)).sort((a, b) => b.grupo.some((g) => !p.grupo.includes(g)) - a.grupo.some((g) => !p.grupo.includes(g))).slice(0, 4);
  return pagina({ titulo: `${p.nome} | Ysunbeach`, desc: `${p.nome}: ${p.frase} ${veste(p)}. ${real(p.preco)}.`, classe: "com-barra", corpo: `
<div class="larg" id="produto">
  <script type="application/json" id="dados">${JSON.stringify({ id: p.id, nome: p.nome, preco: p.preco, var: p.var })}</script>
  <nav class="trilha" aria-label="Você está em"><a href="index.html">Início</a> / <a href="colecao.html#tipo-${p.grupo[0]}">${grupos[p.grupo[0]]}</a> / ${p.nome}</nav>
  <div class="prod">
    <div class="gal"><div class="gal__m">${Array.from({ length: p.fotos }, (_, i) => `<button type="button" aria-current="${i === 0}" aria-label="Ver foto ${i + 1}">${foto(p, i + 1, { sizes: "84px" })}</button>`).join("")}</div>
      <div class="selo"><div class="selo__papel"><div class="gal__t" tabindex="0" aria-label="Fotos do produto">${Array.from({ length: p.fotos }, (_, i) => foto(p, i + 1, { sizes: "(max-width:900px) 92vw, 640px", pressa: i === 0, alt: `${p.nome}, foto ${i + 1}` })).join("")}</div></div>${carimbo("cs", "NA", "SACOLA", false)}</div></div>
    <div class="ficha">
      <h1>${p.nome}</h1><p class="ficha__f">${p.frase}</p>
      <div class="ficha__p"><strong>${real(p.preco)}</strong><span class="ult">Última unidade${p.var.length > 1 ? " de cada cor" : ""}</span></div>
      ${p.aviso ? `<p class="obs">${p.aviso}</p>` : ""}
      ${p.var.length > 1 ? `<fieldset class="cores"><legend>Cor</legend>${p.var.map((v, i) => `<label><input type="radio" name="cor" value="${i}"${i ? "" : " checked"}><span>${v.cor}</span></label>`).join("")}</fieldset>` : ""}
      <div class="regua"><div class="regua__t"><b id="veste"></b>${p.var.length > 1 ? "" : `<span>Cor: ${p.var[0].cor.toLowerCase()}</span>`}</div>
        <div class="regua__l" role="group" aria-label="Escolha o seu número">${numeros.map((n) => `<button type="button" value="${n}" aria-pressed="false">${n}</button>`).join("")}</div><p id="serve" aria-live="polite"></p></div>
      <div class="ficha__b"><button class="bt" type="button" data-compra>Colocar na sacola</button><a class="bt bt-liso" id="zap-prod" href="https://wa.me/5591985993072">Tirar dúvida no WhatsApp</a></div>
      <details open><summary>Detalhes da peça</summary><div><ul>${p.det.map((d) => `<li>${d}</li>`).join("")}</ul></div></details>
      <details><summary>Envio</summary><div><p>Para todo o Brasil, normalmente de 3 a 7 dias úteis depois do pagamento aprovado. O frete é calculado pelo seu CEP na sacola.</p></div></details>
      <details><summary>Troca e devolução</summary><div><p>Até 7 dias corridos depois de receber, com a peça sem uso, sem lavagem e com etiqueta. Se não quiser trocar, devolvemos o valor pago, com o frete.</p></div></details>
    </div>
  </div>
  <section style="padding-bottom:clamp(60px,8vw,110px)"><div class="sec__cab"><h2>Também serve em quem veste ${p.var[0].veste.join(" a ")}</h2></div><div class="grade">${rel.map((r) => selo(r)).join("")}</div></section>
</div>
<div class="barra"><strong>${real(p.preco)}</strong><button class="bt" type="button" data-compra>Colocar na sacola</button></div>` });
};

fs.writeFileSync(path.join(site, "index.html"), inicio);
fs.writeFileSync(path.join(site, "colecao.html"), colecao);
produtos.forEach((p) => fs.writeFileSync(path.join(site, pag(p)), produto(p)));

// confere se toda imagem citada existe
const faltam = new Set();
for (const f of fs.readdirSync(site).filter((f) => f.endsWith(".html")))
  for (const [, u] of fs.readFileSync(path.join(site, f), "utf8").matchAll(/(assets\/[^"' ]+)/g)) if (!fs.existsSync(path.join(site, u))) faltam.add(u);
console.log(`${produtos.length + 2} páginas geradas.`, faltam.size ? "Faltam: " + [...faltam].join(", ") : "Nenhum arquivo faltando.");
