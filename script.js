/* ====== EDIT THESE ====== */
const SHOP = {
  whatsapp: "919999999999", // country code + number, no + or spaces
  address: "Add your shop address",
  hours: "Add your timings",
  phone: "Add your phone number"
};
/* ======================== */

const SIZES = {
  drinks:   ["Mini 150 ml", "Medium 250 ml", "Large 400 ml"],
  desserts: ["Mini 100 g",  "Medium 150 g",  "Large 200 g"]
};
const NOTES = {
  drinks: "Mini 150 ml, Medium 250 ml, Large 400 ml",
  desserts: "Dessert portions: Mini 100 g, Medium 150 g, Large 200 g"
};
const ITEMS = [
 {id:"classic",cat:"drinks",name:"Classic Jigarthanda",tag:"Original",desc:"Chilled milk, badam pisin, measured nannari syrup and a scoop of ice cream.",p:[40,60,90]},
 {id:"kesar-badam",cat:"drinks",name:"Kesar Badam Jigarthanda",tag:"",desc:"The classic base with a gentle saffron note and a light almond-pista garnish.",p:[60,90,130]},
 {id:"chocolate-crunch",cat:"drinks",name:"Chocolate Crunch Jigarthanda",tag:"Light topping",desc:"Classic jigarthanda finished with a light chocolate drizzle and cocoa crunch.",p:[75,110,150]},
 {id:"salted-caramel",cat:"drinks",name:"Salted Caramel Jigarthanda",tag:"Light topping",desc:"A restrained caramel swirl and a few brownie crumbs over the familiar jigarthanda base.",p:[65,95,135]},
 {id:"pista-kunafa",cat:"drinks",name:"Pista Kunafa Jigarthanda",tag:"Crunch topping",desc:"Classic jigarthanda topped with a small portion of crisp kunafa and pistachio.",p:[75,110,150]},
 {id:"rose-strawberry",cat:"drinks",name:"Rose-Strawberry Jigarthanda",tag:"Fruit accent",desc:"A delicate rose note and fresh strawberry pieces; the milk and nannari base stays in front.",p:[55,85,125]},
 {id:"mango-malai",cat:"drinks",name:"Mango Malai Jigarthanda",tag:"Seasonal",desc:"Classic base with a spoon of seasonal mango pulp and fresh malai.",p:[55,85,125]},
 {id:"cookie-crunch",cat:"drinks",name:"Cookie Crunch Jigarthanda",tag:"Crunch topping",desc:"Crushed cocoa biscuits as a light topping over classic jigarthanda.",p:[55,85,125]},
 {id:"tender-coconut",cat:"drinks",name:"Tender Coconut Nannari",tag:"Local",desc:"Classic base with tender-coconut malai and a measured nannari note.",p:[55,85,125]},
 {id:"no-sugar",cat:"drinks",name:"Classic Jigarthanda, No Added Sugar",tag:"No added sugar",desc:"The familiar classic taste made with unsweetened milk and a suitable non-sugar sweetener; no sugar syrup.",p:[50,80,115]},
 {id:"falooda",cat:"desserts",name:"Jigarthanda Falooda Cup",tag:"Signature dessert",desc:"A spoonable layered dessert with classic jigarthanda milk, a little vermicelli, basil seeds and a light ice-cream crown.",p:[65,95,130]},
 {id:"kulfi",cat:"desserts",name:"Jigarthanda Kulfi Slice",tag:"Frozen",desc:"Slow-frozen jigarthanda kulfi with badam pisin notes, nuts and a gentle nannari ripple.",p:[45,70,95]},
 {id:"milk-cake",cat:"desserts",name:"Jigarthanda Milk Cake",tag:"Milk dessert",desc:"Soft milk cake lightly soaked in jigarthanda-flavoured milk and finished with almond slivers.",p:[55,85,115]},
 {id:"biscuit-sandwich",cat:"desserts",name:"Jigarthanda Biscuit Sandwich",tag:"Handheld",desc:"A kulfi-style jigarthanda centre held between crisp biscuit layers.",p:[50,75,105]},
 {id:"pudding",cat:"desserts",name:"Jigarthanda Pudding",tag:"Chilled",desc:"Chilled set-milk pudding with classic jigarthanda flavour, a light nannari caramel and badam pisin pearls.",p:[50,75,105]}
];

const $ = s => document.querySelector(s);
let cat = "drinks", filter = "All", cart = [], picked = {};

function renderChips(){
  const tags = ["All", ...new Set(ITEMS.filter(i=>i.cat===cat && i.tag).map(i=>i.tag))];
  $("#chips").innerHTML = tags.map(t=>`<button class="chip ${t===filter?"on":""}" data-t="${t}">${t}</button>`).join("");
}
function renderGrid(){
  $("#catNote").textContent = NOTES[cat];
  $("#grid").innerHTML = ITEMS.filter(i=>i.cat===cat && (filter==="All"||i.tag===filter)).map(i=>{
    const s = picked[i.id] ?? 1;
    return `<article class="card">
      <img src="images/${i.id}.jpg" alt="${i.name}" loading="lazy" width="400" height="400">
      <div class="card-body">
        <h3>${i.name}</h3>${i.tag?`<span class="tag">${i.tag}</span>`:""}
        <p>${i.desc}</p>
        <div class="size-row">${SIZES[i.cat].map((l,k)=>`<button class="size" data-id="${i.id}" data-k="${k}" aria-pressed="${k===s}">${l}<b>₹${i.p[k]}</b></button>`).join("")}</div>
        <button class="add" data-id="${i.id}">Add to order</button>
      </div></article>`;
  }).join("");
}
function renderCart(){
  const n = cart.reduce((a,c)=>a+c.q,0);
  $("#cartCount").textContent = n;
  $("#cartEmpty").hidden = n>0;
  $("#cartList").innerHTML = cart.map((c,x)=>`<li><span>${c.name}<br><small>${SIZES[c.cat][c.k]} · ₹${c.price}</small></span>
    <span class="qty"><button data-x="${x}" data-d="-1" aria-label="Remove one">-</button>${c.q}<button data-x="${x}" data-d="1" aria-label="Add one">+</button></span></li>`).join("");
  $("#cartTotal").textContent = "₹" + cart.reduce((a,c)=>a+c.price*c.q,0);
}
function toggleCart(open){
  $("#drawer").classList.toggle("open",open);$("#scrim").classList.toggle("on",open);
  $("#drawer").setAttribute("aria-hidden",!open);
}
function waText(){
  const lines = cart.map(c=>`${c.q} x ${c.name} (${SIZES[c.cat][c.k]}) - ₹${c.price*c.q}`);
  return `Hi, I'd like to order:\n${lines.join("\n")}\nTotal: ₹${cart.reduce((a,c)=>a+c.price*c.q,0)}`;
}

document.addEventListener("click",e=>{
  const t = e.target.closest("button"); if(!t) return;
  if(t.classList.contains("tab")){cat=t.dataset.cat;filter="All";document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",b===t));renderChips();renderGrid();}
  else if(t.classList.contains("chip")){filter=t.dataset.t;renderChips();renderGrid();}
  else if(t.classList.contains("size")){picked[t.dataset.id]=+t.dataset.k;renderGrid();}
  else if(t.classList.contains("add")){
    const i = ITEMS.find(x=>x.id===t.dataset.id), k = picked[i.id] ?? 1;
    const hit = cart.find(c=>c.id===i.id&&c.k===k);
    hit ? hit.q++ : cart.push({id:i.id,cat:i.cat,name:i.name,k,price:i.p[k],q:1});
    renderCart(); t.textContent="Added"; t.classList.add("done");
    setTimeout(()=>{t.textContent="Add to order";t.classList.remove("done")},900);
  }
  else if(t.dataset.x!==undefined){const c=cart[+t.dataset.x];c.q+=+t.dataset.d;if(c.q<1)cart.splice(+t.dataset.x,1);renderCart();}
});
$("#cartBtn").onclick=()=>toggleCart(true);
$("#closeCart").onclick=$("#scrim").onclick=()=>toggleCart(false);
document.addEventListener("keydown",e=>{if(e.key==="Escape")toggleCart(false)});
$("#clearCart").onclick=()=>{cart=[];renderCart()};
$("#sendWA").onclick=()=>{
  if(!cart.length){$("#cartEmpty").textContent="Add at least one item first.";$("#cartEmpty").hidden=false;return;}
  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(waText())}`,"_blank","noopener");
};
$("#waLink").href=`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent("Hi, I have a question about the menu.")}`;
$("#visitInfo").innerHTML=`${SHOP.address}<br>${SHOP.hours}<br>${SHOP.phone}`;
renderChips();renderGrid();renderCart();
