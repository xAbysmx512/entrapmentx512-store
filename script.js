
const PRODUCTS=[
{id:"world-burn-hoodie",name:"World Burn Hoodie",drop:"DROP 01",dropLabel:"DROP 01 — WORLD BURN",price:95,cat:"Hoodies",gsm:"400 GSM",img:"images/image_019ca35afbd3.webp",desc:"Heavyweight oversized hoodie with a scorched world graphic. Brushed fleece inside, dropped shoulders, boxy through the body.",badge:"BEST SELLER"},
{id:"map-hoodie",name:"Map Hoodie",drop:"DROP 01",dropLabel:"DROP 01 — WORLD BURN",price:72,cat:"Hoodies",gsm:"400 GSM",img:"images/image_019ca35afbd3.webp",desc:"Oversized heavyweight hoodie with a distorted map print. Cut wide for layering, with a double-lined hood."},
{id:"world-map-tee",name:"World Map Tee",drop:"DROP 01",dropLabel:"DROP 01 — WORLD BURN",price:38,cat:"Tees",gsm:"240 GSM",img:"images/image_ec659e23b385.webp",desc:"Heavyweight boxy tee with a cracked world map graphic. Thick collar, relaxed fit, holds its shape wash after wash."},
{id:"cargo-pants",name:"Cargo Pants",drop:"DROP 01",dropLabel:"DROP 01 — WORLD BURN",price:98,cat:"Bottoms",gsm:"320 GSM",img:"images/image_1a5a9ecb1074.webp",desc:"Baggy cargo pants with six utility pockets and adjustable ankle cords. Built for movement, styled for the street."},
{id:"abysm-hoodie",name:"ABYSM Hoodie",drop:"DROP 01",dropLabel:"DROP 01 — WORLD BURN",price:64,cat:"Hoodies",gsm:"400 GSM",img:"images/image_019ca35afbd3.webp",desc:"The core ABYSM hoodie. Heavyweight cotton, oversized fit, and a bold chest mark. The one to start with."},
{id:"surveillance-zip",name:"Surveillance Zip-Up",drop:"DROP 02",dropLabel:"DROP 02 — SURVEILLANCE",price:108,cat:"Hoodies",gsm:"400 GSM",img:"images/image_019ca35afbd3.webp",desc:"Heavyweight full-zip with a surveillance-inspired graphic. Oversized hood, metal zip, and room to layer underneath."},
{id:"surveillance-shorts",name:"Surveillance Shorts",drop:"DROP 02",dropLabel:"DROP 02 — SURVEILLANCE",price:42,cat:"Bottoms",gsm:"280 GSM",img:"images/image_1a5a9ecb1074.webp",desc:"Baggy cargo shorts with utility pockets and a relaxed, above-knee cut. Heavy cotton twill that breaks in with wear."},
{id:"abysm-joggers",name:"ABYSM Joggers",drop:"DROP 02",dropLabel:"DROP 02 — SURVEILLANCE",price:58,cat:"Bottoms",gsm:"360 GSM",img:"images/image_1a5a9ecb1074.webp",desc:"Heavyweight fleece joggers with a baggy thigh and tapered cuff. Elastic waist, deep pockets, made for all-day wear."},
{id:"system-error-tee",name:"System Error Tee",drop:"DROP 03",dropLabel:"DROP 03 — SYSTEM ERROR",price:45,cat:"Tees",gsm:"240 GSM",img:"images/image_ec659e23b385.webp",desc:"Boxy heavyweight tee with a glitch system-error graphic. Thick, structured cotton with a boxy, oversized drape."},
{id:"no-signal-puffer",name:"No Signal Puffer",drop:"DROP 03",dropLabel:"DROP 03 — SYSTEM ERROR",price:165,cat:"Jackets",gsm:"INSULATED",img:"images/image_fb2f3ca748c5.webp",desc:"Cropped, boxy puffer with a no-signal graphic and matte hardware. Warm, wind-resistant, and built to sit over a hoodie."},
{id:"07-jersey",name:"07 Jersey",drop:"DROP 03",dropLabel:"DROP 03 — SYSTEM ERROR",price:65,cat:"Tees",gsm:"220 GSM",img:"images/image_ec659e23b385.webp",desc:"Oversized mesh jersey with a bold 07 back number. Breathable, boxy, and made to layer over a long sleeve."},
{id:"distort-sweatshirt",name:"Distort Reality Sweatshirt",drop:"DROP 04",dropLabel:"DROP 04 — DISTORT REALITY",price:62,cat:"Hoodies",gsm:"400 GSM",img:"images/image_b96e84830870.webp",desc:"Heavyweight crewneck with a warped, distorted graphic. Oversized fit, ribbed cuffs, and a dense fleece interior."},
{id:"distort-long-sleeve",name:"Distort Reality Long Sleeve",drop:"DROP 04",dropLabel:"DROP 04 — DISTORT REALITY",price:58,cat:"Tees",gsm:"240 GSM",img:"images/image_b96e84830870.webp",desc:"Heavyweight long sleeve with a distorted reality print. Boxy fit, thick cuffs, made to be worn alone or layered."},
{id:"demonic-tee",name:"Demonic Tee",drop:"DROP 04",dropLabel:"DROP 04 — DISTORT REALITY",price:42,cat:"Tees",gsm:"240 GSM",img:"images/image_ec659e23b385.webp",desc:"Boxy heavyweight tee with a dark, distorted graphic. Structured cotton, thick collar, and a fit that stays oversized."},
{id:"abysm-zip-hoodie",name:"ABYSM Zip Hoodie",drop:"DROP 04",dropLabel:"DROP 04 — DISTORT REALITY",price:68,cat:"Hoodies",gsm:"400 GSM",img:"images/image_019ca35afbd3.webp",desc:"Heavyweight zip hoodie with an ABYSM chest mark. Oversized, double-lined hood, and a clean silhouette for layering."},
{id:"cap",name:"Cap",drop:"ACCESSORIES",dropLabel:"ACCESSORIES",price:38,cat:"Accessories",gsm:"ONE SIZE",img:"images/image_800e355e9449.webp",desc:"Structured six-panel cap with an embroidered ABYSM mark. Adjustable strap, curved brim, worn low."},
{id:"backpack",name:"Backpack",drop:"ACCESSORIES",dropLabel:"ACCESSORIES",price:68,cat:"Accessories",gsm:"ONE SIZE",img:"images/image_09ce2e94b853.webp",desc:"Heavy-duty backpack with padded laptop sleeve, utility straps, and water-resistant shell. Built to carry the whole fit."},
{id:"crossbody-bag",name:"Crossbody Bag",drop:"ACCESSORIES",dropLabel:"ACCESSORIES",price:52,cat:"Accessories",gsm:"ONE SIZE",img:"images/image_800e355e9449.webp",desc:"Compact crossbody with a main compartment, front utility pocket, and adjustable strap. Sits clean across a hoodie."},
{id:"beanie",name:"Beanie",drop:"ACCESSORIES",dropLabel:"ACCESSORIES",price:45,cat:"Accessories",gsm:"ONE SIZE",img:"images/image_800e355e9449.webp",desc:"Double-knit beanie with a folded cuff and small ABYSM mark. Warm, structured, and made to hold its shape."},
{id:"socks",name:"Socks",drop:"ACCESSORIES",dropLabel:"ACCESSORIES",price:16,cat:"Accessories",gsm:"ONE SIZE",img:"images/image_800e355e9449.webp",desc:"Heavyweight crew socks with cushioned sole and reinforced heel. Three-pack, built for boots and sneakers alike."}
];
let drop="ALL", category="All", search="", sort="Featured";
let cart=[]; // {id, size, qty}
let selected=null, selSize="M", qty=1;
const grid=document.getElementById("productGrid");
const resultCount=document.getElementById("resultCount");
function scrollToGrid(){document.getElementById("shop").scrollIntoView({behavior:"smooth"})}
function setDrop(d){drop=d; document.querySelectorAll("#dropTabs button").forEach(b=>b.classList.toggle("active", b.dataset.drop===d)); render();}
document.querySelectorAll("#dropTabs button").forEach(b=>b.addEventListener("click",()=>setDrop(b.dataset.drop)));
document.querySelectorAll(".nav button").forEach(b=>{b.addEventListener("click",()=>{ if(b.dataset.drop) setDrop(b.dataset.drop); if(b.dataset.cat){category=b.dataset.cat; document.getElementById("catSelect").value=category;} scrollToGrid(); render(); })});
document.getElementById("catSelect").addEventListener("change",e=>{category=e.target.value; render();});
document.getElementById("searchInput").addEventListener("input",e=>{search=e.target.value.toLowerCase(); render();});
document.getElementById("sortSelect").addEventListener("change",e=>{sort=e.target.value; render();});
document.getElementById("menuBtn").addEventListener("click",()=>{const n=document.getElementById("mainNav"); n.style.display=n.style.display==="flex"?"none":"flex";});
function filtered(){
  let list=PRODUCTS.filter(p=>(drop==="ALL"||p.drop===drop)&&(category==="All"||p.cat===category)&&(p.name.toLowerCase().includes(search)||p.dropLabel.toLowerCase().includes(search)));
  if(sort==="Low") list=[...list].sort((a,b)=>a.price-b.price);
  if(sort==="High") list=[...list].sort((a,b)=>b.price-a.price);
  return list;
}
function render(){
  const list=filtered();
  resultCount.textContent=list.length+" products — "+(drop==="ALL"?"All Drops":drop);
  grid.innerHTML=list.map(p=>`
    <article class="card" onclick="openProduct('${p.id}')">
      <div class="card-img-wrap"><img src="${p.img}" alt="${p.name}">${p.badge?`<span class="badge">${p.badge}</span>`:""}<span class="drop-tag">${p.dropLabel}</span></div>
      <div class="card-body"><h3>${p.name}</h3><p>${p.cat} • ${p.gsm}</p><div class="card-foot"><span class="price">$${p.price}.00</span><button class="quick" onclick="event.stopPropagation();quickAdd('${p.id}')">ADD +</button></div></div>
    </article>`).join("") || "<p style='grid-column:1/-1;color:#999;padding:20px'>No products match. Try another drop or search.</p>";
}
function openProduct(id){
  selected=PRODUCTS.find(p=>p.id===id); selSize=selected.cat==="Accessories"?"One Size":"M"; qty=1;
  document.getElementById("modalImg").src=selected.img;
  document.getElementById("modalDrop").textContent=selected.dropLabel;
  document.getElementById("modalName").textContent=selected.name;
  document.getElementById("modalPrice").textContent="$"+selected.price+".00";
  document.getElementById("modalDesc").textContent=selected.desc;
  document.getElementById("modalGsm").textContent=selected.gsm;
  const sizes=selected.cat==="Accessories"?["One Size"]:["XS","S","M","L","XL","2XL","3XL"];
  document.getElementById("sizeRow").innerHTML=sizes.map(s=>`<button class="${s===selSize?"active":""}" onclick="pickSize('${s}',this)">${s}</button>`).join("");
  document.getElementById("qtyVal").textContent=qty;
  document.getElementById("modalOverlay").hidden=false;
}
function pickSize(s,el){selSize=s; document.querySelectorAll("#sizeRow button").forEach(b=>b.classList.remove("active")); el.classList.add("active");}
function quickAdd(id){const p=PRODUCTS.find(x=>x.id===id); addToCart(p,"M",1); openCart();}
function addToCart(p,size,q){
  const key=p.id+"|"+size; const ex=cart.find(c=>c.key===key);
  if(ex) ex.qty+=q; else cart.push({key,id:p.id,size,qty:q});
  updateCart(); document.getElementById("modalOverlay").hidden=true;
}
document.getElementById("addToCartBtn").addEventListener("click",()=>{ if(selected) addToCart(selected,selSize,qty); openCart(); });
document.getElementById("closeModal").addEventListener("click",()=>document.getElementById("modalOverlay").hidden=true);
document.getElementById("modalOverlay").addEventListener("click",e=>{if(e.target.id==="modalOverlay") e.target.hidden=true;});
document.getElementById("qtyMinus").addEventListener("click",()=>{qty=Math.max(1,qty-1); document.getElementById("qtyVal").textContent=qty;});
document.getElementById("qtyPlus").addEventListener("click",()=>{qty+=1; document.getElementById("qtyVal").textContent=qty;});
function updateCart(){
  const totalQty=cart.reduce((a,c)=>a+c.qty,0);
  document.getElementById("cartCount").textContent=totalQty;
  document.getElementById("cartCount2").textContent=totalQty;
  const itemsEl=document.getElementById("cartItems");
  if(!cart.length){ itemsEl.innerHTML="<p style='color:#999;padding:20px 0'>Your cart is empty.</p>"; }
  else{
    itemsEl.innerHTML=cart.map(c=>{const p=PRODUCTS.find(x=>x.id===c.id); return `<div class="cart-item"><img src="${p.img}"><div style="flex:1"><h4>${p.name}</h4><p>Size ${c.size} • $${p.price}.00</p><div class="qty-mini"><button onclick="changeQty('${c.key}',-1)">−</button><span>${c.qty}</span><button onclick="changeQty('${c.key}',1)">+</button></div></div><div><b>$${(p.price*c.qty).toFixed(2)}</b><br><button class="remove" onclick="removeItem('${c.key}')">Remove</button></div></div>`}).join("");
  }
  const sub=cart.reduce((a,c)=>a+PRODUCTS.find(x=>x.id===c.id).price*c.qty,0);
  document.getElementById("subtotal").textContent="$"+sub.toFixed(2);
  document.getElementById("shipping").textContent=sub>=150?"FREE":(sub===0?"—":"Calculated at checkout");
  const pct=Math.min(100, sub/150*100);
  document.getElementById("shipBar").style.width=pct+"%";
  document.getElementById("shipMsg").innerHTML=sub>=150?"<b style='color:#7CFC9A'>Free shipping unlocked ✓</b>":`You're <b>$${(150-sub).toFixed(2)}</b> away from free shipping`;
}
function changeQty(key,d){const c=cart.find(x=>x.key===key); if(!c) return; c.qty+=d; if(c.qty<=0) cart=cart.filter(x=>x.key!==key); updateCart();}
function removeItem(key){cart=cart.filter(x=>x.key!==key); updateCart();}
function openCart(){document.getElementById("cartOverlay").hidden=false;}
function closeCartFn(){document.getElementById("cartOverlay").hidden=true;}
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCartFn);
document.getElementById("continueBtn").addEventListener("click",closeCartFn);
document.getElementById("cartOverlay").addEventListener("click",e=>{if(e.target.id==="cartOverlay") closeCartFn();});
document.getElementById("checkoutBtn").addEventListener("click",async()=>{ if(!cart.length){document.getElementById("checkoutMsg").textContent="Your cart is empty."; return;} const lines=cart.map(c=>{const p=PRODUCTS.find(x=>x.id===c.id); return `${c.qty} x ${p.name} (Size ${c.size}) - $${(p.price*c.qty).toFixed(2)}`;}); const total=cart.reduce((a,c)=>a+PRODUCTS.find(x=>x.id===c.id).price*c.qty,0).toFixed(2); const order=`ENTRAPMENTX512 order:\n${lines.join("\n")}\nSubtotal: $${total}`; try{ await navigator.clipboard.writeText(order); document.getElementById("checkoutMsg").textContent="Order copied — paste it in the chat that just opened."; }catch(e){ document.getElementById("checkoutMsg").textContent=order; } window.open("https://www.meta.ai/share/a/7778a955-b5af-4dab-867c-cd2a988450df","_blank"); });
document.getElementById("newsForm").addEventListener("submit",e=>{e.preventDefault(); document.getElementById("newsMsg").textContent="You're on the list — watch for the next drop."; document.getElementById("newsEmail").value="";});
render(); updateCart();
