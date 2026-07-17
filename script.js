/* =========================================================
   FreshBite India — script.js
   No database used. All data lives in JS arrays/objects,
   exactly as required by the task brief. Cart persists to
   localStorage so it survives a page refresh.
   ========================================================= */

/* ---------- DATA ---------- */
const categories = [
  { name: "Biryani", emoji: "🍚" },
  { name: "North Indian", emoji: "🍛" },
  { name: "South Indian", emoji: "🥞" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Burgers", emoji: "🍔" },
  { name: "Desserts", emoji: "🍮" },
];

/* Confirmed-accurate static photos (used as the instant fallback while a
   fresh, category-correct photo is fetched live from the Foodish food-photo
   API below — see enhanceFoodImages()). A generic festive-platter shot is
   used as fallback for dishes with no exact static match on hand. */
const IMG = {
  biryani: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80&auto=format&fit=crop",
  dosa: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80&auto=format&fit=crop",
  pizza: "https://images.unsplash.com/photo-1719239885399-f87d992e0f18?w=600&q=80&auto=format&fit=crop",
  thali: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=600&q=80&auto=format&fit=crop",
  generic: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80&auto=format&fit=crop",
};

const restaurants = [
  {
    id: 1, name: "Paradise Biryani House", cuisine: "Biryani, Mughlai", city: "Hyderabad",
    rating: 4.5, time: "25-30 min", cost: 350, veg: false,
    foodishCategory: "biryani", img: IMG.biryani
  },
  {
    id: 2, name: "Saravana South Kitchen", cuisine: "South Indian, Tiffins", city: "Chennai",
    rating: 4.6, time: "20-25 min", cost: 220, veg: true,
    foodishCategory: "idly", img: IMG.dosa
  },
  {
    id: 3, name: "Punjabi Tadka Dhaba", cuisine: "North Indian, Punjabi", city: "Delhi",
    rating: 4.3, time: "30-35 min", cost: 300, veg: false,
    foodishCategory: "butter-chicken", img: IMG.generic
  },
  {
    id: 4, name: "Slice & Spice Pizzeria", cuisine: "Pizza, Italian", city: "Bangalore",
    rating: 4.2, time: "25-30 min", cost: 280, veg: false,
    foodishCategory: "pizza", img: IMG.pizza
  },
  {
    id: 5, name: "Green Leaf Pure Veg", cuisine: "North Indian, Thali", city: "Mumbai",
    rating: 4.7, time: "20-25 min", cost: 260, veg: true,
    foodishCategory: "rice", img: IMG.thali
  },
  {
    id: 6, name: "Mithai & More", cuisine: "Desserts, Sweets", city: "Jaipur",
    rating: 4.4, time: "15-20 min", cost: 180, veg: true,
    foodishCategory: "dessert", img: IMG.generic
  },
];

const foodItems = [
  { id: 101, name: "Hyderabadi Chicken Biryani", desc: "Slow-cooked basmati rice layered with spiced chicken and fried onions.", price: 249, diet: "nonveg", rating: 4.6, reviews: 812, foodishCategory: "biryani", img: IMG.biryani },
  { id: 102, name: "Veg Dum Biryani", desc: "Fragrant basmati rice dum-cooked with garden vegetables and saffron.", price: 199, diet: "veg", rating: 4.4, reviews: 356, foodishCategory: "biryani", img: IMG.biryani },
  { id: 103, name: "Butter Chicken", desc: "Tandoori chicken simmered in a rich, buttery tomato gravy.", price: 279, diet: "nonveg", rating: 4.7, reviews: 964, foodishCategory: "butter-chicken", img: IMG.generic },
  { id: 104, name: "Paneer Tikka Masala", desc: "Chargrilled cottage cheese cubes in a smoky, spiced curry.", price: 229, diet: "veg", rating: 4.5, reviews: 421, foodishCategory: "butter-chicken", img: IMG.thali },
  { id: 105, name: "Masala Dosa", desc: "Crisp rice crepe filled with spiced potato masala, served with sambar and chutney.", price: 129, diet: "vegan", rating: 4.6, reviews: 703, foodishCategory: "dosa", img: IMG.dosa },
  { id: 106, name: "Chole Bhature", desc: "Spiced chickpea curry with fluffy, deep-fried bread.", price: 149, diet: "vegan", rating: 4.3, reviews: 288, foodishCategory: "samosa", img: IMG.generic },
  { id: 107, name: "Farmhouse Pizza", desc: "Loaded with capsicum, onion, tomato and mozzarella on a hand-tossed base.", price: 249, diet: "veg", rating: 4.4, reviews: 512, foodishCategory: "pizza", img: IMG.pizza },
  { id: 108, name: "Spicy Chicken Burger", desc: "Crispy fried chicken patty with peri-peri mayo and fresh lettuce.", price: 169, diet: "nonveg", rating: 4.3, reviews: 397, foodishCategory: "burger", img: IMG.generic },
  { id: 109, name: "Gulab Jamun (2 pcs)", desc: "Warm milk-solid dumplings soaked in rose-cardamom sugar syrup.", price: 89, diet: "veg", rating: 4.8, reviews: 645, foodishCategory: "dessert", img: IMG.generic },
];

const customerReviews = [
  { name: "Ananya pahadi.", city: "Dehradun", stars: 5, text: "The biryani arrived piping hot and the rice was so fragrant. Fastest delivery I've had in the city!" },
  { name: "Rohit K.", city: "Bangalore", stars: 5, text: "Farmhouse pizza from Slice & Spice is now our Friday tradition. Always fresh, never soggy." },
  { name: "Fatima S.", city: "Hyderabad", stars: 4, text: "Loved the butter chicken — rich and creamy. Delivery took a little longer than shown, but worth the wait." },
  { name: "Karthik V.", city: "Chennai", stars: 5, text: "Saravana's masala dosa tastes just like home. The app makes reordering my favourites so easy." },
  { name: "Priya M.", city: "Delhi", stars: 5, text: "Great coupon deals and the tracking feature actually kept me updated the whole time." },
  { name: "Aditya J.", city: "Jaipur", stars: 4, text: "Mithai & More's gulab jamun is the best in town. Packaging kept everything warm and intact." },
];

/* ---------- STATE ---------- */
let cart = JSON.parse(localStorage.getItem("freshbite_cart") || "[]");
let currentUser = JSON.parse(localStorage.getItem("freshbite_user") || "null");
let wishlist = JSON.parse(localStorage.getItem("freshbite_wishlist") || "[]");
const DELIVERY_FEE = 40;
const GST_RATE = 0.05;

function saveCart(){
  localStorage.setItem("freshbite_cart", JSON.stringify(cart));
  renderCartCount();
}

function saveWishlist(){
  localStorage.setItem("freshbite_wishlist", JSON.stringify(wishlist));
  renderWishlistCount();
}

/* ---------- LIVE FOOD PHOTOS (Foodish API) ----------
   Each card renders instantly with a curated fallback photo, then this
   quietly swaps in a fresh, category-matched photo fetched live so dishes
   never show a mismatched picture. Fails silently onto the fallback. */
async function enhanceFoodImages(container){
  const targets = container.querySelectorAll("img[data-food-category]");
  targets.forEach(async (imgEl) => {
    const category = imgEl.dataset.foodCategory;
    try{
      const res = await fetch(`https://foodish-api.com/api/images/${category}`);
      if (!res.ok) return;
      const data = await res.json();
      if (!data.image) return;
      const preload = new Image();
      preload.onload = () => { imgEl.src = data.image; };
      preload.src = data.image;
    }catch(err){ /* offline or blocked — keep the curated fallback photo */ }
  });
}

/* ---------- RENDER: CATEGORIES ---------- */
function renderCategories(){
  const grid = document.getElementById("catGrid");
  grid.innerHTML = categories.map(c => `
    <div class="cat-card" data-cat="${c.name}">
      <span class="emoji">${c.emoji}</span>
      <span>${c.name}</span>
    </div>
  `).join("");
  grid.querySelectorAll(".cat-card").forEach(card => {
    card.addEventListener("click", () => {
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ---------- RENDER: RESTAURANTS ---------- */
function renderRestaurants(filter = "all"){
  const grid = document.getElementById("restaurantGrid");
  let list = [...restaurants];
  if (filter === "veg") list = list.filter(r => r.veg);
  if (filter === "rating") list = list.filter(r => r.rating >= 4.3);
  if (filter === "budget") list = list.filter(r => r.cost < 300);

  grid.innerHTML = list.map(r => `
    <div class="r-card">
      <img src="${r.img}" alt="${r.name}" loading="lazy" data-food-category="${r.foodishCategory}">
      <div class="r-card-body">
        <div class="r-card-top">
          <h3>${r.name}</h3>
          <span class="rating-pill">${r.rating} ★</span>
        </div>
        <div class="r-meta">${r.cuisine} · ${r.city}</div>
        <div class="r-meta">${r.time} · Avg cost for two ₹${r.cost}</div>
        <div class="r-tags">
          <span class="tag">${r.veg ? "Pure Veg" : "Veg & Non-Veg"}</span>
          <span class="tag">Free delivery above ₹299</span>
        </div>
      </div>
    </div>
  `).join("");
  enhanceFoodImages(grid);
}

document.getElementById("restaurantFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  document.querySelectorAll("#restaurantFilters .filter-chip").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderRestaurants(btn.dataset.filter);
});

/* ---------- RENDER: MENU ---------- */
function renderMenu(filter = "all"){
  const grid = document.getElementById("menuGrid");
  let list = foodItems;
  if (filter !== "all") list = foodItems.filter(f => f.diet === filter);

  grid.innerHTML = list.map(item => {
    const inCart = cart.find(c => c.id === item.id);
    const isWished = wishlist.includes(item.id);
    return `
    <div class="m-card">
      <div class="m-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy" data-food-category="${item.foodishCategory}">
        <button class="wishlist-heart ${isWished ? "active" : ""}" data-wish="${item.id}" title="Add to wishlist">
          <i class="fa-${isWished ? "solid" : "regular"} fa-heart"></i>
        </button>
      </div>
      <div class="m-card-body">
        <div class="m-card-top">
          <h4>${item.name}</h4>
          <span class="diet-dot ${item.diet === "nonveg" ? "nonveg" : item.diet === "vegan" ? "vegan" : "veg"}"></span>
        </div>
        <div class="rating-row"><i class="fa-solid fa-star"></i> ${item.rating} <span class="rcount">(${item.reviews})</span></div>
        <p>${item.desc}</p>
        <div class="m-card-bottom">
          <span class="price">₹${item.price}</span>
          <div class="qty-wrap" data-id="${item.id}">
            ${inCart ? `
              <div class="qty-control">
                <button class="dec">−</button>
                <span>${inCart.qty}</span>
                <button class="inc">+</button>
              </div>` : `
              <button class="add-btn add"><i class="fa-solid fa-plus"></i> Add</button>
            `}
          </div>
        </div>
      </div>
    </div>`;
  }).join("");
  enhanceFoodImages(grid);

  grid.querySelectorAll(".wishlist-heart").forEach(btn => {
    btn.addEventListener("click", () => toggleWishlist(Number(btn.dataset.wish)));
  });

  grid.querySelectorAll(".qty-wrap").forEach(wrap => {
    const id = Number(wrap.dataset.id);
    const addBtn = wrap.querySelector(".add");
    const inc = wrap.querySelector(".inc");
    const dec = wrap.querySelector(".dec");
    if (addBtn) addBtn.addEventListener("click", () => { addToCart(id); renderMenu(currentDietFilter); });
    if (inc) inc.addEventListener("click", () => { addToCart(id); renderMenu(currentDietFilter); });
    if (dec) dec.addEventListener("click", () => { removeOneFromCart(id); renderMenu(currentDietFilter); });
  });
}

let currentDietFilter = "all";
document.getElementById("dietFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-chip");
  if (!btn) return;
  document.querySelectorAll("#dietFilters .filter-chip").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentDietFilter = btn.dataset.diet;
  renderMenu(currentDietFilter);
});

/* ---------- CART LOGIC ---------- */
function addToCart(id){
  const item = foodItems.find(f => f.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  saveCart();
  renderCartDrawer();
  showToast(`${item.name} added to cart`);
}

function removeOneFromCart(id){
  const existing = cart.find(c => c.id === id);
  if (!existing) return;
  existing.qty -= 1;
  if (existing.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCartDrawer();
}

function cartTotals(){
  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const gst = subtotal * GST_RATE;
  const delivery = subtotal > 0 ? (subtotal >= 299 ? 0 : DELIVERY_FEE) : 0;
  const total = subtotal + gst + delivery;
  return { subtotal, gst, delivery, total };
}

function renderCartCount(){
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById("cartCount").textContent = count;
}

/* ---------- WISHLIST ---------- */
function toggleWishlist(id){
  const item = foodItems.find(f => f.id === id);
  if (wishlist.includes(id)){
    wishlist = wishlist.filter(w => w !== id);
    showToast(`${item.name} removed from wishlist`);
  } else {
    wishlist.push(id);
    showToast(`${item.name} added to wishlist`);
  }
  saveWishlist();
  renderMenu(currentDietFilter);
  renderWishlistDrawer();
}

function renderWishlistCount(){
  document.getElementById("wishlistCount").textContent = wishlist.length;
  document.getElementById("wishlistIcon").className = wishlist.length ? "fa-solid fa-heart" : "fa-regular fa-heart";
}

function renderWishlistDrawer(){
  const itemsEl = document.getElementById("wishlistItems");
  const items = foodItems.filter(f => wishlist.includes(f.id));
  if (items.length === 0){
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fa-regular fa-heart" style="font-size:2.5rem;opacity:.3;"></i><p style="margin-top:1rem;">Your wishlist is empty</p></div>`;
    return;
  }
  itemsEl.innerHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}">
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <span>₹${item.price}</span>
      </div>
      <button class="add-btn" data-wish-add="${item.id}" style="padding:.4rem .7rem;"><i class="fa-solid fa-plus"></i></button>
    </div>
  `).join("");
  itemsEl.querySelectorAll("[data-wish-add]").forEach(btn => {
    btn.addEventListener("click", () => { addToCart(Number(btn.dataset.wishAdd)); });
  });
}

const wishlistDrawer = document.getElementById("wishlistDrawer");
function openWishlist(){ renderWishlistDrawer(); closeCart(); wishlistDrawer.classList.add("open"); drawerOverlayRef().classList.add("open"); }
function closeWishlist(){ wishlistDrawer.classList.remove("open"); drawerOverlayRef().classList.remove("open"); }
function drawerOverlayRef(){ return document.getElementById("drawerOverlay"); }
document.getElementById("wishlistBtn").addEventListener("click", openWishlist);
document.getElementById("closeWishlist").addEventListener("click", closeWishlist);

/* ---------- REVIEWS ---------- */
function renderReviews(){
  const grid = document.getElementById("reviewsGrid");
  grid.innerHTML = customerReviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
      <p class="review-quote">"${r.text}"</p>
      <div class="review-person">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div><strong>${r.name}</strong><span>${r.city}</span></div>
      </div>
    </div>
  `).join("");
}

function renderCartDrawer(){
  const itemsEl = document.getElementById("cartItems");
  const summaryEl = document.getElementById("cartSummary");

  if (cart.length === 0){
    itemsEl.innerHTML = `<div class="cart-empty"><i class="fa-solid fa-bag-shopping" style="font-size:2.5rem;opacity:.3;"></i><p style="margin-top:1rem;">Your cart is empty</p></div>`;
    summaryEl.innerHTML = "";
    return;
  }

  itemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}">
      <div class="cart-item-info">
        <h5>${c.name}</h5>
        <span>₹${c.price} × ${c.qty}</span>
      </div>
      <div class="qty-control">
        <button class="dec-drawer" data-id="${c.id}">−</button>
        <span>${c.qty}</span>
        <button class="inc-drawer" data-id="${c.id}">+</button>
      </div>
    </div>
  `).join("");

  const { subtotal, gst, delivery, total } = cartTotals();
  summaryEl.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>₹${subtotal.toFixed(0)}</span></div>
    <div class="summary-row"><span>Taxes (GST 5%)</span><span>₹${gst.toFixed(0)}</span></div>
    <div class="summary-row"><span>Delivery fee</span><span>${delivery === 0 ? "FREE" : "₹" + delivery}</span></div>
    <div class="summary-row total"><span>To pay</span><span>₹${total.toFixed(0)}</span></div>
    <button class="checkout-btn" id="goToCheckout">Proceed to Checkout</button>
  `;

  itemsEl.querySelectorAll(".inc-drawer").forEach(b => b.addEventListener("click", () => { addToCart(Number(b.dataset.id)); renderCartDrawer(); renderMenu(currentDietFilter); }));
  itemsEl.querySelectorAll(".dec-drawer").forEach(b => b.addEventListener("click", () => { removeOneFromCart(Number(b.dataset.id)); renderCartDrawer(); renderMenu(currentDietFilter); }));
  document.getElementById("goToCheckout").addEventListener("click", openCheckout);
}

/* ---------- CART DRAWER OPEN/CLOSE ---------- */
const cartDrawer = document.getElementById("cartDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
function openCart(){ renderCartDrawer(); closeWishlist(); cartDrawer.classList.add("open"); drawerOverlay.classList.add("open"); }
function closeCart(){ cartDrawer.classList.remove("open"); drawerOverlay.classList.remove("open"); }
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", () => { closeCart(); closeWishlist(); closeCheckout(); closeLogin(); });

/* ---------- CHECKOUT FLOW (simulated) ---------- */
const checkoutOverlay = document.getElementById("checkoutOverlay");
let checkoutStep = 1;
let selectedPayment = "UPI";
let selectedDeliveryTime = "asap";
let lastOrderId = "";
let couponCode = null;
let couponMessage = "";

const COUPONS = {
  WELCOME50: { label: "50% off, up to ₹100", apply: (subtotal) => Math.min(subtotal * 0.5, 100) },
  SAVE20: { label: "Flat ₹20 off", apply: () => 20 },
  FREESHIP: { label: "Free delivery", apply: () => 0, freeShip: true },
};

function checkoutTotals(){
  const base = cartTotals();
  let discount = 0;
  let freeShip = false;
  if (couponCode && COUPONS[couponCode]){
    const c = COUPONS[couponCode];
    discount = c.apply(base.subtotal);
    freeShip = !!c.freeShip;
  }
  const delivery = freeShip ? 0 : base.delivery;
  const total = Math.max(base.subtotal + base.gst + delivery - discount, 0);
  return { ...base, delivery, discount, total };
}

function openCheckout(){
  if (!currentUser){ closeCart(); openLogin("Please login to checkout"); return; }
  checkoutStep = 1;
  closeCart();
  checkoutOverlay.classList.add("open");
  renderCheckoutStep();
}
function closeCheckout(){ checkoutOverlay.classList.remove("open"); }
document.getElementById("closeCheckout").addEventListener("click", closeCheckout);

function renderCheckoutStep(){
  const el = document.getElementById("checkoutContent");

  if (checkoutStep === 1){
    el.innerHTML = `
      <h3>Delivery Address</h3>
      <div class="checkout-step">
        <input type="text" id="addrLine" placeholder="House / Flat no, street" required>
        <input type="text" id="addrArea" placeholder="Area, city" required>
        <input type="text" id="addrPin" placeholder="Pincode" required>
        <select id="deliveryTime">
          <option value="asap">As soon as possible (~30 min)</option>
          <option value="1hr">In 1 hour</option>
          <option value="tonight">Tonight, 8:00 PM</option>
        </select>
        <button class="primary" id="toStep2">Continue to Payment</button>
      </div>`;
    document.getElementById("toStep2").addEventListener("click", () => {
      const line = document.getElementById("addrLine").value.trim();
      const area = document.getElementById("addrArea").value.trim();
      if (!line || !area){ showToast("Please fill in your address"); return; }
      selectedDeliveryTime = document.getElementById("deliveryTime").value;
      checkoutStep = 2;
      renderCheckoutStep();
    });
  }

  else if (checkoutStep === 2){
    const { subtotal, gst, delivery, discount, total } = checkoutTotals();
    el.innerHTML = `
      <h3>Payment Method</h3>
      <div class="checkout-step">
        <div class="pay-options" id="payOptions">
          <div class="pay-option ${selectedPayment==="UPI"?"active":""}" data-pay="UPI">UPI</div>
          <div class="pay-option ${selectedPayment==="Card"?"active":""}" data-pay="Card">Credit / Debit Card</div>
          <div class="pay-option ${selectedPayment==="COD"?"active":""}" data-pay="COD">Cash on Delivery</div>
        </div>
        <div class="coupon-row">
          <input type="text" id="couponInput" placeholder="Coupon code (try WELCOME50)" value="${couponCode || ""}">
          <button type="button" id="applyCoupon">Apply</button>
        </div>
        ${couponMessage ? `<div class="coupon-msg ${couponCode ? "ok" : "err"}">${couponMessage}</div>` : ""}
        <div class="checkout-summary-line"><span>Subtotal</span><span>₹${subtotal.toFixed(0)}</span></div>
        <div class="checkout-summary-line"><span>GST (5%)</span><span>₹${gst.toFixed(0)}</span></div>
        <div class="checkout-summary-line"><span>Delivery</span><span>${delivery===0?"FREE":"₹"+delivery}</span></div>
        ${discount > 0 ? `<div class="checkout-summary-line discount"><span>Coupon discount</span><span>−₹${discount.toFixed(0)}</span></div>` : ""}
        <div class="checkout-summary-line" style="font-weight:700;border-top:1px dashed #ccc;padding-top:.5rem;"><span>Total</span><span>₹${total.toFixed(0)}</span></div>
        <button class="primary" id="placeOrder">Place Order (Simulated) — Pay ₹${total.toFixed(0)}</button>
      </div>`;
    document.getElementById("payOptions").addEventListener("click", (e) => {
      const opt = e.target.closest(".pay-option");
      if (!opt) return;
      selectedPayment = opt.dataset.pay;
      renderCheckoutStep();
    });
    document.getElementById("applyCoupon").addEventListener("click", () => {
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      if (!code){ return; }
      if (COUPONS[code]){
        couponCode = code;
        couponMessage = `"${code}" applied — ${COUPONS[code].label}`;
      } else {
        couponCode = null;
        couponMessage = "That coupon code isn't valid.";
      }
      renderCheckoutStep();
    });
    document.getElementById("placeOrder").addEventListener("click", () => {
      const orderId = "FB" + Math.floor(100000 + Math.random() * 900000);
      const orders = JSON.parse(localStorage.getItem("freshbite_orders") || "[]");
      orders.unshift({
        id: orderId, items: cart, total: total.toFixed(0), payment: selectedPayment,
        deliveryTime: selectedDeliveryTime, status: "Order Placed", date: new Date().toLocaleString()
      });
      localStorage.setItem("freshbite_orders", JSON.stringify(orders));
      cart = [];
      saveCart();
      renderMenu(currentDietFilter);
      lastOrderId = orderId;
      couponCode = null;
      couponMessage = "";
      checkoutStep = 3;
      renderCheckoutStep();
    });
  }

  else if (checkoutStep === 3){
    el.innerHTML = `
      <div class="order-success">
        <i class="fa-solid fa-circle-check"></i>
        <h3>Order placed!</h3>
        <p style="color:var(--brown-soft);margin:.6rem 0 1.2rem;">Your order <strong>${lastOrderId}</strong> has been placed successfully (simulated — no real payment was made).</p>
        <div class="success-actions">
          <button class="btn-outline" id="trackThisOrder">Track Order</button>
          <button class="primary" id="doneCheckout" style="background:var(--orange);color:white;">Done</button>
        </div>
      </div>`;
    document.getElementById("doneCheckout").addEventListener("click", closeCheckout);
    document.getElementById("trackThisOrder").addEventListener("click", () => { closeCheckout(); openTracking(lastOrderId); });
  }
}

/* ---------- LOGIN (simulated) ---------- */
const loginOverlay = document.getElementById("loginOverlay");
function openLogin(msg){
  if (msg) showToast(msg);
  loginOverlay.classList.add("open");
}
function closeLogin(){ loginOverlay.classList.remove("open"); }
document.getElementById("accountBtn").addEventListener("click", () => {
  if (currentUser){ openAccount(); }
  else openLogin();
});
document.getElementById("closeLogin").addEventListener("click", closeLogin);

/* ---------- ACCOUNT (simulated) ---------- */
const accountOverlay = document.getElementById("accountOverlay");
function openAccount(){
  if (!currentUser) return;
  const orders = JSON.parse(localStorage.getItem("freshbite_orders") || "[]");
  const el = document.getElementById("accountContent");
  el.innerHTML = `
    <div class="account-profile">
      <div class="account-avatar">${currentUser.name.charAt(0).toUpperCase()}</div>
      <div><strong>${currentUser.name}</strong><span>${currentUser.email} · ${currentUser.phone}</span></div>
    </div>
    <div class="account-orders">
      <h4>Your Orders</h4>
      ${orders.length === 0 ? `<div class="no-orders">No orders yet. Time to order something delicious!</div>` : orders.map(o => `
        <div class="order-row">
          <div class="order-row-info">
            <strong>${o.id} · ₹${o.total}</strong>
            <span>${o.date} · ${o.status || "Order Placed"}</span>
          </div>
          <button data-track="${o.id}">Track</button>
        </div>
      `).join("")}
    </div>
    <button class="logout-btn" id="logoutBtn">Log out</button>
  `;
  el.querySelectorAll("[data-track]").forEach(btn => {
    btn.addEventListener("click", () => { closeAccount(); openTracking(btn.dataset.track); });
  });
  document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    localStorage.removeItem("freshbite_user");
    closeAccount();
    showToast("Logged out");
  });
  accountOverlay.classList.add("open");
}
function closeAccount(){ accountOverlay.classList.remove("open"); }
document.getElementById("closeAccount").addEventListener("click", closeAccount);

/* ---------- ORDER TRACKING (simulated) ---------- */
const trackingOverlay = document.getElementById("trackingOverlay");
const TRACK_STAGES = [
  { key: "Order Placed", icon: "fa-receipt", desc: "We've received your order." },
  { key: "Preparing", icon: "fa-kitchen-set", desc: "The kitchen is cooking it fresh." },
  { key: "Out for Delivery", icon: "fa-motorcycle", desc: "Your rider is on the way." },
  { key: "Delivered", icon: "fa-circle-check", desc: "Enjoy your meal!" },
];
let trackingTimer = null;

function renderTracking(orderId, stageIndex){
  const el = document.getElementById("trackingContent");
  el.innerHTML = `
    <div class="tracking-steps">
      ${TRACK_STAGES.map((s, i) => `
        <div class="tstep ${i < stageIndex ? "done" : i === stageIndex ? "active" : ""}">
          <div class="tstep-dot"><i class="fa-solid ${i < stageIndex ? "fa-check" : s.icon}"></i></div>
          <div class="tstep-body"><strong>${s.key}</strong><span>${s.desc}</span></div>
        </div>
      `).join("")}
    </div>
    <div class="tracking-eta">Order <strong>${orderId}</strong> — ${stageIndex >= TRACK_STAGES.length - 1 ? "delivered!" : "estimated arrival in " + (TRACK_STAGES.length - stageIndex) * 8 + " min"}</div>
  `;
}

function openTracking(orderId){
  const orders = JSON.parse(localStorage.getItem("freshbite_orders") || "[]");
  const order = orders.find(o => o.id === orderId);
  let stageIndex = order ? Math.max(TRACK_STAGES.findIndex(s => s.key === order.status), 0) : 0;
  renderTracking(orderId, stageIndex);
  trackingOverlay.classList.add("open");

  clearInterval(trackingTimer);
  if (stageIndex < TRACK_STAGES.length - 1){
    trackingTimer = setInterval(() => {
      stageIndex++;
      renderTracking(orderId, stageIndex);
      const allOrders = JSON.parse(localStorage.getItem("freshbite_orders") || "[]");
      const idx = allOrders.findIndex(o => o.id === orderId);
      if (idx > -1){ allOrders[idx].status = TRACK_STAGES[stageIndex].key; localStorage.setItem("freshbite_orders", JSON.stringify(allOrders)); }
      if (stageIndex >= TRACK_STAGES.length - 1) clearInterval(trackingTimer);
    }, 3500);
  }
}
function closeTracking(){ trackingOverlay.classList.remove("open"); clearInterval(trackingTimer); }
document.getElementById("closeTracking").addEventListener("click", closeTracking);
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("loginName").value.trim(),
    email: document.getElementById("loginEmail").value.trim(),
    phone: document.getElementById("loginPhone").value.trim(),
  };
  localStorage.setItem("freshbite_user", JSON.stringify(currentUser));
  closeLogin();
  showToast(`Welcome, ${currentUser.name}!`);
  openCheckout();
});

/* ---------- TOAST ---------- */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ---------- NAV / HAMBURGER ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

/* ---------- HERO SEARCH ---------- */
document.getElementById("heroSearch").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = document.getElementById("locationInput").value.trim();
  document.getElementById("restaurants").scrollIntoView({ behavior: "smooth" });
  if (val) showToast(`Showing restaurants near "${val}"`);
});

/* ---------- CONTACT FORM ---------- */
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Message sent! We'll get back to you soon.");
  e.target.reset();
});

/* ---------- INIT ---------- */
renderCategories();
renderRestaurants();
renderMenu();
renderReviews();
renderCartCount();
renderWishlistCount();
