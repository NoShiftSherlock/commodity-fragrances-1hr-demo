/* Commodity × Vesper Commerce — 1-hour delivery mockup interactions */

// ---------- Product catalog (homepage grid) ----------
// note = top-note keyword, size = full-size format, trial = the 1-hour-delivery trial size for this scent
const PRODUCTS = [
  { line:"Scent Space", name:"Moss",        img:"assets/f-moss.png",       note:"Woody",   size:"100ml", trial:"10ml",  price:"$155.00", status:"Best seller",   rating:"4.7 · 2,104" },
  { line:"Scent Space", name:"Milk",        img:"assets/f-milk.png",       note:"Musk",    size:"30ml",  trial:"2ml",   price:"$55.00",  status:"Best seller",   rating:"4.8 · 3,286" },
  { line:"Scent Space", name:"Gold",        img:"assets/f-gold.png",       note:"Amber",   size:"30ml",  trial:"2ml",   price:"$55.00",  status:"",              rating:"4.6 · 1,442" },
  { line:"Scent Space", name:"Velvet",      img:"assets/f-velvet.png",     note:"Floral",  size:"30ml",  trial:"2ml",   price:"$55.00",  status:"Back in stock", rating:"4.7 · 1,190" },
  { line:"Scent Space", name:"Book",        img:"assets/f-book.png",       note:"Woody",   size:"30ml",  trial:"10ml",  price:"$55.00",  status:"",              rating:"4.5 · 968" },
  { line:"Scent Space", name:"Paper",       img:"assets/f-paper.png",      note:"Clean",   size:"30ml",  trial:"10ml",  price:"$55.00",  status:"",              rating:"4.6 · 812" },
  { line:"Scent Space", name:"Juice",       img:"assets/f-juice.png",      note:"Fruity",  size:"30ml",  trial:"10ml",  price:"$55.00",  status:"",              rating:"4.5 · 604" },
  { line:"Scent Space", name:"Ice(d)",      img:"assets/f-iced.jpg",       note:"Fresh",   size:"30ml",  trial:"2ml",   price:"$55.00",  status:"New",           rating:"4.6 · 341" },
  { line:"Scent Space", name:"Milk Orchid", img:"assets/f-milkorchid.jpg", note:"Floral",  size:"30ml",  trial:"2ml",   price:"$55.00",  status:"New",           rating:"4.8 · 226" },
  { line:"Editions",    name:"Orris",       img:"assets/f-orris.jpg",      note:"Powdery", size:"100ml", trial:"10ml",  price:"$155.00", status:"Archive",       rating:"4.9 · 88" },
];

function cardHTML(p) {
  const lineClass = p.line.toLowerCase() === "editions" ? "bronze" : "gold";
  const statusTag = p.status ? `<span class="tag status">${p.status}</span>` : "";
  return `
  <a class="card" href="product.html">
    <div class="thumb">
      <div class="badges">
        <span class="tag line ${lineClass}"><span class="dot"></span> ${p.line}</span>
        ${statusTag}
        <span class="tag onehr">⚡ 1-hr</span>
      </div>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
    </div>
    <div class="body">
      <div class="line-label">${p.line}</div>
      <h3>${p.name}</h3>
      <div class="stats"><span><b>${p.note}</b></span><span><b>${p.size}</b> full size</span><span><b>${p.trial}</b> trial</span></div>
      <div class="rating">★ ${p.rating} reviews</div>
      <div class="foot">
        <span class="price">${p.price}</span>
        <button class="add" onclick="event.preventDefault();addToCart()">Add</button>
      </div>
    </div>
  </a>`;
}

// ---------- On-demand catalog (Commodity Now page) ----------
// Trial-first + gifting: Discovery Kits and 2ml samples lead, 10ml travel sprays round it out.
const NOW_PRODUCTS = [
  { line:"Discovery Kit", format:"6 x 2ml",  name:"Personal Discovery Kit",           img:"assets/kit-personal.png",              size:"Personal Scent Space", note:"Try 6 scents",  price:"$28.00" },
  { line:"Discovery Kit", format:"6 x 2ml",  name:"Expressive Discovery Kit",         img:"assets/kit-expressive.png",            size:"Expressive Scent Space", note:"Try 6 scents", price:"$28.00" },
  { line:"Discovery Kit", format:"6 x 2ml",  name:"Bold Discovery Kit",                img:"assets/kit-bold.png",                  size:"Bold Scent Space", note:"Try 6 scents",  price:"$28.00" },
  { line:"Discovery Kit", format:"multi",    name:"Archive Bestsellers Discovery Kit", img:"assets/kit-archive-bestsellers.jpg",   size:"Archive line",     note:"Gift-ready",     price:"$18.00" },
  { line:"Sample",        format:"2ml",      name:"Milk",        img:"assets/sample-milk-2ml.jpg",       size:"2ml sample", note:"Musk",    price:"$5.00" },
  { line:"Sample",        format:"2ml",      name:"Ice(d)",      img:"assets/sample-iced-2ml.jpg",       size:"2ml sample", note:"Fresh",   price:"$5.00" },
  { line:"Sample",        format:"2ml",      name:"Velvet",      img:"assets/sample-velvet-2ml.jpg",     size:"2ml sample", note:"Floral",  price:"$5.00" },
  { line:"Sample",        format:"2ml",      name:"Milk Orchid", img:"assets/sample-milkorchid-2ml.jpg", size:"2ml sample", note:"Floral",  price:"$5.00" },
  { line:"Scent Space",   format:"10ml travel", name:"Milk",     img:"assets/f-milk.png",                size:"10ml spray", note:"Musk",    price:"$34.00" },
  { line:"Scent Space",   format:"10ml travel", name:"Gold",     img:"assets/f-gold.png",                size:"10ml spray", note:"Amber",   price:"$34.00" },
];

function nowCardHTML(p) {
  const lineClass = p.line.toLowerCase() === "discovery kit" ? "bronze" : (p.line.toLowerCase()==="sample" ? "gold" : "gold");
  return `
  <div class="now-card">
    <div class="now-thumb">
      <button class="now-add" onclick="addToCart()" aria-label="Add ${p.name}">Add</button>
      <span class="now-protein">${p.note}<small>notes</small></span>
      <img src="${p.img}" alt="${p.name}" loading="lazy" />
    </div>
    <div class="now-body">
      <div class="now-format"><span class="tag line ${lineClass}"><span class="dot"></span> ${p.line}</span> · ${p.format}</div>
      <h3>${p.name}</h3>
      <div class="now-foot"><span class="now-size">${p.size}</span><span class="now-price">${p.price}</span></div>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("prodGrid");
  if (grid) grid.innerHTML = PRODUCTS.map(cardHTML).join("");
  const nowGrid = document.getElementById("nowGrid");
  if (nowGrid) nowGrid.innerHTML = NOW_PRODUCTS.map(nowCardHTML).join("");
  // restore cart count
  const c = sessionStorage.getItem("cartCount");
  if (c) setCartCount(parseInt(c, 10));
});

// Commodity Now address check -> reveal grid
function nowCheck() {
  const el = document.getElementById("nowAddrState");
  const grid = document.getElementById("nowGridWrap");
  if (el) el.classList.add("show");
  if (grid) grid.classList.add("show");
}

// ---------- Cart ----------
function setCartCount(n) {
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = n);
  sessionStorage.setItem("cartCount", n);
}
function addToCart() {
  const el = document.querySelector(".cart-count");
  const n = (el ? parseInt(el.textContent, 10) : 0) + 1;
  setCartCount(n);
  toast("Added to cart · eligible for 1-hour delivery ⚡");
}

// ---------- Homepage address availability ----------
function checkAvailability() {
  const box = document.getElementById("availResult");
  if (box) box.classList.add("show");
}

// ---------- PDP: purchase modes ----------
function setMode(mode) {
  document.querySelectorAll(".buy-mode").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  const isOneHr = mode === "onehr";
  const mod = document.getElementById("onehrModule");
  const stdBenefits = document.getElementById("stdBenefits");
  const stdBuyRow = document.getElementById("stdBuyRow");
  if (mod) mod.style.display = isOneHr ? "block" : "none";
  if (stdBenefits) stdBenefits.style.display = isOneHr ? "none" : "grid";
  if (stdBuyRow) stdBuyRow.style.display = isOneHr ? "none" : "flex";
  const addBtn = document.getElementById("addBtn");
  if (addBtn && !isOneHr) {
    addBtn.textContent = mode === "subscribe" ? "Subscribe — $49.50" : "Add to cart — $55.00";
  }
}
function pdpCheck() {
  const a = document.getElementById("pdpAvail");
  if (a) a.style.display = "block";
}
let q = 1;
function qty(d) {
  q = Math.max(1, q + d);
  const el = document.getElementById("qtyVal");
  if (el) el.textContent = q;
}

// ---------- Checkout v2: shipping + plan + totals ----------
const CO = { subtotal: 110.0, tax: 9.76, ship: 7.0, shipLabel: "1-Hour delivery" };

function selectShip(el) {
  document.querySelectorAll("#shipOpts .co-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  CO.ship = parseFloat(el.dataset.cost);
  CO.shipLabel = el.dataset.label || "Shipping";
  // show/hide the 1-hour routing note
  const note = document.getElementById("routeNote");
  if (note) note.style.display = el.classList.contains("onehr") ? "flex" : "none";
  updateCheckoutTotals();
}
function updateCheckoutTotals() {
  const total = CO.subtotal + CO.ship + CO.tax;
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set("sumShipLabel", CO.shipLabel);
  set("sumShip", CO.ship === 0 ? "FREE" : "$" + CO.ship.toFixed(2));
  set("sumTotal", "$" + total.toFixed(2));
  const inst = (total / 4).toFixed(2);
  set("instAmt", "$" + inst);
  const pb = document.getElementById("placeBtn");
  if (pb) pb.textContent = "Place order · $" + total.toFixed(2);
}
function selectPlan(el) {
  document.querySelectorAll("#planOpts .co-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
}
function placeOrder() {
  const oneHr = document.querySelector("#shipOpts .co-opt.selected.onehr");
  toast(oneHr ? "Order placed ⚡ Routing to nearest store — arriving in ~52 min"
              : "Order placed ✓ Thanks — your Commodity order is confirmed.");
}
document.addEventListener("DOMContentLoaded", updateCheckoutTotals);

// ---------- Slide-out cart drawer + rewards meter ----------
const CART = { name: "Milk", line: "Scent Space", img: "assets/f-milk.png", unit: 55.0, qty: 2, sub: false };
const TIERS = [
  { key: "ship", label: "Free Shipping",   at: 1, pos: 16 },
  { key: "gift", label: "Free 2ml Sample", at: 2, pos: 58 },
  { key: "cart", label: "Free Discovery Kit", at: 3, pos: 100 },
];

function injectCartDrawer() {
  if (document.getElementById("cartDrawer")) return;
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="cart-overlay" id="cartOverlay" onclick="closeCart()"></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Your cart">
      <div class="cart-head">
        <h2>Your cart <span id="cartQtyHead">(2)</span></h2>
        <button class="cart-close" onclick="closeCart()" aria-label="Close cart">✕</button>
      </div>
      <div class="meter">
        <div class="meter-tiers" id="meterTiers"></div>
        <div class="meter-track"><div class="meter-fill" id="meterFill"></div><div id="meterNodes"></div></div>
        <div class="meter-msg" id="meterMsg"></div>
      </div>
      <div class="cart-eligible"><span>⚡</span> <span>This item is eligible for <b>1-hour delivery</b> in New York.</span></div>
      <div class="cart-body" id="cartBody"></div>
      <div class="cart-foot">
        <div class="cart-sub-toggle">
          <label><input type="checkbox" id="cartSub" onchange="toggleSub()" /> Subscribe to your cart &amp; save.</label>
          <span class="save">Save 10%</span>
        </div>
        <button class="cart-checkout" onclick="location.href='checkout.html'" id="cartCheckoutBtn">Checkout — $78</button>
        <div class="cart-fineprint">Taxes, discounts and shipping calculated at checkout.</div>
      </div>
    </aside>`;
  document.body.appendChild(wrap);
  renderCart();
}

function renderCart() {
  const q = CART.qty;
  // tiers
  const tiers = document.getElementById("meterTiers");
  if (tiers) tiers.innerHTML = TIERS.map(t => `<div class="meter-tier ${q >= t.at ? "done" : ""}">${t.label}</div>`).join("");
  // nodes
  const nodes = document.getElementById("meterNodes");
  if (nodes) nodes.innerHTML = TIERS.map(t => {
    const state = q >= t.at ? (q === t.at ? "current" : "done") : "";
    return `<div class="meter-node ${state}" style="left:${t.pos}%"><span class="lbl">${t.at} bottle${t.at>1?"s":""}</span></div>`;
  }).join("");
  // fill
  const fill = document.getElementById("meterFill");
  if (fill) {
    let pct = 6;
    if (q >= 4) pct = 100; else if (q === 3) pct = 58; else if (q === 2) pct = 16; else pct = 6;
    fill.style.width = pct + "%";
  }
  // message
  const msg = document.getElementById("meterMsg");
  if (msg) {
    if (q >= 4) msg.innerHTML = `🎉 You've unlocked a <b>free Discovery Kit</b>!`;
    else if (q === 3) msg.innerHTML = `Add <b>1 more bottle</b> to unlock a free Discovery Kit.`;
    else if (q === 2) msg.innerHTML = `<span class="bolt">✓</span> Free shipping unlocked — add 1 more for a <b>free gift</b>.`;
    else msg.innerHTML = `Add <b>1 more bottle</b> for free shipping.`;
  }
  // line item
  const body = document.getElementById("cartBody");
  if (body) body.innerHTML = `
    <div class="cart-line">
      <div class="im"><img src="${CART.img}" alt="" /></div>
      <div class="info">
        <div class="ln"><span class="dot"></span> ${CART.line}</div>
        <h3>${CART.name}</h3>
        <div class="pr">$${CART.unit.toFixed(2)}&nbsp; | &nbsp;30ml Eau de Parfum</div>
        <div class="sub-row"><span>Subscription:<br/>${CART.sub ? "Subscribe & Save 10%" : "One-Time Purchase"}</span><a href="#" onclick="event.preventDefault();toggleSubLink()">Edit</a></div>
        <div class="qty-row2">
          <div class="cart-stepper"><button onclick="cartQty(-1)">−</button><span id="cartLineQty">${CART.qty}</span><button onclick="cartQty(1)">+</button></div>
          <button class="rm" onclick="cartRemove()">Remove</button>
        </div>
      </div>
    </div>`;
  // header + checkout total
  const factor = CART.sub ? 0.9 : 1;
  const total = CART.qty * CART.unit * factor;
  const head = document.getElementById("cartQtyHead");
  if (head) head.textContent = `(${CART.qty})`;
  const btn = document.getElementById("cartCheckoutBtn");
  if (btn) btn.textContent = `Checkout — $${total.toFixed(total % 1 ? 2 : 0)}`;
  setCartCount(CART.qty);
}
function openCart() { injectCartDrawer(); requestAnimationFrame(() => { document.getElementById("cartOverlay").classList.add("open"); document.getElementById("cartDrawer").classList.add("open"); }); }
function closeCart() { const o=document.getElementById("cartOverlay"), d=document.getElementById("cartDrawer"); if(o)o.classList.remove("open"); if(d)d.classList.remove("open"); }
function cartQty(d) { CART.qty = Math.max(1, CART.qty + d); renderCart(); }
function cartRemove() { CART.qty = 1; renderCart(); }
function toggleSub() { CART.sub = document.getElementById("cartSub").checked; renderCart(); }
function toggleSubLink() { CART.sub = !CART.sub; const c=document.getElementById("cartSub"); if(c)c.checked=CART.sub; renderCart(); }

// ---------- Mobile hamburger menu ----------
function injectMobileMenu() {
  if (document.getElementById("mobileMenu")) return;
  const active = location.pathname.endsWith("commodity-now.html") ? "commodity-now" : "";
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <div class="menu-overlay" id="menuOverlay" onclick="closeMenu()"></div>
    <nav class="mobile-menu" id="mobileMenu" aria-label="Menu">
      <div class="mm-head">
        <span class="wordmark">COMMODITY</span>
        <button class="mm-close" onclick="closeMenu()" aria-label="Close menu">✕</button>
      </div>
      <div class="mm-links">
        <a href="index.html#shop">Shop all</a>
        <a href="index.html#shop">Scent Space</a>
        <a href="index.html#shop">Editions</a>
        <a href="index.html#shop">Gifts &amp; Sets</a>
        <a href="commodity-now.html" class="${active === "commodity-now" ? "active" : ""}">Commodity Now</a>
      </div>
      <div class="mm-cta"><a href="commodity-now.html" class="btn btn-white btn-block">⚡ Check your address</a></div>
      <div class="mm-sub">
        <a href="#">Store locator</a>
        <a href="#">Wholesale</a>
        <a href="checkout.html" onclick="event.preventDefault();closeMenu();openCart()">Cart</a>
      </div>
    </nav>`;
  document.body.appendChild(wrap);
}
function openMenu() { injectMobileMenu(); requestAnimationFrame(() => { document.getElementById("menuOverlay").classList.add("open"); document.getElementById("mobileMenu").classList.add("open"); }); }
function closeMenu() { const o = document.getElementById("menuOverlay"), m = document.getElementById("mobileMenu"); if (o) o.classList.remove("open"); if (m) m.classList.remove("open"); }

// ---------- tiny toast ----------
function toast(msg) {
  let t = document.getElementById("__toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "__toast";
    t.style.cssText = "position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#0a0a0a;color:#fff;padding:13px 22px;border-radius:999px;font-family:var(--mono),monospace;font-size:13px;z-index:200;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:opacity .25s ease;";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.opacity = "0"; }, 2600);
}
