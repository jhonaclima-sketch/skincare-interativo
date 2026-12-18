
var WHATS = '5542999999999';
var PRODUCTS = [
  {id:'serum', name:'Sérum Vitamina C 15%', cat:'tratamento', catLabel:'Tratamento', price:149.9, old:189.9, rating:4.9, reviews:1284, badge:'Mais vendido', img:'foto-3.jpg', alt:'Sérum dourado com conta-gotas sobre cetim', size:'30 ml', desc:'Viço imediato e tom mais uniforme, com textura leve que não pesa.', benefits:['Uniformiza o tom e devolve o viço','Suaviza manchas com uso contínuo','Textura aquosa, absorve em segundos'], ingredients:['Vitamina C 15%','Vitamina E','Ácido ferúlico'], how:'De manhã, após limpar e tonificar: 3 a 4 gotas no rosto e pescoço. Finalize com hidratante e protetor solar.'},
  {id:'creme', name:'Hidratante Ceramidas', cat:'hidratacao', catLabel:'Hidratação', price:119.9, old:149.9, rating:4.8, reviews:932, badge:'-20%', img:'foto-4.jpg', alt:'Pote de creme hidratante aberto em fundo rosé', size:'50 g', desc:'Barreira da pele fortalecida e maciez que dura o dia todo.', benefits:['Hidratação por até 72 horas','Repara a barreira cutânea','Não deixa sensação oleosa'], ingredients:['Ceramidas','Pantenol','Esqualano'], how:'Manhã e noite, uma camada fina sobre o rosto após o sérum. Ideal como último passo antes do protetor.'},
  {id:'limpeza', name:'Espuma de Limpeza Suave', cat:'limpeza', catLabel:'Limpeza', price:69.9, old:89.9, rating:4.9, reviews:2107, badge:'', img:'foto-2.jpg', alt:'Gel de limpeza transparente ao lado de espuma cremosa', size:'150 ml', desc:'Remove impurezas e maquiagem leve sem repuxar a pele.', benefits:['Limpa sem ressecar','Espuma cremosa e delicada','pH equilibrado para uso diário'], ingredients:['Aloe vera','Glicerina','Extrato de camomila'], how:'Com o rosto úmido, massageie uma porção por 60 segundos e enxágue. Use de manhã e à noite.'},
  {id:'protetor', name:'Protetor Solar FPS 50', cat:'protecao', catLabel:'Proteção', price:89.9, old:109.9, rating:4.8, reviews:1543, badge:'Novo', img:'foto-5.jpg', alt:'Bisnaga branca de protetor solar em fundo rosé', size:'60 g', desc:'Proteção alta com toque seco e acabamento invisível.', benefits:['FPS 50 com proteção UVA/UVB','Toque seco, sem esbranquiçar','Funciona bem sob a maquiagem'], ingredients:['Filtros fotoestáveis','Niacinamida','Vitamina E'], how:'Último passo da manhã: quantidade equivalente a dois dedos para rosto e pescoço. Reaplique a cada 3 horas ao ar livre.'},
  {id:'tonico', name:'Tônico Água de Rosas', cat:'limpeza', catLabel:'Limpeza', price:59.9, old:74.9, rating:4.7, reviews:764, badge:'', img:'foto-7.webp', alt:'Frasco âmbar de tônico de rosas entre pétalas', size:'120 ml', desc:'Bruma calmante que equilibra e prepara a pele para o tratamento.', benefits:['Acalma e refresca na hora','Equilibra o pH após a limpeza','Perfume natural de rosas'], ingredients:['Água de rosas','Pantenol','Alantoína'], how:'Borrife sobre o rosto limpo, de olhos fechados, ou aplique com algodão. Pode reaplicar ao longo do dia.'},
  {id:'mascara', name:'Máscara de Argila Verde', cat:'tratamento', catLabel:'Tratamento', price:79.9, old:99.9, rating:4.8, reviews:589, badge:'', img:'foto-8.webp', alt:'Pote de máscara de argila verde entre pedras naturais', size:'110 g', desc:'Purifica os poros e controla a oleosidade sem agredir.', benefits:['Reduz poros aparentes','Controla o brilho excessivo','Pele com sensação de frescor'], ingredients:['Argila verde','Zinco','Extrato de chá verde'], how:'1 a 2 vezes por semana: camada uniforme, deixe agir 10 minutos e enxágue antes de secar por completo.'},
  {id:'aloe', name:'Gel Calmante de Aloe', cat:'hidratacao', catLabel:'Hidratação', price:54.9, old:69.9, rating:4.9, reviews:1108, badge:'Pós-sol', img:'foto-9.jpg', alt:'Pote de gel verde de aloe vera com folhas frescas', size:'200 g', desc:'Alívio refrescante para pele sensibilizada, pós-sol e pós-procedimento.', benefits:['Acalma vermelhidão e ardência','Refresca e hidrata sem pesar','Perfeito para guardar na geladeira'], ingredients:['Aloe vera 92%','Mentol suave','Alantoína'], how:'Aplique camada generosa sempre que a pele pedir alívio. Pode usar no rosto e no corpo.'},
  {id:'kit', name:'Kit Ritual Completo', cat:'kits', catLabel:'Kits', price:329.9, old:449.9, rating:5.0, reviews:437, badge:'Economize R$ 120', img:'foto-10.webp', alt:'Linha completa de produtos AURELLE em tons pastel sobre mármore', size:'5 produtos', desc:'Limpeza, tônico, sérum, hidratante e protetor: o ritual inteiro em uma caixa.', benefits:['Os 5 passos do ritual AURELLE','Caixa presenteável com guia de uso','Melhor custo-benefício da linha'], ingredients:['Vitamina C','Ceramidas','Água de rosas','FPS 50'], how:'Siga a ordem do guia que acompanha o kit: limpar, tonificar, tratar, hidratar e proteger.'}
];
var byId = {};
PRODUCTS.forEach(function(p){ byId[p.id] = p; });

function money(v){ return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
function $(s){ return document.querySelector(s); }
function $all(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

/* ---------- loja ---------- */
var state = {filter:'todos', search:'', sort:'relevancia'};
var favorites = {};

function renderGrid(){
  var list = PRODUCTS.filter(function(p){
    var okCat = state.filter === 'todos' || p.cat === state.filter;
    var q = state.search.trim().toLowerCase();
    var okQ = !q || (p.name + ' ' + p.desc + ' ' + p.ingredients.join(' ')).toLowerCase().indexOf(q) !== -1;
    return okCat && okQ;
  });
  if(state.sort === 'menor') list.sort(function(a,b){return a.price-b.price;});
  if(state.sort === 'maior') list.sort(function(a,b){return b.price-a.price;});
  if(state.sort === 'nota') list.sort(function(a,b){return b.rating-a.rating || b.reviews-a.reviews;});
  if(state.sort === 'relevancia') list.sort(function(a,b){return b.reviews-a.reviews;});

  var grid = $('#grid');
  if(!list.length){
    grid.innerHTML = '<div class="empty"><b>Nada por aqui…</b>Tente outra busca ou categoria — sua pele merece opções.</div>';
    return;
  }
  grid.innerHTML = list.map(function(p,i){
    var badge = p.badge ? '<span class="badge' + (p.badge==='Novo'||p.badge==='Pós-sol' ? ' sage' : '') + '">' + p.badge + '</span>' : '';
    var fav = favorites[p.id] ? ' on' : '';
    var heart = favorites[p.id] ? '♥' : '♡';
    return '<article class="card" style="animation-delay:' + (i*60) + 'ms">'
      + '<div style="position:relative">' + badge
      + '<button class="fav' + fav + '" data-fav="' + p.id + '" aria-label="Favoritar ' + p.name + '">' + heart + '</button>'
      + '<button class="card-img" data-open="' + p.id + '" aria-label="Ver detalhes de ' + p.name + '"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"></button></div>'
      + '<div class="card-body"><span class="card-cat">' + p.catLabel + ' · ' + p.size + '</span>'
      + '<h3>' + p.name + '</h3><p class="desc">' + p.desc + '</p>'
      + '<div class="stars">★★★★★ <span>' + p.rating.toLocaleString('pt-BR') + ' (' + p.reviews.toLocaleString('pt-BR') + ' avaliações)</span></div>'
      + '<div class="price-row"><span class="price">' + money(p.price) + '</span><span class="old-price">' + money(p.old) + '</span>'
      + '<span class="installments">ou 3x de ' + money(p.price/3) + ' sem juros</span></div>'
      + '<button class="add-btn" data-add="' + p.id + '">Adicionar à sacola</button>'
      + '</div></article>';
  }).join('');
}

function setFilter(f){
  state.filter = f;
  $all('#filters .pill').forEach(function(b){ b.classList.toggle('active', b.dataset.filter === f); });
  renderGrid();
}
$all('#filters .pill').forEach(function(b){
  b.addEventListener('click', function(){ setFilter(b.dataset.filter); });
});
$all('.cat').forEach(function(c){
  c.addEventListener('click', function(){
    setFilter(c.dataset.cat);
    document.getElementById('loja').scrollIntoView({behavior:'smooth'});
  });
});
$('#search').addEventListener('input', function(e){ state.search = e.target.value; renderGrid(); });
$('#sort').addEventListener('change', function(e){ state.sort = e.target.value; renderGrid(); });

/* ---------- sacola ---------- */
var cart = {}; /* id -> qtd */
var couponApplied = false;

function cartCount(){ return Object.keys(cart).reduce(function(s,id){return s+cart[id];},0); }
function cartSubtotal(){ return Object.keys(cart).reduce(function(s,id){return s + byId[id].price*cart[id];},0); }

function renderCart(){
  var n = cartCount(), sub = cartSubtotal();
  var discount = couponApplied ? sub*0.10 : 0;
  var shipping = sub === 0 ? 0 : (sub - discount >= 199 ? 0 : 19.9);
  var total = sub - discount + shipping;

  var cc = $('#cartCount'); cc.textContent = n;
  $('#drawerCount').textContent = n ? '(' + n + (n===1?' item':' itens') + ')' : '';

  var falta = 199 - (sub - discount);
  $('#shipBar').innerHTML = sub === 0
    ? '🚚 <b>Frete grátis</b> em pedidos acima de ' + money(199)
    : (falta > 0
        ? 'Faltam <b>' + money(falta) + '</b> para o frete grátis 🚚<div class="bar"><i style="width:' + Math.min(100,(sub-discount)/199*100) + '%"></i></div>'
        : '🎉 Você ganhou <b>frete grátis</b>!<div class="bar"><i style="width:100%"></i></div>');

  var box = $('#cartItems');
  if(n === 0){
    box.innerHTML = '<div class="cart-empty"><span class="big">🛍️</span><b>Sua sacola está vazia</b><br>Que tal começar pelo sérum mais vendido?</div>';
  } else {
    box.innerHTML = Object.keys(cart).map(function(id){
      var p = byId[id], q = cart[id];
      return '<div class="cart-item"><img src="' + p.img + '" alt="' + p.alt + '">'
        + '<div><h4>' + p.name + '</h4><span class="unit">' + p.size + ' · ' + money(p.price) + '</span><br>'
        + '<span class="qty"><button data-dec="' + id + '" aria-label="Diminuir">−</button><b>' + q + '</b><button data-inc="' + id + '" aria-label="Aumentar">+</button></span></div>'
        + '<div class="right"><span class="line-price">' + money(p.price*q) + '</span>'
        + '<button class="remove" data-remove="' + id + '">remover</button></div></div>';
    }).join('');
  }

  $('#totals').innerHTML =
      '<div><span>Subtotal</span><span>' + money(sub) + '</span></div>'
    + (discount ? '<div class="discount"><span>Cupom AURELLE10 (−10%)</span><span>−' + money(discount) + '</span></div>' : '')
    + '<div><span>Frete</span><span>' + (sub===0 ? '—' : (shipping===0 ? 'Grátis' : money(shipping))) + '</span></div>'
    + '<div class="grand"><span>Total</span><span>' + money(total) + '</span></div>';
  $('#checkout').disabled = n === 0;
}

var toastTimer;
function toast(msg){
  var t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2600);
}

function addToCart(id, qty, openDrawer){
  cart[id] = (cart[id] || 0) + (qty || 1);
  renderCart();
  var cc = $('#cartCount'); cc.classList.remove('pop'); void cc.offsetWidth; cc.classList.add('pop');
  toast('✦ ' + byId[id].name + ' entrou na sacola');
  if(openDrawer) openCart();
}

function openCart(){ $('#drawer').classList.add('open'); $('#overlay').classList.add('open'); $('#drawer').setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
function closeCart(){ $('#drawer').classList.remove('open'); if(!$('#modal').classList.contains('open')){ $('#overlay').classList.remove('open'); document.body.style.overflow=''; } $('#drawer').setAttribute('aria-hidden','true'); }
$('#openCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
$('#overlay').addEventListener('click', function(){ closeCart(); closeModal(); });

$('#applyCoupon').addEventListener('click', function(){
  var code = $('#couponInput').value.trim().toUpperCase();
  if(code === 'AURELLE10'){ couponApplied = true; renderCart(); toast('🎉 Cupom aplicado: 10% OFF'); }
  else toast('Cupom não reconhecido. Tente AURELLE10 😉');
});

$('#checkout').addEventListener('click', function(){
  if(cartCount() === 0) return;
  var sub = cartSubtotal(), discount = couponApplied ? sub*0.10 : 0;
  var shipping = (sub - discount >= 199) ? 0 : 19.9;
  var lines = ['Olá, AURELLE Skin! Quero finalizar meu pedido pelo site:', ''];
  Object.keys(cart).forEach(function(id){
    var p = byId[id];
    lines.push('• ' + cart[id] + 'x ' + p.name + ' (' + p.size + ') — ' + money(p.price*cart[id]));
  });
  lines.push('');
  lines.push('Subtotal: ' + money(sub));
  if(discount) lines.push('Cupom AURELLE10: −' + money(discount));
  lines.push('Frete: ' + (shipping === 0 ? 'Grátis' : money(shipping)));
  lines.push('Total: ' + money(sub - discount + shipping));
  lines.push('');
  lines.push('Pode me passar as opções de pagamento e entrega? Obrigado(a)!');
  window.open('https://wa.me/' + WHATS + '?text=' + encodeURIComponent(lines.join('\n')), '_blank');
});

/* cliques globais: adicionar, favoritar, quantidades */
document.addEventListener('click', function(e){
  var t = e.target.closest('[data-add],[data-fav],[data-open],[data-inc],[data-dec],[data-remove]');
  if(!t) return;
  if(t.dataset.add) addToCart(t.dataset.add, 1, false);
  if(t.dataset.fav){
    var id = t.dataset.fav;
    favorites[id] = !favorites[id];
    t.classList.toggle('on', !!favorites[id]);
    t.textContent = favorites[id] ? '♥' : '♡';
    if(favorites[id]) toast('♥ ' + byId[id].name + ' salvo nos favoritos');
  }
  if(t.dataset.open) openModal(t.dataset.open);
  if(t.dataset.inc){ cart[t.dataset.inc]++; renderCart(); }
  if(t.dataset.dec){ var d=t.dataset.dec; cart[d]--; if(cart[d]<=0) delete cart[d]; renderCart(); }
  if(t.dataset.remove){ delete cart[t.dataset.remove]; renderCart(); }
});

/* ---------- detalhe do produto ---------- */
var modalQty = 1, modalId = null;
function openModal(id){
  var p = byId[id]; modalId = id; modalQty = 1;
  $('#modalImg').src = p.img; $('#modalImg').alt = p.alt;
  $('#modalBody').innerHTML =
      '<span class="card-cat">' + p.catLabel + ' · ' + p.size + '</span>'
    + '<h3>' + p.name + '</h3>'
    + '<div class="stars">★★★★★ <span>' + p.rating.toLocaleString('pt-BR') + ' · ' + p.reviews.toLocaleString('pt-BR') + ' avaliações</span></div>'
    + '<p class="desc" style="margin-top:.6rem">' + p.desc + '</p>'
    + '<ul class="benefits">' + p.benefits.map(function(b){return '<li>'+b+'</li>';}).join('') + '</ul>'
    + '<b style="font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)">Ingredientes-chave</b>'
    + '<div class="ing-chips">' + p.ingredients.map(function(i){return '<span>'+i+'</span>';}).join('') + '</div>'
    + '<div class="price-row"><span class="price" style="font-size:1.6rem">' + money(p.price) + '</span><span class="old-price">' + money(p.old) + '</span>'
    + '<span class="installments">ou 3x de ' + money(p.price/3) + ' sem juros no cartão</span></div>'
    + '<div class="modal-buy" style="margin-top:1rem"><span class="qty"><button id="mDec" aria-label="Diminuir">−</button><b id="mQty">1</b><button id="mInc" aria-label="Aumentar">+</button></span>'
    + '<button class="add-btn" id="mAdd">Adicionar à sacola</button></div>'
    + '<div class="howto"><b>Como usar</b>' + p.how + '</div>';
  $('#modal').classList.add('open'); $('#overlay').classList.add('open');
  $('#modal').setAttribute('aria-hidden','false'); document.body.style.overflow='hidden';
  $('#mInc').addEventListener('click', function(){ modalQty++; $('#mQty').textContent = modalQty; });
  $('#mDec').addEventListener('click', function(){ if(modalQty>1) modalQty--; $('#mQty').textContent = modalQty; });
  $('#mAdd').addEventListener('click', function(){ closeModal(); addToCart(modalId, modalQty, true); });
}
function closeModal(){
  $('#modal').classList.remove('open'); $('#modal').setAttribute('aria-hidden','true');
  if(!$('#drawer').classList.contains('open')){ $('#overlay').classList.remove('open'); document.body.style.overflow=''; }
}
$('#closeModal').addEventListener('click', closeModal);
document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ closeModal(); closeCart(); } });

/* ---------- ritual ---------- */
var STEPS = [
  {title:'Limpar', product:'Espuma de Limpeza Suave', time:'60 segundos', when:'Manhã e noite', text:'Comece removendo impurezas, oleosidade e resquícios de maquiagem sem agredir. A espuma cremosa deixa a pele macia — nunca repuxando — e pronta para absorver o tratamento.'},
  {title:'Tonificar', product:'Tônico Água de Rosas', time:'10 segundos', when:'Após a limpeza', text:'A bruma de rosas equilibra o pH, acalma qualquer vermelhidão e umedece a pele: é nesse momento, ainda levemente úmida, que o sérum penetra melhor.'},
  {title:'Tratar', product:'Sérum Vitamina C 15%', time:'30 segundos', when:'Pela manhã', text:'O passo do resultado. Quatro gotinhas pressionadas com as palmas entregam vitamina C concentrada para viço, uniformidade e defesa antioxidante ao longo do dia.'},
  {title:'Hidratar & Proteger', product:'Hidratante Ceramidas + FPS 50', time:'1 minuto', when:'Para finalizar', text:'Sele tudo com o hidratante de ceramidas e, pela manhã, o protetor solar FPS 50 de toque seco. À noite, troque o protetor por uma camada extra de hidratante.'}
];
var stepIdx = 0, stepTimer = null;
function renderSteps(){
  $('#stepTabs').innerHTML = STEPS.map(function(s,i){
    return '<button class="step-tab' + (i===stepIdx?' active':'') + '" data-step="' + i + '"><span class="num">' + (i+1) + '</span>' + s.title + '</button>';
  }).join('');
  var s = STEPS[stepIdx];
  $('#stepBar').style.width = ((stepIdx+1)/STEPS.length*100) + '%';
  $('#stepPanel').innerHTML = '<h3>' + (stepIdx+1) + '. ' + s.title + '</h3><p>' + s.text + '</p>'
    + '<div class="step-meta"><div><b>Produto</b>' + s.product + '</div><div><b>Tempo</b>' + s.time + '</div><div><b>Quando</b>' + s.when + '</div></div>';
  $all('#stepTabs .step-tab').forEach(function(b){
    b.addEventListener('click', function(){ stepIdx = +b.dataset.step; renderSteps(); restartStepTimer(); });
  });
}
function restartStepTimer(){
  clearInterval(stepTimer);
  stepTimer = setInterval(function(){ stepIdx = (stepIdx+1) % STEPS.length; renderSteps(); }, 6000);
}

/* ---------- ingredientes ---------- */
var INGS = [
  {icon:'🍊', name:'Vitamina C 15%', short:'viço e uniformidade', text:'O antioxidante mais amado do skincare: ilumina, ajuda a suavizar manchas e protege a pele dos danos do dia a dia. Na concentração de 15%, entrega resultado sem irritar.', meters:[['Luminosidade',94],['Uniformidade do tom',88],['Proteção antioxidante',90]]},
  {icon:'💧', name:'Ácido Hialurônico', short:'hidratação profunda', text:'Uma molécula que retém até mil vezes o próprio peso em água. Preenche linhas finas de desidratação e deixa a pele com aquele aspecto descansado e viçoso.', meters:[['Hidratação',97],['Maciez',92],['Efeito preenchedor',84]]},
  {icon:'🌿', name:'Niacinamida', short:'poros e oleosidade', text:'A vitamina B3 que equilibra tudo: controla a oleosidade, refina a aparência dos poros e fortalece a barreira da pele. Combina com praticamente qualquer rotina.', meters:[['Controle de oleosidade',89],['Refino dos poros',85],['Barreira cutânea',91]]},
  {icon:'🛡️', name:'Ceramidas', short:'barreira fortalecida', text:'Os “tijolinhos” naturais da pele. Repõem o que o estresse, o clima e a limpeza removem, reduzindo sensibilidade, ressecamento e descamação.', meters:[['Reparação da barreira',95],['Conforto',93],['Retenção de água',90]]},
  {icon:'🌱', name:'Aloe Vera', short:'calma imediata', text:'O clássico calmante da natureza: refresca, reduz vermelhidão e acelera a sensação de alívio após sol, depilação ou procedimentos estéticos.', meters:[['Efeito calmante',96],['Frescor',94],['Hidratação leve',82]]}
];
var ingIdx = 0;
function renderIngs(){
  $('#ingList').innerHTML = INGS.map(function(g,i){
    return '<button class="ing-item' + (i===ingIdx?' active':'') + '" data-ing="' + i + '"><span class="ic">' + g.icon + '</span><span><b>' + g.name + '</b><span>' + g.short + '</span></span></button>';
  }).join('');
  var g = INGS[ingIdx];
  $('#ingPanel').innerHTML = '<span class="big-ic">' + g.icon + '</span><h3>' + g.name + '</h3><p>' + g.text + '</p>'
    + g.meters.map(function(m){
        return '<div class="meter"><label><span>' + m[0] + '</span><span>' + m[1] + '%</span></label><div class="bar"><i data-w="' + m[1] + '"></i></div></div>';
      }).join('')
    + '<p style="margin-top:1.2rem;font-size:.82rem;opacity:.7">Percepção média relatada por clientes em uso contínuo.</p>';
  requestAnimationFrame(function(){
    $all('#ingPanel .bar i').forEach(function(bar){ bar.style.width = bar.dataset.w + '%'; });
  });
  $all('#ingList .ing-item').forEach(function(b){
    b.addEventListener('click', function(){ ingIdx = +b.dataset.ing; renderIngs(); });
  });
}

/* ---------- quiz ---------- */
var QUIZ = [
  {q:'Como sua pele se comporta ao longo do dia?', opts:[
    {t:'Brilha bastante, principalmente na testa e no nariz', score:{mascara:2, limpeza:1}},
    {t:'Fica repuxando e pedindo hidratante', score:{creme:2, aloe:1}},
    {t:'É equilibrada, sem grandes queixas', score:{serum:1, kit:1}},
    {t:'Fica vermelha e sensível com facilidade', score:{aloe:2, tonico:1}}]},
  {q:'Qual é o seu maior desejo para a pele?', opts:[
    {t:'Mais viço e luminosidade', score:{serum:3}},
    {t:'Menos oleosidade e poros aparentes', score:{mascara:3}},
    {t:'Hidratação profunda e maciez', score:{creme:3}},
    {t:'Calma e conforto, sem ardência', score:{tonico:2, aloe:1}}]},
  {q:'Quanto tempo você tem para o ritual?', opts:[
    {t:'O mínimo: um produto e pronto', score:{protetor:2, serum:1}},
    {t:'Uns 5 minutinhos, com prazer', score:{kit:2, serum:1}},
    {t:'Adoro o momento spa completo', score:{kit:3}}]}
];
var quizStep = 0, quizScore = {};
function renderQuiz(){
  var box = $('#quizBox');
  if(quizStep < QUIZ.length){
    var item = QUIZ[quizStep];
    box.innerHTML = '<span class="quiz-step-label">Pergunta ' + (quizStep+1) + ' de ' + QUIZ.length + '</span>'
      + '<p class="quiz-q">' + item.q + '</p><div class="quiz-opts">'
      + item.opts.map(function(o,i){ return '<button class="quiz-opt" data-opt="' + i + '">' + o.t + '</button>'; }).join('')
      + '</div>';
    $all('#quizBox .quiz-opt').forEach(function(b){
      b.addEventListener('click', function(){
        var sc = QUIZ[quizStep].opts[+b.dataset.opt].score;
        Object.keys(sc).forEach(function(k){ quizScore[k] = (quizScore[k]||0) + sc[k]; });
        quizStep++; renderQuiz();
      });
    });
  } else {
    var best = Object.keys(quizScore).sort(function(a,b){ return quizScore[b]-quizScore[a]; })[0] || 'serum';
    var p = byId[best];
    box.innerHTML = '<span class="quiz-step-label">Sua recomendação ✦</span>'
      + '<div class="quiz-result" style="margin-top:1rem"><img src="' + p.img + '" alt="' + p.alt + '">'
      + '<div><h4>' + p.name + '</h4><p>' + p.desc + '</p><p style="margin-top:.35rem"><b style="color:var(--sage)">' + money(p.price) + '</b> <span style="text-decoration:line-through">' + money(p.old) + '</span></p></div></div>'
      + '<div class="quiz-actions"><button class="btn btn-primary btn-small" id="quizAdd">Adicionar à sacola</button>'
      + '<button class="btn btn-ghost btn-small" id="quizAgain">Refazer o quiz</button></div>';
    $('#quizAdd').addEventListener('click', function(){ addToCart(best, 1, true); });
    $('#quizAgain').addEventListener('click', function(){ quizStep = 0; quizScore = {}; renderQuiz(); });
  }
}

/* ---------- depoimentos ---------- */
var TESTIS = [
  {q:'“Em três semanas usando o sérum, minha pele ganhou um viço que nem maquiagem dava. Virou meu produto indispensável.”', who:'Mariana C.', meta:'34 anos · pele mista · Curitiba/PR'},
  {q:'“Tenho pele sensível e tudo ardia. O gel de aloe e o tônico de rosas foram os primeiros que minha pele aceitou de verdade.”', who:'Fernanda L.', meta:'41 anos · pele sensível · Ponta Grossa/PR'},
  {q:'“O kit completo organizou minha rotina: cinco passos, cinco minutos. O protetor não esbranquiça e segura a oleosidade o dia todo.”', who:'Juliana R.', meta:'28 anos · pele oleosa · São Paulo/SP'},
  {q:'“Fiz o ritual facial na clínica e levei a linha para casa. É a primeira vez que sinto que estou cuidando da pele, e não só passando creme.”', who:'Patrícia M.', meta:'47 anos · pele seca · Londrina/PR'}
];
var tIdx = 0, tTimer = null;
function renderTesti(){
  var t = TESTIS[tIdx];
  $('#quote').textContent = t.q;
  $('#who').innerHTML = t.who + '<span>' + t.meta + '</span>';
  $('#dots').innerHTML = TESTIS.map(function(_,i){ return '<i class="' + (i===tIdx?'on':'') + '" data-dot="' + i + '"></i>'; }).join('');
  $all('#dots i').forEach(function(d){ d.addEventListener('click', function(){ tIdx = +d.dataset.dot; renderTesti(); restartTesti(); }); });
}
function restartTesti(){ clearInterval(tTimer); tTimer = setInterval(function(){ tIdx=(tIdx+1)%TESTIS.length; renderTesti(); }, 6500); }
$('#prevT').addEventListener('click', function(){ tIdx=(tIdx-1+TESTIS.length)%TESTIS.length; renderTesti(); restartTesti(); });
$('#nextT').addEventListener('click', function(){ tIdx=(tIdx+1)%TESTIS.length; renderTesti(); restartTesti(); });

/* ---------- newsletter ---------- */
$('#newsForm').addEventListener('submit', function(e){
  e.preventDefault();
  var email = $('#newsEmail').value.trim();
  var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  $('#newsMsg').textContent = ok
    ? '✦ Bem-vinda ao clube! Seu cupom é AURELLE10 — já pode usar na sacola.'
    : 'Hmm, confira o e-mail digitado e tente de novo.';
  if(ok){ $('#couponInput').value = 'AURELLE10'; $('#newsEmail').value = ''; }
});

/* ---------- movimento: parallax, reveal, marquee ---------- */
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#marqueeTrack').innerHTML += $('#marqueeTrack').innerHTML;

if(!reduceMotion){
  var hero = $('#hero'), heroImg = $('#heroImg'), chips = $all('.chip-float');
  var ticking = false;
  function onScroll(){
    if(ticking) return; ticking = true;
    requestAnimationFrame(function(){
      var y = window.scrollY;
      if(y < hero.offsetHeight + 200){
        heroImg.style.transform = 'scale(1.08) translateY(' + (y*0.06) + 'px)';
        chips.forEach(function(c){ c.style.transform = 'translateY(' + (y * (+c.dataset.depth) / 220) + 'px)'; });
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  hero.addEventListener('mousemove', function(e){
    var r = hero.getBoundingClientRect();
    var dx = (e.clientX - r.left) / r.width - .5;
    var dy = (e.clientY - r.top) / r.height - .5;
    chips.forEach(function(c){
      var d = +c.dataset.depth;
      c.style.translate = (dx*d) + 'px ' + (dy*d) + 'px';
    });
  });
}
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
},{threshold:.12});
$all('.reveal').forEach(function(el){ io.observe(el); });

/* ---------- início ---------- */
renderGrid(); renderCart(); renderSteps(); restartStepTimer();
renderIngs(); renderQuiz(); renderTesti(); restartTesti();
