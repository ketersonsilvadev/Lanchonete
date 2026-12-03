// 5) CONFIGURAÇÃO: troque pelo número real (55 + DDD + número, sem espaços).
const WHATSAPP = "5534900000000";

// 6) DADOS: o cardápio é uma lista (array) de categorias.
// Para mudar um preço ou adicionar um lanche, mexa só aqui; o site se refaz sozinho.
// "p" é o preço. Quando tem dois valores (único e combo), usamos uma lista [único, combo].
const CARDAPIO = [
  { nome: "Lanches", aviso: "", itens: [
    { n: "Super Mistão", d: "Pão, molho especial, presunto, mussarela, orégano, alface e tomate", p: 15 },
    { n: "Saladão", d: "Pão, molho especial, presunto, mussarela, hambúrguer, batata palha, milho, alface e tomate", p: 18.5 },
    { n: "Duplo Saladão", d: "Pão, molho especial, 1 presunto, 2 mussarelas, 2 hambúrgueres, batata palha, milho, alface e tomate", p: 21 },
    { n: "X-Egg", d: "Pão, molho especial, presunto, mussarela, 2 ovos, hambúrguer, batata palha, alface e tomate", p: 19 },
    { n: "Frangão", d: "Pão, molho especial, presunto, mussarela, frango, catupiry, batata palha, milho, alface e tomate", p: 25 },
    { n: "Churrasquinho", d: "Pão, molho especial, carne acebolada, mussarela, batata palha, alface e tomate", p: 27 },
    { n: "Tudão", d: "Pão, molho especial, presunto, mussarela, bacon, ovo, salsicha, hambúrguer, batata palha, alface e tomate", p: 22 },
    { n: "Triplo Tudão", d: "Pão, molho especial, 1 presunto, 2 mussarelas, bacon, ovo, salsicha, 3 hambúrgueres, batata palha, milho, alface e tomate", p: 26 },
    { n: "Combo Tudão", d: "Tudão + batata frita + refri 200 ml", p: 30 },
    { n: "X-Bacon", d: "Pão, molho especial, presunto, mussarela, hambúrguer, bacon, alface e tomate", p: 20 },
    { n: "Cachorro quente especial", d: "Pão, molho especial, mostarda, catchup, milho, cebola, tomate, alface, 2 salsichas, mussarela e batata palha", p: 18 }
  ]},
  { nome: "Artesanais", aviso: "O combo acompanha batata frita e refri lata (Kids: refri garrafinha de 200 ml).", itens: [
    { n: "Tasty Burguer", d: "Pão, maionese, hambúrguer de 190 g, queijo mussarela, cebola roxa, alface, tomate e molho especial", p: [26, 33] },
    { n: "Hambúrguer Perfeito", d: "Pão, catchup, alface, hambúrguer de 190 g, queijo cheddar, cebola caramelizada e bacon", p: [28, 35] },
    { n: "Duplo Bacon", d: "Pão, catchup, dois hambúrgueres de 120 g cada, queijo prato e bacon", p: [30, 37] },
    { n: "Costela", d: "Pão, molho barbecue, hambúrguer de 190 g, queijo cheddar e cebola roxa", p: [26, 33] },
    { n: "Onion Burguer", d: "Pão, molho barbecue, hambúrguer de 190 g, queijo mussarela, catupiry e cebola empanada", p: [28, 35] },
    { n: "Kids", d: "Pão, maionese, hambúrguer de 100 g e queijo mussarela", p: [18, 23] }
  ]},
  { nome: "Porções", aviso: "", itens: [
    { n: "Batata frita pequena", d: "", p: 13 },
    { n: "Batata frita grande", d: "", p: 18 },
    { n: "Batata frita com cheddar e bacon", d: "", p: 30 },
    { n: "Torre de batata", d: "Batata frita, bacon, calabresa, mussarela e catupiry", p: 55 },
    { n: "Porção mista pequena", d: "Carne, frango e batata frita, molho especial", p: 40 },
    { n: "Porção mista grande", d: "Carne, frango e batata frita, molho especial", p: 78 },
    { n: "Anéis de cebola empanada", d: "Acompanha molho especial ou barbecue", p: 28 },
    { n: "Nuggets de frango", d: "", p: 25 },
    { n: "Barca", d: "Carne, frango, batata frita, anéis de cebola, nuggets de frango, molho especial, molho barbecue, cheddar e catupiry", p: 95 },
    { n: "Carne acebolada", d: "Acompanha molho especial ou barbecue", p: 38 },
    { n: "Frango acebolado", d: "Acompanha molho especial ou barbecue", p: 35 }
  ]},
  { nome: "Bebidas", aviso: "", itens: [
    { n: "Coca-Cola lata", d: "350 ml", p: 6 }
  ]}
];

// 7) FUNÇÕES
const reais = (v) => "R$ " + v.toFixed(2).replace(".", ",");

// CARRINHO: uma lista que guarda o que o cliente escolheu.
// Cada item é um objeto: { nome, rotulo, valor, qtd }
const carrinho = [];
let tipo = 'entrega'; // 'entrega' ou 'retirada'
let pagamento = ''; // 'Pix', 'Cartão' ou 'Dinheiro' (vazio = ainda não escolheu)
const ENDERECO_LOJA = 'Rua Exemplo, 123 – Bairro, Cidade'; // troque pelo endereço real da lanchonete
const v = (id) => document.getElementById(id).value.trim(); // pega o texto de um campo

// Cria o botão "Adicionar". Os dados ficam em data-* e voltam no clique.
function botao(nome, rotulo, valor, texto) {
  return `<button class='pedir' data-n='${nome}' data-r='${rotulo}' data-v='${valor}' aria-label='Adicionar ${nome} ${rotulo}'>${texto}</button>`;
}

// Se o item já está no carrinho, soma 1. Se não, coloca na lista.
function adicionar(nome, rotulo, valor) {
  const existente = carrinho.find((i) => i.nome === nome && i.rotulo === rotulo);
  if (existente) existente.qtd++;
  else carrinho.push({ nome, rotulo, valor, qtd: 1 });
  atualizar();
}

// Soma (+1) ou tira (-1). Se chegar a zero, remove o item.
function mudarQtd(indice, delta) {
  carrinho[indice].qtd += delta;
  if (carrinho[indice].qtd <= 0) carrinho.splice(indice, 1);
  atualizar();
}

// Redesenha barra, painel, total e o link do WhatsApp sempre que o carrinho muda.
function atualizar() {
  const qtd = carrinho.reduce((soma, i) => soma + i.qtd, 0);
  const total = carrinho.reduce((soma, i) => soma + i.qtd * i.valor, 0);
  document.getElementById('barra').hidden = qtd === 0;
  if (qtd === 0) document.getElementById('painel').hidden = true;
  document.getElementById('barraQtd').textContent = `Ver pedido (${qtd} ${qtd === 1 ? 'item' : 'itens'})`;
  document.getElementById('barraTotal').textContent = reais(total);
  document.getElementById('total').textContent = reais(total);
  document.getElementById('itens').innerHTML = carrinho.map((it, i) =>
    `<div class='linha'><div>${it.nome}<small>${it.rotulo ? it.rotulo + ' · ' : ''}${reais(it.valor * it.qtd)}</small></div>` +
    `<div class='qtd'><button data-i='${i}' data-d='-1' aria-label='Tirar um'>−</button><span>${it.qtd}</span>` +
    `<button data-i='${i}' data-d='1' aria-label='Colocar mais um'>+</button></div></div>`
  ).join('');
  montarLink();
}

// Monta a mensagem do WhatsApp com o pedido, o tipo (entrega/retirada) e os dados.
function montarLink() {
  const total = carrinho.reduce((soma, i) => soma + i.qtd * i.valor, 0);
  const linhas = carrinho.map((i) => `${i.qtd}x ${i.nome}${i.rotulo ? ' (' + i.rotulo + ')' : ''} – ${reais(i.valor * i.qtd)}`);
  const dados = tipo === 'entrega'
    ? `🛵 Entrega\nNome: ${v('cNome')}\nEndereço: ${v('cRua')}, ${v('cBairro')}${v('cRef') ? ' (' + v('cRef') + ')' : ''}`
    : `🏪 Retirar no balcão\nNome: ${v('cNome')}`;
  const msg = `Olá! Quero fazer um pedido:\n${linhas.join('\n')}\nTotal: ${reais(total)}\n\n${dados}\nPagamento: ${pagamento ? pagamento + (pagamento === 'Dinheiro' && v('cTroco') ? ' (troco para ' + v('cTroco') + ')' : '') : '—'}`;
  document.getElementById('enviar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

// Desenha os itens de uma categoria na tela.
function mostrar(indice) {
  const cat = CARDAPIO[indice];
  document.getElementById("aviso").textContent = cat.aviso;
  document.getElementById("lista").innerHTML = cat.itens.map((it) => {
    // Se o preço é uma lista, são dois botões (só o lanche e combo). Senão, um só.
    const botoes = Array.isArray(it.p)
      ? botao(it.n, 'só o lanche', it.p[0], `+ Só o lanche ${reais(it.p[0])}`) +
         botao(it.n, 'combo', it.p[1], `+ Combo ${reais(it.p[1])}`)
      : botao(it.n, '', it.p, `+ ${reais(it.p)}`);
    return `<article class="item"><h3>${it.n}</h3>${it.d ? `<p>${it.d}</p>` : ""}<div class="precos">${botoes}</div></article>`;
  }).join("");
  document.querySelectorAll(".aba").forEach((b, i) => b.setAttribute("aria-selected", i === indice));
}

// Cria um botão de aba para cada categoria e mostra a primeira.
const abas = document.getElementById("abas");
CARDAPIO.forEach((cat, i) => {
  const b = document.createElement("button");
  b.className = "aba";
  b.setAttribute("role", "tab");
  b.textContent = cat.nome;
  b.addEventListener("click", () => mostrar(i));
  abas.appendChild(b);
});
mostrar(0);

// EVENTOS: um "ouvidor" só na lista inteira (event delegation).
// Qualquer clique num botão com data-n vira um item no carrinho.
document.getElementById('lista').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-n]');
  if (b) adicionar(b.dataset.n, b.dataset.r, Number(b.dataset.v));
});
document.getElementById('itens').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-i]');
  if (b) mudarQtd(Number(b.dataset.i), Number(b.dataset.d));
});
document.getElementById('barra').addEventListener('click', () => { document.getElementById('painel').hidden = false; });
document.getElementById('fechar').addEventListener('click', () => { document.getElementById('painel').hidden = true; });
document.getElementById('limpar').addEventListener('click', () => { carrinho.length = 0; atualizar(); });

// Escolhe entrega ou retirada: marca o quadrado, mostra/esconde os campos.
function escolher(novo) {
  tipo = novo;
  document.getElementById('optEntrega').setAttribute('aria-pressed', novo === 'entrega');
  document.getElementById('optRetirada').setAttribute('aria-pressed', novo === 'retirada');
  document.getElementById('blocoEntrega').hidden = novo !== 'entrega';
  const loja = document.getElementById('lojaEnd');
  loja.hidden = novo !== 'retirada';
  loja.textContent = 'Retire em: ' + ENDERECO_LOJA;
  montarLink();
}
document.getElementById('optEntrega').addEventListener('click', () => escolher('entrega'));
document.getElementById('optRetirada').addEventListener('click', () => escolher('retirada'));
document.getElementById('painel').addEventListener('input', montarLink); // refaz o link a cada letra digitada

// Antes de abrir o WhatsApp, confere se o cliente preencheu o necessário.
document.getElementById('enviar').addEventListener('click', (e) => {
  const erro = document.getElementById('erro');
  let aviso = '';
  if (!v('cNome')) aviso = 'Coloque seu nome.';
  else if (tipo === 'entrega' && (!v('cRua') || !v('cBairro'))) aviso = 'Coloque a rua, o número e o bairro para a entrega.';
  else if (!pagamento) aviso = 'Escolha a forma de pagamento.';
  erro.hidden = !aviso;
  erro.textContent = aviso;
  if (aviso) e.preventDefault(); // não deixa abrir o WhatsApp
});
escolher('entrega');

// Forma de pagamento: marca o quadrado clicado e guarda a escolha em "pagamento".
document.querySelectorAll('[data-pg]').forEach((b) => {
  b.addEventListener('click', () => {
    pagamento = b.dataset.pg;
    document.querySelectorAll('[data-pg]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    document.getElementById('blocoTroco').hidden = pagamento !== 'Dinheiro'; // troco só aparece no dinheiro
    montarLink();
  });
});
