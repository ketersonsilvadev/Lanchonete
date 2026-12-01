// ============ 1) CONFIGURAÇÃO (o dono vai editar isso depois pelo painel) ============
const CONFIG = {
  nome: "Sabor da Esquina",
  sub: "Lanches, porções e bebidas · Entrega e retirada",
  aberto: true,
  whatsapp: "5512996137400",        // 55 + DDD + número
  chavePix: "exemplo@email.com",    // chave Pix do dono
  taxaEntrega: 5,
  produtos: [
    {id:1,cat:"Lanches",nome:"X-Burguer",desc:"Pão, hambúrguer, queijo e salada",preco:18,emoji:"🍔"},
    {id:2,cat:"Lanches",nome:"X-Salada",desc:"Hambúrguer, queijo, alface e tomate",preco:20,emoji:"🥪"},
    {id:3,cat:"Lanches",nome:"X-Bacon",desc:"Hambúrguer, queijo e bacon crocante",preco:24,emoji:"🥓"},
    {id:4,cat:"Lanches",nome:"Hot Dog Completo",desc:"Salsicha, purê, batata palha e molho",preco:14,emoji:"🌭"},
    {id:5,cat:"Porções",nome:"Batata Frita",desc:"Porção média, crocante",preco:22,emoji:"🍟"},
    {id:6,cat:"Porções",nome:"Isca de Frango",desc:"Porção com molho especial",preco:28,emoji:"🍗"},
    {id:7,cat:"Bebidas",nome:"Refrigerante Lata",desc:"350 ml, gelado",preco:6,emoji:"🥤"},
    {id:8,cat:"Bebidas",nome:"Suco Natural",desc:"Laranja, 400 ml",preco:8,emoji:"🍊"},
    {id:9,cat:"Bebidas",nome:"Água Mineral",desc:"500 ml",preco:4,emoji:"💧"},
    {id:10,cat:"Sobremesas",nome:"Pudim",desc:"Fatia de pudim caseiro",preco:9,emoji:"🍮"}
  ]
};

// ============ 2) ESTADO ============
const carrinho = {};                       // { idDoProduto: quantidade }
const dados = {nome:"", tipo:"entrega", endereco:"", obs:""};
let categoria = "Todos";

// ============ 3) FUNÇÕES AUXILIARES ============
const $ = (id) => document.getElementById(id);
const dinheiro = (n) => n.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const itens = () => CONFIG.produtos.filter(p => carrinho[p.id] > 0);
const subtotal = () => itens().reduce((s,p) => s + p.preco * carrinho[p.id], 0);
const frete = () => dados.tipo === "entrega" ? CONFIG.taxaEntrega : 0;
const total = () => subtotal() + frete();
const qtdTotal = () => itens().reduce((s,p) => s + carrinho[p.id], 0);

// ============ 4) CARDÁPIO ============
function renderCabecalho(){
  $("nome").textContent = CONFIG.nome;
  $("sub").textContent = CONFIG.sub;
  const b = $("aberto");
  b.textContent = CONFIG.aberto ? "Aberto agora" : "Fechado";
  b.classList.toggle("off", !CONFIG.aberto);
  const cats = ["Todos", ...new Set(CONFIG.produtos.map(p => p.cat))];
  $("chips").innerHTML = cats.map(c => `<button class="chip ${c===categoria?"on":""}" data-cat="${c}">${c}</button>`).join("");
}

function renderMenu(){
  const lista = CONFIG.produtos.filter(p => categoria === "Todos" || p.cat === categoria);
  const cats = [...new Set(lista.map(p => p.cat))];
  $("menu").innerHTML = cats.map(c => `
    <h2 class="cat">${c}</h2>
    ${lista.filter(p => p.cat === c).map(p => `
      <div class="item">
        <div class="emoji">${p.emoji}</div>
        <div class="info"><b>${p.nome}</b><small>${p.desc}</small><div class="price">${dinheiro(p.preco)}</div></div>
        ${carrinho[p.id] ? `
          <div class="step"><button data-menos="${p.id}">−</button><span>${carrinho[p.id]}</span><button data-mais="${p.id}">+</button></div>
        ` : `<button class="btn" data-mais="${p.id}">Adicionar</button>`}
      </div>`).join("")}
  `).join("");
  renderBarra();
}

function renderBarra(){
  const q = qtdTotal();
  $("bar").hidden = q === 0;
  $("barQtd").textContent = `Ver carrinho (${q})`;
  $("barTotal").textContent = dinheiro(subtotal());
}

function mudar(id, delta){
  carrinho[id] = Math.max(0, (carrinho[id] || 0) + delta);
  if (!carrinho[id]) delete carrinho[id];
  renderMenu();
  if (!$("overlay").hidden) etapa(1);
}

// ============ 5) CARRINHO → DADOS → PIX ============
function abrir(){ $("overlay").hidden = false; }
function fechar(){ $("overlay").hidden = true; }

function etapa(n){
  if (qtdTotal() === 0) return fechar();
  const s = $("sheet");
  if (n === 1){
    s.innerHTML = `
      <div class="sh-head"><h2>Seu pedido</h2><button class="x" data-fechar>✕</button></div>
      ${itens().map(p => `
        <div class="row">
          <div><b>${p.nome}</b><br><small>${dinheiro(p.preco)}</small></div>
          <div class="step"><button data-menos="${p.id}">−</button><span>${carrinho[p.id]}</span><button data-mais="${p.id}">+</button></div>
        </div>`).join("")}
      <div class="tot big"><span>Subtotal</span><span>${dinheiro(subtotal())}</span></div>
      <button class="btn full" data-etapa="2">Continuar</button>`;
  }
  if (n === 2){
    s.innerHTML = `
      <div class="sh-head"><h2>Seus dados</h2><button class="x" data-fechar>✕</button></div>
      <label for="fNome">Seu nome</label>
      <input type="text" id="fNome" autocomplete="name" value="">
      <label>Como vai receber?</label>
      <div class="opts">
        <div class="opt ${dados.tipo==="entrega"?"on":""}" data-tipo="entrega">🛵 Entrega</div>
        <div class="opt ${dados.tipo==="retirada"?"on":""}" data-tipo="retirada">🏪 Retirar no balcão</div>
      </div>
      <div id="boxEnd" ${dados.tipo==="entrega"?"":"hidden"}>
        <label for="fEnd">Endereço completo</label>
        <input type="text" id="fEnd" autocomplete="street-address" placeholder="Rua, número, bairro">
      </div>
      <label for="fObs">Observações (opcional)</label>
      <textarea id="fObs" rows="2" placeholder="Ex.: sem cebola"></textarea>
      <div class="err" id="erro"></div>
      <div class="gap">
        <button class="btn full" data-etapa="3">Ir para o pagamento</button>
        <button class="btn ghost full" data-etapa="1">Voltar</button>
      </div>`;
    $("fNome").value = dados.nome; $("fEnd").value = dados.endereco; $("fObs").value = dados.obs;
  }
  if (n === 3){
    s.innerHTML = `
      <div class="sh-head"><h2>Pagamento via Pix</h2><button class="x" data-fechar>✕</button></div>
      <div class="tot"><span>Subtotal</span><span>${dinheiro(subtotal())}</span></div>
      <div class="tot"><span>Entrega</span><span>${frete() ? dinheiro(frete()) : "Grátis"}</span></div>
      <div class="pixbox">
        <small>Valor a pagar</small>
        <div class="v">${dinheiro(total())}</div>
        <small>Chave Pix</small>
        <input type="text" id="pixKey" readonly value="${CONFIG.chavePix}">
        <button class="btn" data-copiar id="btnCopiar">Copiar chave Pix</button>
      </div>
      <ol>
        <li>Copie a chave e pague no app do seu banco</li>
        <li>Tire print do comprovante</li>
        <li>Toque no botão abaixo e anexe o comprovante no WhatsApp</li>
      </ol>
      <div class="gap">
        <button class="btn wa full" data-whats>Enviar comprovante no WhatsApp</button>
        <button class="btn ghost full" data-etapa="2">Voltar</button>
      </div>`;
  }
  abrir();
}

function salvarForm(){
  if (!$("fNome")) return;
  dados.nome = $("fNome").value.trim();
  dados.endereco = $("fEnd").value.trim();
  dados.obs = $("fObs").value.trim();
}

function validar(){
  salvarForm();
  let msg = "";
  if (!dados.nome) msg = "Informe seu nome.";
  else if (dados.tipo === "entrega" && !dados.endereco) msg = "Informe o endereço de entrega.";
  $("erro").textContent = msg;
  return !msg;
}

async function copiarPix(){
  const campo = $("pixKey");
  try { await navigator.clipboard.writeText(CONFIG.chavePix); }
  catch (e) { try { campo.select(); document.execCommand("copy"); } catch (e2) {} }
  $("btnCopiar").textContent = "Copiado ✓";
}

// ============ 6) WHATSAPP ============
function enviarWhats(){
  const linhas = itens().map(p => `${carrinho[p.id]}x ${p.nome} — ${dinheiro(p.preco * carrinho[p.id])}`);
  const msg = [
    `*Novo pedido — ${CONFIG.nome}*`,
    `Cliente: ${dados.nome}`,
    dados.tipo === "entrega" ? `Entrega: ${dados.endereco}` : `Retirada no balcão`,
    ``, ...linhas, ``,
    `Entrega: ${frete() ? dinheiro(frete()) : "grátis"}`,
    `*Total: ${dinheiro(total())}*`,
    dados.obs ? `Obs: ${dados.obs}` : "",
    ``, `Pagamento: Pix. Segue o comprovante:`
  ].filter((l, i, a) => l !== "" || a[i-1] !== "").join("\n");
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ============ 7) EVENTOS (um só ouvinte para a página toda) ============
document.addEventListener("click", (e) => {
  const t = e.target.closest("button, .opt");
  if (!t) return;
  const d = t.dataset;
  if (d.cat) { categoria = d.cat; renderCabecalho(); renderMenu(); }
  else if (d.mais) mudar(+d.mais, 1);
  else if (d.menos) mudar(+d.menos, -1);
  else if (t.id === "verCarrinho") {
    if (!CONFIG.aberto) return alert("Estamos fechados no momento.");
    etapa(1);
  }
  else if (d.fechar !== undefined) fechar();
  else if (d.tipo) { salvarForm(); dados.tipo = d.tipo; etapa(2); }
  else if (d.etapa) {
    const n = +d.etapa;
    if (n === 3 && !validar()) return;
    if (n !== 3) salvarForm();
    etapa(n);
  }
  else if (d.copiar !== undefined) copiarPix();
  else if (d.whats !== undefined) enviarWhats();
});
$("overlay").addEventListener("click", (e) => { if (e.target.id === "overlay") fechar(); });

renderCabecalho();
renderMenu();
