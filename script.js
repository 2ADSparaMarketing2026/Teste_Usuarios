// URL do Worker Cloudflare (preencheremos na próxima etapa).
const API = "https://SEU-WORKER.workers.dev";
const WHATSAPP_NUMBER = "5544999999999";
const INSTAGRAM_URL = "https://www.instagram.com/SEU_PERFIL/";
const CONTACT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const DEMO_MODE = true; // permanece em demonstração até conectarmos o Worker.

const seed=[
{id:1,name:"Bolo de chocolate com morangos",description:"Massa fofinha, brigadeiro cremoso e morangos frescos.",category:"Bolos",price:79.90,offerPrice:null,offer:false,active:true,emoji:"🎂",image:""},
{id:2,name:"Brigadeiro gourmet",description:"Caixa com 6 unidades, feito artesanalmente.",category:"Doces",price:24,offerPrice:20,offer:true,active:true,emoji:"🍫",image:""},
{id:3,name:"Cupcake de baunilha",description:"Cobertura cremosa e decoração delicada.",category:"Doces",price:12,offerPrice:null,offer:false,active:true,emoji:"🧁",image:""},
{id:4,name:"Sobremesa no pote",description:"Camadas de creme, chocolate e biscoito.",category:"Sobremesas",price:16,offerPrice:null,offer:false,active:true,emoji:"🍨",image:""}
];
const $=id=>document.getElementById(id), money=n=>Number(n).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
let products=JSON.parse(localStorage.getItem("ds_products")||"null")||seed, cart=[];
function getProducts(){return products.filter(p=>p.active!==false)}
function priceHtml(p){return p.offer&&p.offerPrice>0?`<div><span class="old-price">${money(p.price)}</span><strong class="price">${money(p.offerPrice)}</strong></div>`:`<strong class="price">${money(p.price)}</strong>`}
function productCard(p){return `<article class="product-card"><div class="product-image">${p.image?`<img src="${p.image}" alt="${p.name}">`:p.emoji||"🍰"}</div><div class="product-info">${p.offer?'<span class="sale-tag">OFERTA</span>':''}<h3>${p.name}</h3><p>${p.description||""}</p><div class="row" style="justify-content:space-between">${priceHtml(p)}<button class="btn" data-add="${p.id}">Adicionar +</button></div></div></article>`}
function render(){const live=getProducts();const by=(cat)=>live.filter(p=>p.category.toLowerCase()===cat.toLowerCase()).map(productCard).join("")||'<p class="muted">Em breve teremos novidades nesta categoria.</p>'; $("bolosList").innerHTML=by("Bolos");$("docesList").innerHTML=by("Doces");$("sobremesasList").innerHTML=by("Sobremesas");$("ofertasList").innerHTML=live.filter(p=>p.offer&&p.offerPrice>0).map(productCard).join("")||'<p class="muted">Novas ofertas em breve.</p>';$("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function showPage(page){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));const target=$("page-"+page);if(target)target.classList.add("active");document.querySelectorAll("[data-page]").forEach(a=>a.classList.toggle("active",a.dataset.page===page));$("mainNav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-page]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page)}));
$("menuToggle").onclick=()=>$("mainNav").classList.toggle("open");
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){const p=getProducts().find(x=>x.id===Number(b.dataset.add));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});render();}});
$("accountBtn").onclick=()=>$("accountDialog").showModal();$("cartBtn").onclick=()=>{renderCart();$("cartDialog").showModal()};
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).close());
function renderCart(){$("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="between"><p>${x.qty} × ${x.name}</p><b>${money((x.offer&&x.offerPrice?x.offerPrice:x.price)*x.qty)}</b><button class="x" data-remove="${x.id}">×</button></div>`).join(""):"<p class='muted'>Sua sacola está vazia.</p>";$("cartTotal").textContent=money(cart.reduce((s,x)=>s+(x.offer&&x.offerPrice?x.offerPrice:x.price)*x.qty,0))}
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){cart=cart.filter(x=>x.id!==Number(b.dataset.remove));render();renderCart()}});
$("registerForm").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const users=JSON.parse(localStorage.getItem("ds_customers")||"[]");if(users.some(u=>u.email===d.email)){$("registerMsg").textContent="Este e-mail já está cadastrado.";return}users.push({...d,createdAt:new Date().toISOString()});localStorage.setItem("ds_customers",JSON.stringify(users));$("registerMsg").textContent="Cadastro demonstrativo realizado!";e.target.reset()};
$("checkoutBtn").onclick=()=>{if(!cart.length){$("checkoutMsg").textContent="Adicione produtos à sacola primeiro.";return}const total=cart.reduce((s,x)=>s+(x.offer&&x.offerPrice?x.offerPrice:x.price)*x.qty,0);const msg=encodeURIComponent(`Olá! Gostaria de confirmar este pedido:\n${cart.map(x=>`${x.qty}x ${x.name}`).join("\n")}\nTotal: ${money(total)}\nAguardo confirmação e instruções para pagamento.`);window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank");$("checkoutMsg").textContent="Pedido encaminhado para confirmação. O pagamento ainda não foi processado."};
["contactHome","contactPage"].forEach(id=>$(id).href=CONTACT_URL);["instagramHome","instagramPage"].forEach(id=>$(id).href=INSTAGRAM_URL);
render();
