// Data: 20 products (masc, fem, infantil) with sizes and prices
const products = [
  {id:1,cat:'masculino',title:'Blazer Slim Fit',price:349.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=80'],desc:'Blazer com corte slim e tecido premium.'},
  {id:2,cat:'masculino',title:'Camiseta Pima',price:99.9,sizes:['P','M','G','GG'],images:['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'],desc:'Camiseta Pima com toque suave.'},
  {id:3,cat:'feminino',title:'Vestido Midi',price:249.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1400&q=80'],desc:'Vestido com caimento fluido.'},
  {id:4,cat:'feminino',title:'Trench Coat',price:499.9,sizes:['M','G'],images:['https://images.unsplash.com/photo-1549989472-6b1b11c0b6f2?auto=format&fit=crop&w=1400&q=80'],desc:'Casaco clássico para dias frios.'},
  {id:5,cat:'infantil',title:'Conjunto Infantil Listras',price:79.9,sizes:['P','M'],images:['https://images.unsplash.com/photo-1609854271491-66216dfbb0e1?auto=format&fit=crop&w=1400&q=80'],desc:'Conjunto confortável para brincar.'},
  {id:6,cat:'infantil',title:'Jaqueta Infantil',price:129.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1503919545889-aef636e10ad3?auto=format&fit=crop&w=1400&q=80'],desc:'Jaqueta quentinha.'},
  {id:7,cat:'masculino',title:'Calça Alfaiataria',price:199.9,sizes:['M','G','GG'],images:['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80'],desc:'Calça de alfaiataria com corte moderno.'},
  {id:8,cat:'feminino',title:'Blusa Seda',price:159.9,sizes:['P','M'],images:['https://images.unsplash.com/photo-1520719627573-5e2c1a6610f0?auto=format&fit=crop&w=1400&q=80'],desc:'Blusa em seda ecológica.'},
  {id:9,cat:'masculino',title:'Moletom Urbano',price:179.9,sizes:['M','G','GG'],images:['https://images.unsplash.com/photo-1530845641041-67c59b809b98?auto=format&fit=crop&w=1400&q=80'],desc:'Moletom com forro macio.'},
  {id:10,cat:'feminino',title:'Saia Plissada',price:129.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80'],desc:'Saia plissada elegante.'},
  {id:11,cat:'masculino',title:'Camisa Social',price:129.9,sizes:['M','G'],images:['https://images.unsplash.com/photo-1520975729960-743fdc59f48c?auto=format&fit=crop&w=1400&q=80'],desc:'Camisa social com acabamento perfeito.'},
  {id:12,cat:'feminino',title:'Macacão Chique',price:279.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=80'],desc:'Macacão para ocasiões especiais.'},
  {id:13,cat:'infantil',title:'Body Bebê',price:49.9,sizes:['PP','P'],images:['https://images.unsplash.com/photo-1595433707802-6b2626ae5e1f?auto=format&fit=crop&w=1400&q=80'],desc:'Body maleável e confortável.'},
  {id:14,cat:'feminino',title:'Short Jeans',price:89.9,sizes:['P','M'],images:['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80'],desc:'Short jeans com lavagem moderna.'},
  {id:15,cat:'masculino',title:'Polo Premium',price:109.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1528701800489-20be0fd5e6b4?auto=format&fit=crop&w=1400&q=80'],desc:'Polo com caimento impecável.'},
  {id:16,cat:'masculino',title:'Jaqueta Nylon',price:229.9,sizes:['M','G'],images:['https://images.unsplash.com/photo-1539874754764-a6f4b7b7e0b5?auto=format&fit=crop&w=1400&q=80'],desc:'Jaqueta leve e resistente à água.'},
  {id:17,cat:'feminino',title:'Cardigan Tricot',price:139.9,sizes:['P','M','G'],images:['https://images.unsplash.com/photo-1542060746-2c52a1b7c3bb?auto=format&fit=crop&w=1400&q=80'],desc:'Cardigan aconchegante.'},
  {id:18,cat:'infantil',title:'Vestido Festa Kids',price:119.9,sizes:['P','M'],images:['https://images.unsplash.com/photo-1503342464960-039e6a6d8c27?auto=format&fit=crop&w=1400&q=80'],desc:'Vestido com detalhes delicados.'},
  {id:19,cat:'feminino',title:'Top Cropped',price:69.9,sizes:['P','M'],images:['https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1400&q=80'],desc:'Top confortável e estiloso.'},
  {id:20,cat:'masculino',title:'Jeans Slim',price:159.9,sizes:['M','G','GG'],images:['https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80'],desc:'Jeans com elastano para conforto.'}
];

// Pagination
const PER_PAGE = 8;
let currentPage = 1;

function formatPrice(v){ return v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }

function renderProducts(list,containerId='productGrid'){
  const grid = document.getElementById(containerId);
  if(!grid) return;
  // pagination
  const start = (currentPage-1)*PER_PAGE;
  const pageItems = list.slice(start, start+PER_PAGE);
  grid.innerHTML = pageItems.map(p=>`
    <article class="card" data-id="${p.id}">
      <img src="${p.images[0]}" alt="${p.title}">
      <div class="card-body">
        <h3>${p.title}</h3>
        <div class="card-row">
          <div class="price">${formatPrice(p.price)}</div>
          <div>
            <button class="chip" onclick="openProduct(${p.id})">Ver</button>
            <button class="chip" onclick="toggleFav(${p.id})">♡</button>
          </div>
        </div>
      </div>
    </article>
  `).join('');
  renderPagination(list.length);
}

function renderPagination(total){
  const pages = Math.ceil(total / PER_PAGE);
  const el = document.getElementById('pagination');
  if(!el) return;
  el.innerHTML = '';
  for(let i=1;i<=pages;i++){
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.className = 'chip';
    if(i===currentPage) btn.style.fontWeight='700';
    btn.addEventListener('click',()=>{ currentPage=i; applyFilters(); });
    el.appendChild(btn);
  }
}

// Filters
function applyFilters(){
  const cat = document.getElementById('categoryFilter').value;
  const size = document.getElementById('sizeFilter').value;
  const min = parseFloat(document.getElementById('minPrice').value) || 0;
  const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;
  const query = document.getElementById('searchInput').value.trim().toLowerCase();

  let list = products.filter(p=>{
    if(cat!=='all' && p.cat!==cat) return false;
    if(size!=='all' && !p.sizes.includes(size)) return false;
    if(p.price < min || p.price > max) return false;
    if(query && !p.title.toLowerCase().includes(query) && !p.desc.toLowerCase().includes(query)) return false;
    return true;
  });
  currentPage = 1;
  renderProducts(list);
}

// Modal product
const modal = document.getElementById('modal');
const modalMain = document.getElementById('modalMain');
const modalThumbs = document.getElementById('modalThumbs');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalSizes = document.getElementById('modalSizes');

function openProduct(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  modalMain.innerHTML = `<img src="${p.images[0]}" alt="${p.title}">`;
  modalThumbs.innerHTML = p.images.map((s,i)=>`<img src="${s}" onclick="setModalImage(${id},${i})">`).join('');
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalPrice.textContent = formatPrice(p.price);
  modalSizes.innerHTML = p.sizes.map(s=>`<button class="chip" onclick="selectSize(this)">${s}</button>`).join('');
  modal.style.display='flex';
  modal.setAttribute('aria-hidden','false');
}

function setModalImage(id,idx){ const p = products.find(x=>x.id===id); modalMain.innerHTML = `<img src="${p.images[idx]}" alt="${p.title}">`; }

document.getElementById('modalClose').addEventListener('click',()=>{ modal.style.display='none'; modal.setAttribute('aria-hidden','true'); });

// Favorites & cart (localStorage)
const FAVS_KEY = 'mp_favs_v2';
const CART_KEY = 'mp_cart_v2';

function getFavs(){ try{return JSON.parse(localStorage.getItem(FAVS_KEY))||[];}catch(e){return []}}
function saveFavs(v){ localStorage.setItem(FAVS_KEY,JSON.stringify(v)); updateFavUI(); }

function getCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY))||[];}catch(e){return []}}
function saveCart(v){ localStorage.setItem(CART_KEY,JSON.stringify(v)); updateCartUI(); }

function toggleFav(id){
  let favs = getFavs();
  if(favs.includes(id)) favs = favs.filter(x=>x!==id); else favs.push(id);
  saveFavs(favs);
  toast('Favoritos atualizados');
}

function updateFavUI(){ document.getElementById('favCount').textContent = getFavs().length; }

function addToCartId(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const c = getCart(); c.push({id:p.id,title:p.title,price:p.price,img:p.images[0]}); saveCart(c); toast('Adicionado ao carrinho'); 
}

function updateCartUI(){ document.getElementById('cartCount').textContent = getCart().length; renderMiniCart(); }

function renderMiniCart(){ const c=getCart(); const el = document.getElementById('cartBtn'); /* simple */ }

// UI helpers
function selectSize(el){ document.querySelectorAll('#modalSizes .chip').forEach(x=>x.classList.remove('active')); el.classList.add('active'); }
function toast(msg, time=1500){ const t=document.createElement('div'); t.textContent=msg; t.style.position='fixed'; t.style.right='20px'; t.style.bottom='24px'; t.style.background='rgba(11,17,32,0.9)'; t.style.color='white'; t.style.padding='10px 14px'; t.style.borderRadius='8px'; t.style.zIndex=9999; document.body.appendChild(t); setTimeout(()=>t.remove(),time); }

// events
document.getElementById('categoryFilter').addEventListener('change',applyFilters);
document.getElementById('sizeFilter').addEventListener('change',applyFilters);
document.getElementById('minPrice').addEventListener('input',applyFilters);
document.getElementById('maxPrice').addEventListener('input',applyFilters);
document.getElementById('clearFilters').addEventListener('click',()=>{
  document.getElementById('categoryFilter').value='all';
  document.getElementById('sizeFilter').value='all';
  document.getElementById('minPrice').value='';
  document.getElementById('maxPrice').value='';
  document.getElementById('searchInput').value='';
  applyFilters();
});
document.getElementById('searchInput').addEventListener('input', ()=>{ applyFilters(); });

// explore button
document.getElementById('exploreBtn').addEventListener('click', ()=>{ document.getElementById('catalog').scrollIntoView({behavior:'smooth'}); });

// parallax subtle
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', ()=> {
  const rect = document.querySelector('.hero').getBoundingClientRect();
  if(heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.08}px) scale(1.02)`;
});

// init
applyFilters();
updateFavUI();
updateCartUI();
