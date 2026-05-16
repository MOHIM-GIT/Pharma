/**
 * PharmaPlus – Frontend Application v2
 * Animated banner · Real product images · Essential commodities
 */

const API = 'http://localhost:5000/api';

const state = {
  user: null, token: null, cartCount: 0,
  currentPage: 1, filters: {},
  bannerIndex: 0, bannerInterval: null,
  selectedMedicineForOffline: null,
  essentialFilter: 'all'
};

/* ─── Essential Commodities Data ─────────────────────────────── */
const ESSENTIALS = [
  {
    id: 'e1', name: "Horlicks Health Drink", brand: "Horlicks", category: "Food & Drinks",
    price: 325, mrp: 375, unit: "500g jar",
    rating: "4.7", reviews: 1842,
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Clinically proven nutrition drink with 23 vital nutrients for growth & immunity",
    specs: { "Flavor": "Vanilla", "Weight": "500g", "Age Group": "5+ years", "Form": "Powder" }
  },
  {
    id: 'e2', name: "Pampers Baby Diapers (New Born)", brand: "Pampers", category: "Baby Care",
    price: 649, mrp: 799, unit: "72 count pack",
    rating: "4.8", reviews: 3241,
    badge: "Top Pick",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Soft, breathable diapers with 12-hour leak protection. Gentle on newborn skin.",
    specs: { "Size": "New Born (NB)", "Count": "72 diapers", "Material": "Soft Fleece", "Wetness Indicator": "Yes" }
  },
  {
    id: 'e3', name: "Dr. Morepen Glucometer Kit", brand: "Dr. Morepen", category: "Medical Devices",
    price: 1299, mrp: 1699, unit: "1 unit",
    rating: "4.6", reviews: 987,
    badge: "Doctor Approved",
    image: "https://images.unsplash.com/photo-1587556930799-8dca0bbf2311?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Accurate blood glucose monitoring system with 25 test strips. 5-second results.",
    specs: { "Memory": "300 readings", "Sample": "0.5 μL blood", "Result Time": "5 seconds", "Strips Included": "25" }
  },
  {
    id: 'e4', name: "First Aid Medicine Box", brand: "HealthGuard", category: "Medical Devices",
    price: 549, mrp: 699, unit: "Complete kit",
    rating: "4.5", reviews: 654,
    badge: "Must Have",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Complete 40-piece home first aid kit. Bandages, antiseptic, gloves, thermometer & more.",
    specs: { "Items": "40 pieces", "Case": "Hard plastic", "Thermometer": "Included", "Manual": "English/Hindi" }
  },
  {
    id: 'e5', name: "Omron BP Monitor (HEM-7120)", brand: "Omron", category: "Medical Devices",
    price: 1899, mrp: 2499, unit: "1 unit",
    rating: "4.8", reviews: 2156,
    badge: "CE Certified",
    image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Fully automatic upper arm blood pressure monitor. Clinically validated with memory for 60 readings.",
    specs: { "Memory": "60 readings", "Display": "Large LCD", "Power": "4 AA batteries", "Validation": "Clinical" }
  },
  {
    id: 'e6', name: "Himalaya Baby Massage Oil", brand: "Himalaya", category: "Baby Care",
    price: 185, mrp: 225, unit: "500ml bottle",
    rating: "4.7", reviews: 1567,
    badge: "Natural",
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Gentle massage oil with almond and olive extracts. Strengthens bones and nourishes skin.",
    specs: { "Volume": "500ml", "Key Ingredient": "Almond + Olive", "Suitable For": "0-3 years", "Paraben Free": "Yes" }
  },
  {
    id: 'e7', name: "Protinex Protein Powder", brand: "Protinex", category: "Nutrition",
    price: 495, mrp: 590, unit: "400g jar",
    rating: "4.6", reviews: 2341,
    badge: "High Protein",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Advanced protein supplement with 10 essential vitamins. Boosts immunity and muscle strength.",
    specs: { "Protein per serving": "10g", "Flavor": "Chocolate/Vanilla", "Servings": "20", "Sugar Free": "No" }
  },
  {
    id: 'e8', name: "Johnson's Baby Shampoo", brand: "Johnson's", category: "Baby Care",
    price: 149, mrp: 180, unit: "200ml bottle",
    rating: "4.9", reviews: 4521,
    badge: "No Tears",
    image: "https://images.unsplash.com/photo-1570554520913-ce2b65703f79?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Tear-free formula, gentle as pure water. Clinically tested. Safe for daily use from day 1.",
    specs: { "Volume": "200ml", "Formula": "No Tears", "Dermatologist Tested": "Yes", "Suitable From": "Day 1" }
  },
  {
    id: 'e9', name: "Centrum Multivitamin (Adults)", brand: "Centrum", category: "Nutrition",
    price: 599, mrp: 750, unit: "60 tablets",
    rating: "4.6", reviews: 1893,
    badge: "Complete Nutrition",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Complete A to Zinc multivitamin with 24 nutrients. Supports immunity, energy and bone health.",
    specs: { "Tablets": "60", "Vitamins": "24 nutrients A-Z", "Adults Age": "18+ years", "Dosage": "1 daily" }
  },
  {
    id: 'e10', name: "Santoor Sandalwood Soap (6-pack)", brand: "Santoor", category: "Personal Care",
    price: 185, mrp: 216, unit: "6 × 100g bars",
    rating: "4.5", reviews: 1102,
    badge: "Value Pack",
    image: "https://images.unsplash.com/photo-1607006343641-510dfe07a57b?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Classic sandalwood & turmeric soap for naturally glowing skin. Anti-bacterial protection.",
    specs: { "Count": "6 bars", "Weight each": "100g", "Key Ingredient": "Sandalwood + Turmeric", "Skin Type": "All" }
  },
  {
    id: 'e11', name: "Similac Stage 1 Baby Formula", brand: "Similac", category: "Baby Care",
    price: 899, mrp: 1099, unit: "400g tin",
    rating: "4.7", reviews: 876,
    badge: "Pediatrician Recommended",
    image: "https://images.unsplash.com/photo-1609197543768-57fcb7f7c1b2?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Nutritionally complete infant formula with IQ+ nutrients for healthy brain development. 0-6 months.",
    specs: { "Age": "0-6 months", "Weight": "400g", "DHA": "Included", "Stage": "1" }
  },
  {
    id: 'e12', name: "Dove Moisturizing Body Lotion", brand: "Dove", category: "Personal Care",
    price: 249, mrp: 310, unit: "400ml pump",
    rating: "4.6", reviews: 2345,
    badge: "24hr Moisture",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Dermatologist recommended body lotion with 1/4 moisturizing cream. For dry to very dry skin.",
    specs: { "Volume": "400ml", "Skin Type": "Dry/Very Dry", "Paraben Free": "Yes", "Fragrance": "Soft" }
  },
  {
    id: 'e13', name: "Ensure Complete Nutrition Drink", brand: "Abbott", category: "Food & Drinks",
    price: 785, mrp: 920, unit: "400g jar",
    rating: "4.7", reviews: 1432,
    badge: "Clinically Proven",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Advanced adult nutrition with 32 essential nutrients, protein and calcium for strength and immunity.",
    specs: { "Protein": "9g per serving", "Vitamins & Minerals": "32", "Flavor": "Vanilla", "For": "Adults 18+" }
  },
  {
    id: 'e14', name: "Fingertip Pulse Oximeter", brand: "BPL Medical", category: "Medical Devices",
    price: 699, mrp: 999, unit: "1 unit",
    rating: "4.7", reviews: 3210,
    badge: "FDA Approved",
    image: "https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Instant SpO2 and pulse rate measurement. OLED display, accurate within ±2%. Ideal for home use.",
    specs: { "SpO2 Accuracy": "±2%", "Display": "OLED", "Battery": "2 AAA", "PI Range": "0.2%–20%" }
  },
  {
    id: 'e15', name: "Chicco Feeding Bottle 250ml", brand: "Chicco", category: "Baby Care",
    price: 395, mrp: 499, unit: "1 bottle",
    rating: "4.8", reviews: 1789,
    badge: "Anti-Colic",
    image: "https://images.unsplash.com/photo-1548407260-da850faa41e3?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "BPA-free feeding bottle with physio teat. Reduces colic and discomfort. Easy to clean.",
    specs: { "Volume": "250ml", "Material": "BPA-free", "Teat": "Physio (slow flow)", "Age": "0+ months" }
  },
  {
    id: 'e16', name: "Neurobion Forte B-Complex", brand: "Merck", category: "Nutrition",
    price: 89, mrp: 110, unit: "30 tablets",
    rating: "4.8", reviews: 5432,
    badge: "Doctor Favorite",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&q=85&auto=format&fit=crop",
    desc: "Vitamin B1, B6, B12 combination for nerve health, energy production and immunity boost.",
    specs: { "Tablets": "30", "B12": "15 mcg", "B6": "3mg", "B1": "10mg" }
  }
];

const CATEGORIES = [
  { name: 'Tablet',         icon: 'fas fa-tablets',      color: '#e3f2fd', iconColor: '#1565c0' },
  { name: 'Syrup',          icon: 'fas fa-flask',         color: '#f3e5f5', iconColor: '#6a1b9a' },
  { name: 'Injection',      icon: 'fas fa-syringe',       color: '#ffebee', iconColor: '#c62828' },
  { name: 'Capsule',        icon: 'fas fa-capsules',      color: '#e8f5e9', iconColor: '#1b5e20' },
  { name: 'Cream/Ointment', icon: 'fas fa-pump-soap',    color: '#fff3e0', iconColor: '#e65100' },
  { name: 'Drops',          icon: 'fas fa-eye-dropper',   color: '#e0f2f1', iconColor: '#004d40' },
  { name: 'Inhaler',        icon: 'fas fa-lungs',         color: '#fce4ec', iconColor: '#880e4f' },
  { name: 'Powder',         icon: 'fas fa-mortar-pestle', color: '#f9fbe7', iconColor: '#558b2f' },
];

/* ─── Init ───────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadSession();
  updateNavUser();
  loadCartCount();
  renderCategories();
  renderEssentialsHome('all');
  loadFeaturedMedicines();
  startBannerAuto();
  navigate('home');
});

/* ─── Session ─────────────────────────────────────────────────── */
function loadSession() {
  const t = localStorage.getItem('pp_token'), u = localStorage.getItem('pp_user');
  if (t && u) { state.token = t; state.user = JSON.parse(u); }
}
function saveSession(token, user) {
  state.token = token; state.user = user;
  localStorage.setItem('pp_token', token);
  localStorage.setItem('pp_user', JSON.stringify(user));
}
function clearSession() {
  state.token = null; state.user = null;
  localStorage.removeItem('pp_token'); localStorage.removeItem('pp_user');
}

/* ─── API ─────────────────────────────────────────────────────── */
async function apiCall(endpoint, options = {}) {
  const headers = { ...options.headers };
  if (!(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  if (state.token) headers['Authorization'] = `Bearer ${state.token}`;
  const res = await fetch(`${API}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

/* ─── Router ─────────────────────────────────────────────────── */
function navigate(view, params = {}) {
  const authViews = ['cart', 'checkout', 'orders'];
  if (authViews.includes(view) && !state.user) {
    showToast('Please login to continue', 'info'); navigate('login'); return;
  }
  if (view === 'admin' && state.user?.role !== 'admin') {
    showToast('Admin access required', 'error'); return;
  }
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById(`view-${view}`);
  if (!el) return;
  el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  switch (view) {
    case 'medicines':       loadMedicines(); break;
    case 'essentials':      renderEssentialsPage(state.essentialFilter); break;
    case 'cart':            loadCart(); break;
    case 'checkout':        loadCheckout(); break;
    case 'orders':          loadOrders(); break;
    case 'admin':           loadAdminDashboard(); break;
    case 'product':         if (params.id) loadProductDetail(params.id); break;
    case 'essential-product': if (params.id) loadEssentialDetail(params.id); break;
  }
}

/* ─── Toast & Loader ─────────────────────────────────────────── */
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3400);
}
function showLoader() { document.getElementById('pageLoader').classList.add('active'); }
function hideLoader() { document.getElementById('pageLoader').classList.remove('active'); }

/* ─── Navbar ─────────────────────────────────────────────────── */
function updateNavUser() {
  const el = document.getElementById('navUser');
  if (state.user) {
    el.innerHTML = state.user.role === 'admin'
      ? `<div class="user-avatar" onclick="navigate('admin')"><i class="fas fa-user-shield"></i>${state.user.name}</div><button class="btn-outline btn-sm" onclick="logout()">Logout</button>`
      : `<div class="user-avatar" onclick="navigate('orders')"><i class="fas fa-user-circle"></i>${state.user.name}</div><button class="btn-outline btn-sm" onclick="logout()">Logout</button>`;
  } else {
    el.innerHTML = `<button class="btn-primary" onclick="navigate('login')">Login</button>`;
  }
}
function toggleMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }

/* ─── Cart Badge ─────────────────────────────────────────────── */
async function loadCartCount() {
  if (!state.token) { updateCartBadge(0); return; }
  try { const d = await apiCall('/cart'); updateCartBadge(d.items?.length || 0); } catch {}
}
function updateCartBadge(count) {
  state.cartCount = count;
  const b = document.getElementById('cartBadge');
  b.textContent = count; b.style.display = count > 0 ? 'flex' : 'none';
}

/* ════════════════════════════════════════════════════════════════
   ANIMATED HERO BANNER
   ════════════════════════════════════════════════════════════════ */
function startBannerAuto() {
  state.bannerInterval = setInterval(() => changeBannerSlide(1), 5000);
}
function changeBannerSlide(dir) {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.dot');
  slides[state.bannerIndex].classList.remove('active');
  dots[state.bannerIndex].classList.remove('active');
  state.bannerIndex = (state.bannerIndex + dir + slides.length) % slides.length;
  slides[state.bannerIndex].classList.add('active');
  dots[state.bannerIndex].classList.add('active');
  resetBannerAuto();
}
function goToSlide(i) {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.dot');
  slides[state.bannerIndex].classList.remove('active');
  dots[state.bannerIndex].classList.remove('active');
  state.bannerIndex = i;
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  resetBannerAuto();
}
function resetBannerAuto() {
  clearInterval(state.bannerInterval);
  state.bannerInterval = setInterval(() => changeBannerSlide(1), 5000);
}

/* ════════════════════════════════════════════════════════════════
   ESSENTIALS
   ════════════════════════════════════════════════════════════════ */
function filterEssentials(cat) {
  state.essentialFilter = cat;
  navigate('essentials');
}

function showEssentialTab(cat, btn) {
  document.querySelectorAll('#essentialsTabs .ess-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderEssentialsHome(cat);
}
function showEssentialPageTab(cat, btn) {
  document.querySelectorAll('#essentialsPageTabs .ess-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.essentialFilter = cat;
  renderEssentialsPage(cat);
}

function getFilteredEssentials(cat) {
  if (!cat || cat === 'all') return ESSENTIALS;
  return ESSENTIALS.filter(e => e.category === cat);
}

function renderEssentialsHome(cat) {
  const items = getFilteredEssentials(cat).slice(0, 8);
  const grid = document.getElementById('essentialsHomeGrid');
  if (!grid) return;
  grid.innerHTML = items.length ? items.map(e => renderEssentialCard(e)).join('') : `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-light)"><i class="fas fa-box-open" style="font-size:2.5rem;display:block;margin-bottom:12px"></i>No products in this category yet</div>`;
}

function renderEssentialsPage(cat) {
  const items = getFilteredEssentials(cat);
  const grid = document.getElementById('essentialsPageGrid');
  if (!grid) return;
  grid.innerHTML = items.length ? items.map(e => renderEssentialCard(e, true)).join('') : `<div style="text-align:center;padding:60px;color:var(--text-light)"><i class="fas fa-box-open" style="font-size:3rem;display:block;margin-bottom:14px"></i><h3 style="color:var(--text)">No products found</h3></div>`;

  // Re-activate correct tab if called from filterEssentials
  if (cat !== 'all') {
    document.querySelectorAll('#essentialsPageTabs .ess-tab').forEach(b => {
      if (b.textContent.trim().includes(cat) || b.getAttribute('onclick')?.includes(cat)) {
        b.classList.add('active');
      }
    });
  }
}

function renderEssentialCard(e, large = false) {
  const savings = e.mrp > e.price ? Math.round((1 - e.price / e.mrp) * 100) : 0;
  return `
    <div class="essential-card" onclick="viewEssentialProduct('${e.id}')">
      <div class="essential-card-img">
        <img src="${e.image}" alt="${e.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&q=80&auto=format&fit=crop'" />
        <span class="essential-category-tag">${e.category}</span>
        ${e.badge ? `<span class="essential-badge">${e.badge}</span>` : ''}
      </div>
      <div class="essential-card-body">
        <div class="brand">${e.brand} · ${e.unit}</div>
        <h4>${e.name}</h4>
        <div class="rating">★ ${e.rating} <span style="color:var(--text-light)">(${e.reviews.toLocaleString()})</span></div>
        <div class="desc">${e.desc.substring(0, 65)}...</div>
        <div class="essential-price-row">
          <div>
            <div class="price">₹${e.price}</div>
            <div class="price-old">₹${e.mrp} ${savings > 0 ? `<span style="color:var(--green);text-decoration:none">${savings}% off</span>` : ''}</div>
          </div>
          <button class="essential-add-btn" onclick="event.stopPropagation();addEssentialToCart('${e.id}')" title="Add to Cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function viewEssentialProduct(id) { navigate('essential-product', { id }); }

function loadEssentialDetail(id) {
  const e = ESSENTIALS.find(x => x.id === id);
  if (!e) { navigate('essentials'); return; }
  const savings = e.mrp > e.price ? (e.mrp - e.price) : 0;
  const savingsPct = e.mrp > e.price ? Math.round((1 - e.price / e.mrp) * 100) : 0;

  document.getElementById('essentialDetailContainer').innerHTML = `
    <div class="essential-detail">
      <div class="essential-detail-img">
        <img src="${e.image}" alt="${e.name}" onerror="this.src='https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=400&q=80&auto=format&fit=crop'" />
      </div>
      <div class="product-info">
        <div class="category">${e.category}</div>
        <h1 style="font-family:var(--font-display);font-size:1.9rem;margin-bottom:6px">${e.name}</h1>
        <div style="color:var(--text-light);margin-bottom:4px">by <strong>${e.brand}</strong></div>
        <div style="color:var(--orange);font-size:1rem;margin-bottom:18px">★ ${e.rating} <span style="color:var(--text-light);font-size:13px">(${e.reviews.toLocaleString()} reviews)</span></div>

        <div class="product-price-section">
          <div>
            <div class="big-price">₹${e.price}</div>
            <div class="mrp-striked">MRP ₹${e.mrp}</div>
          </div>
          ${savings > 0 ? `<div class="savings">You save ₹${savings} (${savingsPct}% off)</div>` : ''}
        </div>

        <div class="detail-specs">
          <h4>Product Details</h4>
          ${Object.entries(e.specs).map(([k, v]) => `<div class="spec-row"><span>${k}</span><strong>${v}</strong></div>`).join('')}
          <div class="spec-row"><span>Pack size</span><strong>${e.unit}</strong></div>
        </div>

        <p style="color:var(--text-light);line-height:1.7;margin-bottom:24px">${e.desc}</p>

        <div class="qty-selector">
          <label style="font-weight:600">Qty:</label>
          <button class="qty-btn" onclick="changeEssentialQty(-1)">−</button>
          <span class="qty-display" id="essentialQty">1</span>
          <button class="qty-btn" onclick="changeEssentialQty(1)">+</button>
        </div>

        <div class="product-actions">
          <button class="btn-primary" onclick="addEssentialToCart('${e.id}')">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-outline" onclick="navigate('essentials')">
            <i class="fas fa-arrow-left"></i> Back
          </button>
        </div>

        <div style="display:flex;gap:16px;margin-top:20px;font-size:13px;color:var(--text-light)">
          <span><i class="fas fa-truck" style="color:var(--primary)"></i> Free delivery</span>
          <span><i class="fas fa-undo" style="color:var(--primary)"></i> Easy 7-day returns</span>
          <span><i class="fas fa-shield-alt" style="color:var(--primary)"></i> 100% genuine</span>
        </div>
      </div>
    </div>
  `;
}

function changeEssentialQty(d) {
  const el = document.getElementById('essentialQty');
  if (!el) return;
  const v = parseInt(el.textContent) + d;
  if (v >= 1) el.textContent = v;
}

function addEssentialToCart(id) {
  if (!state.token) { showToast('Please login to add items to cart', 'info'); navigate('login'); return; }
  const e = ESSENTIALS.find(x => x.id === id);
  if (!e) return;
  // Essentials go into a local cart (or could hit the API with a virtual product ID)
  let localCart = JSON.parse(localStorage.getItem('pp_essential_cart') || '[]');
  const existing = localCart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else localCart.push({ id, name: e.name, price: e.price, image: e.image, brand: e.brand, qty: 1 });
  localStorage.setItem('pp_essential_cart', JSON.stringify(localCart));
  showToast(`${e.name} added to cart!`, 'success');
  updateCartBadge(state.cartCount + 1);
}

/* ─── Home: Categories + Featured ────────────────────────────── */
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" onclick="filterByCategory('${c.name}')" style="background:${c.color}">
      <i class="${c.icon}" style="color:${c.iconColor}"></i>
      <span>${c.name}</span>
    </div>
  `).join('');
}

async function loadFeaturedMedicines() {
  try {
    const data = await apiCall('/medicines?limit=8&available=true');
    const grid = document.getElementById('featuredGrid');
    if (grid) grid.innerHTML = data.medicines?.length ? renderMedicineCards(data.medicines) : '<p style="color:var(--text-light);grid-column:1/-1;text-align:center;padding:40px">No medicines in database yet. <a onclick="navigate(\'admin\')" style="color:var(--primary);cursor:pointer">Add medicines in Admin panel</a></p>';
    const el = document.getElementById('statMedicines');
    if (el && data.total) el.textContent = data.total + '+';
  } catch {}
}

function filterByCategory(cat) {
  document.getElementById('filterCategory').value = cat;
  navigate('medicines');
}

/* ════════════════════════════════════════════════════════════════
   MEDICINES
   ════════════════════════════════════════════════════════════════ */
async function loadMedicines() {
  showLoader();
  try {
    const cat = document.getElementById('filterCategory')?.value || '';
    const minPrice = document.getElementById('minPrice')?.value || '';
    const maxPrice = document.getElementById('maxPrice')?.value || '';
    const available = document.getElementById('availableOnly')?.checked || false;
    const sortBy = document.getElementById('sortBy')?.value || '';
    const page = state.currentPage;

    let url = `/medicines?page=${page}&limit=16`;
    if (cat) url += `&category=${encodeURIComponent(cat)}`;
    if (minPrice) url += `&minPrice=${minPrice}`;
    if (maxPrice) url += `&maxPrice=${maxPrice}`;
    if (available) url += `&available=true`;
    if (state.filters.search) url += `&search=${encodeURIComponent(state.filters.search)}`;

    const data = await apiCall(url);
    let meds = [...(data.medicines || [])];
    if (sortBy === 'price-asc') meds.sort((a,b) => a.price - b.price);
    if (sortBy === 'price-desc') meds.sort((a,b) => b.price - a.price);
    if (sortBy === 'name-asc') meds.sort((a,b) => a.name.localeCompare(b.name));

    const grid = document.getElementById('medicinesGrid');
    const count = document.getElementById('medicinesCount');
    if (grid) grid.innerHTML = meds.length ? renderMedicineCards(meds) : noResultsHTML('medicines');
    if (count) count.textContent = `Showing ${meds.length} of ${data.total} medicines`;
    renderPagination(data.totalPages, page);
  } catch { showToast('Failed to load medicines', 'error'); }
  finally { hideLoader(); }
}

function applyFilters() { state.currentPage = 1; loadMedicines(); }
function clearFilters() {
  ['filterCategory','minPrice','maxPrice','sortBy'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
  const cb = document.getElementById('availableOnly'); if(cb) cb.checked = false;
  state.filters.search = ''; applyFilters();
}

function renderPagination(totalPages, current) {
  const el = document.getElementById('pagination');
  if (!el || totalPages <= 1) { if(el) el.innerHTML = ''; return; }
  el.innerHTML = Array.from({length: totalPages}, (_,i) => `<button class="${i+1===current?'active':''}" onclick="goToPage(${i+1})">${i+1}</button>`).join('');
}
function goToPage(p) { state.currentPage = p; loadMedicines(); window.scrollTo({top:0}); }

/* ─── Medicine Card Renderer (NO EMOJI) ──────────────────────── */
function medicinePillSVG(color = '#e0f2f1') {
  return `<div class="no-img-pill">
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="22" width="48" height="20" rx="10" fill="${color}" stroke="#b2dfdb" stroke-width="1.5"/>
      <path d="M32 22v20" stroke="#b2dfdb" stroke-width="1.5"/>
      <rect x="8" y="22" width="24" height="20" rx="10" fill="#a5d6a7" opacity="0.6"/>
    </svg>
  </div>`;
}

function renderMedicineCards(medicines) {
  return medicines.map(med => {
    const imgHtml = med.image
      ? `<img src="${med.image}" alt="${med.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div style="display:none;width:100%;height:100%;align-items:center;justify-content:center">${medicinePillSVG()}</div>`
      : medicinePillSVG();
    const badge = !med.isAvailable ? '<span class="med-badge badge-out">Out of Stock</span>'
      : med.requiresPrescription ? '<span class="med-badge badge-rx">Rx Only</span>'
      : med.stock <= med.lowStockThreshold ? '<span class="med-badge badge-low">Low Stock</span>' : '';

    return `
      <div class="medicine-card" onclick="viewProduct('${med._id}')">
        <div class="medicine-card-img">${imgHtml}${badge}</div>
        <div class="medicine-card-body">
          <div class="category-tag">${med.category}</div>
          <h3>${med.name}</h3>
          <div class="manufacturer">${med.manufacturer || ''}</div>
          <div class="stock-info ${med.stock > 0 ? 'text-green' : 'text-red'}">
            ${med.stock > 0
              ? `<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><circle cx="6" cy="6" r="4"/></svg> ${med.stock} ${med.unit || 'units'} available`
              : `<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg> Out of Stock`}
          </div>
          <div class="price-row">
            <div>
              <div class="price">₹${med.price.toFixed(2)}</div>
              ${med.mrp && med.mrp > med.price ? `<div class="mrp">₹${med.mrp.toFixed(2)}</div>` : ''}
            </div>
            <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart('${med._id}')"
              ${!med.isAvailable || med.stock === 0 ? 'disabled' : ''} title="Add to Cart">
              <i class="fas fa-cart-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function noResultsHTML(type) {
  return `<div class="empty-state" style="grid-column:1/-1">
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none" style="margin:0 auto 16px;opacity:0.3">
      <circle cx="30" cy="30" r="28" stroke="#00897b" stroke-width="2"/>
      <path d="M20 30h20M30 20v20" stroke="#00897b" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <h3>No ${type} found</h3>
    <p>Try adjusting your filters or search term</p>
  </div>`;
}

/* ─── Product Detail ─────────────────────────────────────────── */
async function viewProduct(id) { navigate('product', { id }); }

async function loadProductDetail(id) {
  showLoader();
  try {
    const { medicine: med } = await apiCall(`/medicines/${id}`);
    const savings = med.mrp && med.mrp > med.price ? (med.mrp - med.price).toFixed(2) : 0;
    const savingsPct = med.mrp && med.mrp > med.price ? Math.round((1 - med.price / med.mrp) * 100) : 0;

    document.getElementById('productDetailContainer').innerHTML = `
      <div class="product-detail">
        <div class="product-img-section">
          ${med.image
            ? `<img src="${med.image}" alt="${med.name}" onerror="this.outerHTML='<div class=product-img-placeholder>${medicinePillSVG().replace(/\n/g,' ')}</div>'" />`
            : `<div class="product-img-placeholder">${medicinePillSVG('#c8e6c9')}</div>`}
        </div>
        <div class="product-info">
          <div class="category">${med.category}${med.requiresPrescription ? ' · <span style="color:#f44336">Prescription Required</span>' : ''}</div>
          <h1>${med.name}</h1>
          <div class="generic">${med.genericName ? `Generic: ${med.genericName}` : ''} ${med.manufacturer ? `· by ${med.manufacturer}` : ''}</div>
          <div class="product-price-section">
            <div>
              <div class="big-price">₹${med.price.toFixed(2)}</div>
              ${med.mrp && med.mrp > med.price ? `<div class="mrp-striked">MRP ₹${med.mrp.toFixed(2)}</div>` : ''}
            </div>
            ${savings > 0 ? `<div class="savings">Save ₹${savings} (${savingsPct}% off)</div>` : ''}
          </div>
          <div class="product-meta">
            <div class="meta-item"><label>Availability</label><span class="${med.isAvailable && med.stock > 0 ? 'text-green' : 'text-red'}">${med.isAvailable && med.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></div>
            <div class="meta-item"><label>Stock</label><span>${med.stock} ${med.unit || 'units'}</span></div>
            <div class="meta-item"><label>Category</label><span>${med.category}</span></div>
            <div class="meta-item"><label>Unit</label><span>${med.unit || 'Strip'}</span></div>
            ${med.expiryDate ? `<div class="meta-item"><label>Expiry</label><span>${new Date(med.expiryDate).toLocaleDateString('en-IN',{month:'short',year:'numeric'})}</span></div>` : ''}
          </div>
          ${med.description ? `<p style="color:var(--text-light);line-height:1.7;margin-bottom:22px">${med.description}</p>` : ''}
          <div class="qty-selector">
            <label style="font-weight:600">Qty:</label>
            <button class="qty-btn" onclick="changeProductQty(-1)">−</button>
            <span class="qty-display" id="productQty">1</span>
            <button class="qty-btn" onclick="changeProductQty(1)">+</button>
            <span style="color:var(--text-light);font-size:13px">(Max: ${med.stock})</span>
          </div>
          <div class="product-actions">
            <button class="btn-primary" onclick="addToCartWithQty('${med._id}', ${med.stock})" ${!med.isAvailable || med.stock === 0 ? 'disabled style="opacity:0.5"' : ''}>
              <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
            <button class="btn-outline" onclick="navigate('medicines')"><i class="fas fa-arrow-left"></i> Back</button>
          </div>
        </div>
      </div>
    `;
  } catch {
    document.getElementById('productDetailContainer').innerHTML = `<div class="empty-state" style="padding:80px 0"><h3>Product not found</h3><button class="btn-primary" onclick="navigate('medicines')">Browse Medicines</button></div>`;
  } finally { hideLoader(); }
}

function changeProductQty(d) {
  const el = document.getElementById('productQty');
  const v = parseInt(el.textContent) + d; if (v >= 1) el.textContent = v;
}
async function addToCartWithQty(id, max) {
  const qty = parseInt(document.getElementById('productQty').textContent);
  if (qty > max) { showToast(`Only ${max} units available`, 'warning'); return; }
  await addToCart(id, qty);
}

/* ─── Cart (Medicines) ───────────────────────────────────────── */
async function addToCart(medicineId, quantity = 1) {
  if (!state.token) { showToast('Please login', 'info'); navigate('login'); return; }
  try {
    await apiCall('/cart/add', { method: 'POST', body: JSON.stringify({ medicineId, quantity }) });
    showToast('Added to cart!', 'success'); loadCartCount();
  } catch (e) { showToast(e.message, 'error'); }
}

async function loadCart() {
  showLoader();
  const list = document.getElementById('cartItemsList');
  try {
    const data = await apiCall('/cart');
    // Merge with essential cart
    const essCart = JSON.parse(localStorage.getItem('pp_essential_cart') || '[]');
    updateCartBadge((data.items?.length || 0) + essCart.length);

    if ((!data.items || !data.items.length) && !essCart.length) {
      list.innerHTML = `<div class="empty-state"><i class="fas fa-shopping-cart"></i><h3>Your cart is empty</h3><p>Browse medicines and daily essentials</p><button class="btn-primary" style="margin-top:14px" onclick="navigate('medicines')">Shop Now</button></div>`;
      setCartTotals(0); return;
    }

    let total = 0;
    let html = '';

    // Medicine items
    (data.items || []).forEach(item => {
      const med = item.medicine;
      const subtotal = item.subtotal || 0;
      total += subtotal;
      const imgHtml = med?.image
        ? `<img src="${med.image}" alt="${med?.name}" class="cart-item-img" />`
        : `<div class="cart-item-img placeholder">${medicinePillSVG()}</div>`;
      html += `<div class="cart-item">${imgHtml}
        <div class="cart-item-info"><h4>${med?.name || 'Unknown'}</h4><p>${med?.category || ''} · ₹${med?.price?.toFixed(2)} each</p></div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button onclick="updateCartQty('${med?._id}', ${item.quantity - 1})">−</button>
            <span>${item.quantity}</span>
            <button onclick="updateCartQty('${med?._id}', ${item.quantity + 1})">+</button>
          </div>
          <div class="cart-item-price">₹${subtotal.toFixed(2)}</div>
          <button class="remove-btn" onclick="removeFromCart('${med?._id}')"><i class="fas fa-trash"></i></button>
        </div></div>`;
    });

    // Essential items
    essCart.forEach(item => {
      const subtotal = item.price * item.qty;
      total += subtotal;
      html += `<div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.style.display='none'" />
        <div class="cart-item-info"><h4>${item.name}</h4><p>${item.brand || ''} · ₹${item.price} each</p></div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button onclick="updateEssentialQty('${item.id}', ${item.qty - 1})">−</button>
            <span>${item.qty}</span>
            <button onclick="updateEssentialQty('${item.id}', ${item.qty + 1})">+</button>
          </div>
          <div class="cart-item-price">₹${subtotal.toFixed(2)}</div>
          <button class="remove-btn" onclick="removeEssential('${item.id}')"><i class="fas fa-trash"></i></button>
        </div></div>`;
    });

    list.innerHTML = html;
    setCartTotals(total);
  } catch (e) {
    list.innerHTML = `<div class="empty-state"><h3>Failed to load cart</h3></div>`;
  } finally { hideLoader(); }
}

function setCartTotals(total) {
  const t = total.toFixed(2);
  ['cartSubtotal','cartTotal','checkoutSubtotal','checkoutTotal'].forEach(id => {
    const el = document.getElementById(id); if(el) el.textContent = `₹${t}`;
  });
}

function updateEssentialQty(id, qty) {
  if (qty < 1) { removeEssential(id); return; }
  let c = JSON.parse(localStorage.getItem('pp_essential_cart') || '[]');
  const i = c.find(x => x.id === id); if(i) i.qty = qty;
  localStorage.setItem('pp_essential_cart', JSON.stringify(c));
  loadCart();
}
function removeEssential(id) {
  let c = JSON.parse(localStorage.getItem('pp_essential_cart') || '[]');
  c = c.filter(x => x.id !== id);
  localStorage.setItem('pp_essential_cart', JSON.stringify(c));
  showToast('Item removed', 'info'); loadCart(); loadCartCount();
}

async function updateCartQty(medId, qty) {
  if (qty < 1) { removeFromCart(medId); return; }
  try { await apiCall('/cart/update', { method: 'PUT', body: JSON.stringify({ medicineId: medId, quantity: qty }) }); loadCart(); }
  catch (e) { showToast(e.message, 'error'); }
}
async function removeFromCart(medId) {
  try { await apiCall(`/cart/${medId}`, { method: 'DELETE' }); showToast('Item removed', 'info'); loadCart(); loadCartCount(); }
  catch (e) { showToast(e.message, 'error'); }
}

/* ─── Checkout ───────────────────────────────────────────────── */
async function loadCheckout() {
  showLoader();
  try {
    const data = await apiCall('/cart');
    const essCart = JSON.parse(localStorage.getItem('pp_essential_cart') || '[]');
    const allItems = [...(data.items || []), ...essCart.map(e => ({ medicine: { name: e.name }, quantity: e.qty, subtotal: e.price * e.qty }))];

    if (!allItems.length) { showToast('Your cart is empty', 'warning'); navigate('cart'); return; }
    if (state.user) { document.getElementById('delName').value = state.user.name || ''; document.getElementById('delPhone').value = state.user.phone || ''; }

    let total = 0;
    document.getElementById('checkoutItemsList').innerHTML = allItems.map(item => {
      const sub = item.subtotal || 0; total += sub;
      return `<div class="checkout-item"><span>${item.medicine?.name || item.name} × ${item.quantity || item.qty}</span><span>₹${sub.toFixed(2)}</span></div>`;
    }).join('');
    setCartTotals(total);
  } catch (e) { showToast('Failed to load checkout', 'error'); }
  finally { hideLoader(); }
}

async function placeOrder() {
  const name = document.getElementById('delName').value.trim();
  const phone = document.getElementById('delPhone').value.trim();
  const street = document.getElementById('delStreet').value.trim();
  const city = document.getElementById('delCity').value.trim();
  const state_ = document.getElementById('delState').value.trim();
  const pincode = document.getElementById('delPincode').value.trim();
  const notes = document.getElementById('orderNotes').value.trim();
  const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'Cash on Delivery';

  if (!name || !phone || !street) { showToast('Fill Name, Phone and Street Address', 'warning'); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) { showToast('Enter valid 10-digit mobile number', 'warning'); return; }

  showLoader();
  try {
    const order = await apiCall('/orders/checkout', { method: 'POST', body: JSON.stringify({ deliveryAddress: { name, phone, street, city, state: state_, pincode }, paymentMethod, notes }) });
    localStorage.removeItem('pp_essential_cart');
    updateCartBadge(0);
    showToast(`Order placed! #${order.order.orderNumber}`, 'success');
    navigate('orders');
  } catch (e) { showToast(e.message, 'error'); }
  finally { hideLoader(); }
}

/* ─── Orders ─────────────────────────────────────────────────── */
async function loadOrders() {
  showLoader();
  const list = document.getElementById('ordersList');
  try {
    const { orders } = await apiCall('/orders/my');
    list.innerHTML = orders?.length ? orders.map(o => `
      <div class="order-card">
        <div class="order-header">
          <div><div class="order-number">Order #${o.orderNumber}</div><div class="order-date">${new Date(o.createdAt).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="status-badge status-${o.status}">${o.status}</span>
            <span class="status-badge status-${o.paymentStatus}">${o.paymentStatus}</span>
          </div>
        </div>
        <div class="order-items"><i class="fas fa-box"></i> ${o.items.length} item(s): ${o.items.map(i=>i.name).join(', ')}</div>
        <div class="order-footer">
          <div><span class="order-total">₹${o.finalAmount.toFixed(2)}</span><span style="color:var(--text-light);font-size:13px;margin-left:10px">${o.paymentMethod} · ${o.orderType}</span></div>
          ${['Placed','Processing'].includes(o.status) ? `<button class="btn-danger btn-sm" onclick="cancelOrder('${o._id}')"><i class="fas fa-times"></i> Cancel</button>` : ''}
        </div>
      </div>
    `).join('') : `<div class="empty-state"><i class="fas fa-shopping-bag"></i><h3>No orders yet</h3><p>Place your first order today!</p><button class="btn-primary" onclick="navigate('medicines')" style="margin-top:14px">Shop Now</button></div>`;
  } catch { list.innerHTML = '<div class="empty-state"><h3>Failed to load orders</h3></div>'; }
  finally { hideLoader(); }
}

async function cancelOrder(id) {
  if (!confirm('Cancel this order?')) return;
  try { await apiCall(`/orders/${id}/cancel`, { method: 'PUT' }); showToast('Order cancelled', 'info'); loadOrders(); }
  catch (e) { showToast(e.message, 'error'); }
}

/* ─── Auth ───────────────────────────────────────────────────── */
function switchAuthTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('registerTab').classList.toggle('active', tab === 'register');
}

async function login() {
  const phone = document.getElementById('loginPhone').value.trim();
  const password = document.getElementById('loginPassword').value;
  if (!phone || !password) { showToast('Enter phone and password', 'warning'); return; }
  showLoader();
  try {
    const data = await apiCall('/auth/login', { method: 'POST', body: JSON.stringify({ phone, password }) });
    saveSession(data.token, data.user); updateNavUser(); loadCartCount();
    showToast(`Welcome back, ${data.user.name}!`, 'success');
    if (data.user.role === 'admin') navigate('admin'); else navigate('home');
  } catch (e) { showToast(e.message, 'error'); }
  finally { hideLoader(); }
}

async function register() {
  const name = document.getElementById('regName').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  if (!name || !phone || !password) { showToast('Fill all required fields', 'warning'); return; }
  if (!/^[6-9]\d{9}$/.test(phone)) { showToast('Enter valid 10-digit mobile number', 'warning'); return; }
  if (password.length < 6) { showToast('Password min 6 characters', 'warning'); return; }
  showLoader();
  try {
    const data = await apiCall('/auth/register', { method: 'POST', body: JSON.stringify({ name, phone, email, password }) });
    saveSession(data.token, data.user); updateNavUser();
    showToast(`Welcome, ${data.user.name}!`, 'success'); navigate('home');
  } catch (e) { showToast(e.message, 'error'); }
  finally { hideLoader(); }
}

function logout() {
  clearSession(); updateNavUser(); updateCartBadge(0);
  localStorage.removeItem('pp_essential_cart');
  showToast('Logged out', 'info'); navigate('home');
}

function togglePassword(id, icon) {
  const input = document.getElementById(id);
  if (input.type === 'password') { input.type = 'text'; icon.classList.replace('fa-eye','fa-eye-slash'); }
  else { input.type = 'password'; icon.classList.replace('fa-eye-slash','fa-eye'); }
}

/* ─── Global Search ──────────────────────────────────────────── */
let searchTimeout;
async function handleGlobalSearch(val) {
  clearTimeout(searchTimeout);
  const dd = document.getElementById('searchDropdown');
  if (!val || val.length < 2) { dd?.classList.add('hidden'); return; }
  searchTimeout = setTimeout(async () => {
    try {
      const data = await apiCall(`/medicines?search=${encodeURIComponent(val)}&limit=5`);
      const essResults = ESSENTIALS.filter(e => e.name.toLowerCase().includes(val.toLowerCase()) || e.brand.toLowerCase().includes(val.toLowerCase())).slice(0, 3);
      if (!dd) return;
      const medHTML = (data.medicines || []).map(m => `
        <div class="search-item" onclick="viewProduct('${m._id}')">
          ${m.image ? `<img src="${m.image}" alt="${m.name}" />` : `<div class="search-item-img-placeholder">${medicinePillSVG('#e0f2f1')}</div>`}
          <div class="search-item-info"><strong>${m.name}</strong><span>₹${m.price.toFixed(2)} · ${m.category} · ${m.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></div>
        </div>`).join('');
      const essHTML = essResults.map(e => `
        <div class="search-item" onclick="viewEssentialProduct('${e.id}')">
          <img src="${e.image}" alt="${e.name}" style="width:40px;height:40px;object-fit:cover;border-radius:8px" />
          <div class="search-item-info"><strong>${e.name}</strong><span>₹${e.price} · ${e.category}</span></div>
        </div>`).join('');
      if (!medHTML && !essHTML) { dd.classList.add('hidden'); return; }
      dd.classList.remove('hidden');
      dd.innerHTML = medHTML + essHTML;
    } catch {}
  }, 350);
}
document.addEventListener('click', e => { if (!e.target.closest('.nav-search')) document.getElementById('searchDropdown')?.classList.add('hidden'); });

/* ════════════════════════════════════════════════════════════════
   ADMIN
   ════════════════════════════════════════════════════════════════ */
async function loadAdminDashboard() {
  if (state.user?.role !== 'admin') return;
  switchAdminTab('dashboard');
  loadDashboardStats(); loadRecentOrders();
}

async function loadDashboardStats() {
  try {
    const s = await apiCall('/users/stats');
    document.getElementById('statsGrid').innerHTML = [
      { icon: 'fas fa-users', color: '#e3f2fd', iconColor: '#1565c0', value: s.totalUsers, label: 'Customers' },
      { icon: 'fas fa-pills', color: '#e8f5e9', iconColor: '#1b5e20', value: s.totalMedicines, label: 'Medicines' },
      { icon: 'fas fa-shopping-bag', color: '#fff3e0', iconColor: '#e65100', value: s.totalOrders, label: 'Total Orders' },
      { icon: 'fas fa-rupee-sign', color: '#f3e5f5', iconColor: '#6a1b9a', value: `₹${(s.revenue||0).toFixed(0)}`, label: 'Revenue' },
      { icon: 'fas fa-exclamation-triangle', color: '#ffebee', iconColor: '#c62828', value: s.lowStockCount, label: 'Low Stock' },
      { icon: 'fas fa-clock', color: '#e0f2f1', iconColor: '#004d40', value: s.pendingOrders, label: 'Pending Orders' }
    ].map(s => `<div class="stat-card"><div class="stat-icon" style="background:${s.color}"><i class="${s.icon}" style="color:${s.iconColor}"></i></div><div class="stat-info"><strong>${s.value}</strong><span>${s.label}</span></div></div>`).join('');
  } catch {}
}

async function loadRecentOrders() {
  try {
    const { orders } = await apiCall('/orders?limit=5');
    document.getElementById('recentOrders').innerHTML = orders?.length
      ? orders.map(o => `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--border)"><div><strong>#${o.orderNumber}</strong><span style="color:var(--text-light);font-size:13px;margin-left:10px">${o.user?.name || o.customerName || 'Walk-in'}</span></div><div style="display:flex;gap:10px;align-items:center"><span class="status-badge status-${o.status}">${o.status}</span><strong>₹${o.finalAmount.toFixed(2)}</strong></div></div>`).join('')
      : '<p style="color:var(--text-light);text-align:center;padding:20px">No orders yet</p>';
  } catch {}
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`admin-tab-${tab}`)?.classList.add('active');
  document.querySelector(`.admin-nav-item[data-tab="${tab}"]`)?.classList.add('active');
  switch (tab) {
    case 'dashboard': loadDashboardStats(); loadRecentOrders(); break;
    case 'medicines': loadAdminMedicines(); break;
    case 'orders': loadAdminOrders(); break;
    case 'users': loadAdminUsers(); break;
    case 'lowstock': loadLowStock(); break;
  }
}

async function loadAdminMedicines() {
  const search = document.getElementById('adminMedSearch')?.value || '';
  try {
    const data = await apiCall(`/medicines?limit=100${search ? `&search=${encodeURIComponent(search)}` : ''}`);
    document.getElementById('adminMedTableBody').innerHTML = data.medicines.map(m => `
      <tr>
        <td>${m.image ? `<img src="${m.image}" class="med-thumb" alt="${m.name}" />` : `<div class="med-thumb" style="display:flex;align-items:center;justify-content:center;background:var(--bg-light)">${medicinePillSVG()}</div>`}</td>
        <td><strong>${m.name}</strong><br/><small style="color:var(--text-light)">${m.genericName||''}</small></td>
        <td>${m.category}</td>
        <td>₹${m.price.toFixed(2)}${m.mrp&&m.mrp>m.price?`<br/><small style="text-decoration:line-through;color:var(--text-light)">₹${m.mrp}</small>`:''}</td>
        <td><span style="color:${m.stock<=m.lowStockThreshold?'var(--orange)':'var(--green)'};font-weight:700">${m.stock}</span></td>
        <td><span class="status-badge ${m.isAvailable?'status-Delivered':'status-Cancelled'}">${m.isAvailable?'Active':'Inactive'}</span></td>
        <td><div class="action-btns">
          <button class="btn-icon btn-edit" onclick="editMedicine('${m._id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon btn-del" onclick="deleteMedicine('${m._id}','${m.name}')"><i class="fas fa-trash"></i></button>
        </div></td>
      </tr>
    `).join('');
  } catch { showToast('Failed to load medicines', 'error'); }
}

function openAddMedicineModal() {
  ['editMedId','medName','medGeneric','medManufacturer','medPrice','medMRP','medStock','medDesc'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
  document.getElementById('medCategory').value = 'Tablet';
  document.getElementById('medUnit').value = 'Strip';
  document.getElementById('medLowStock').value = '10';
  document.getElementById('medExpiry').value = '';
  document.getElementById('medPrescription').checked = false;
  document.getElementById('medAvailable').checked = true;
  document.getElementById('medImagePreview').classList.add('hidden');
  document.getElementById('modalTitle').textContent = 'Add Medicine';
  document.getElementById('medicineModal').classList.add('open');
}

async function editMedicine(id) {
  try {
    const { medicine: m } = await apiCall(`/medicines/${id}`);
    document.getElementById('editMedId').value = m._id;
    document.getElementById('modalTitle').textContent = 'Edit Medicine';
    document.getElementById('medName').value = m.name || '';
    document.getElementById('medGeneric').value = m.genericName || '';
    document.getElementById('medCategory').value = m.category || 'Tablet';
    document.getElementById('medManufacturer').value = m.manufacturer || '';
    document.getElementById('medPrice').value = m.price || '';
    document.getElementById('medMRP').value = m.mrp || '';
    document.getElementById('medStock').value = m.stock || 0;
    document.getElementById('medUnit').value = m.unit || 'Strip';
    document.getElementById('medLowStock').value = m.lowStockThreshold || 10;
    document.getElementById('medExpiry').value = m.expiryDate ? m.expiryDate.split('T')[0] : '';
    document.getElementById('medDesc').value = m.description || '';
    document.getElementById('medPrescription').checked = !!m.requiresPrescription;
    document.getElementById('medAvailable').checked = m.isAvailable !== false;
    if (m.image) { const p = document.getElementById('medImagePreview'); p.src = m.image; p.classList.remove('hidden'); }
    document.getElementById('medicineModal').classList.add('open');
  } catch { showToast('Failed to load medicine data', 'error'); }
}

function closeMedicineModal() { document.getElementById('medicineModal').classList.remove('open'); }

async function saveMedicine() {
  const name = document.getElementById('medName').value.trim();
  const price = document.getElementById('medPrice').value;
  const stock = document.getElementById('medStock').value;
  if (!name || !price || stock === '') { showToast('Name, price and stock required', 'warning'); return; }

  const fd = new FormData();
  fd.append('name', name);
  fd.append('genericName', document.getElementById('medGeneric').value.trim());
  fd.append('category', document.getElementById('medCategory').value);
  fd.append('manufacturer', document.getElementById('medManufacturer').value.trim());
  fd.append('price', price);
  fd.append('mrp', document.getElementById('medMRP').value || price);
  fd.append('stock', stock);
  fd.append('unit', document.getElementById('medUnit').value || 'Strip');
  fd.append('lowStockThreshold', document.getElementById('medLowStock').value || 10);
  fd.append('description', document.getElementById('medDesc').value.trim());
  fd.append('requiresPrescription', document.getElementById('medPrescription').checked);
  fd.append('isAvailable', document.getElementById('medAvailable').checked);
  const expiry = document.getElementById('medExpiry').value;
  if (expiry) fd.append('expiryDate', expiry);
  const img = document.getElementById('medImage').files[0];
  if (img) fd.append('image', img);

  showLoader();
  try {
    const editId = document.getElementById('editMedId').value;
    if (editId) { await apiCall(`/medicines/${editId}`, { method: 'PUT', body: fd }); showToast('Medicine updated!', 'success'); }
    else { await apiCall('/medicines', { method: 'POST', body: fd }); showToast('Medicine added!', 'success'); }
    closeMedicineModal(); loadAdminMedicines();
  } catch (e) { showToast(e.message, 'error'); }
  finally { hideLoader(); }
}

async function deleteMedicine(id, name) {
  if (!confirm(`Delete "${name}"?`)) return;
  try { await apiCall(`/medicines/${id}`, { method: 'DELETE' }); showToast('Deleted', 'info'); loadAdminMedicines(); }
  catch (e) { showToast(e.message, 'error'); }
}

function previewImage(input) {
  const p = document.getElementById('medImagePreview');
  if (input.files?.[0]) { const r = new FileReader(); r.onload = e => { p.src = e.target.result; p.classList.remove('hidden'); }; r.readAsDataURL(input.files[0]); }
}

async function loadAdminOrders() {
  const status = document.getElementById('adminOrderStatus')?.value || '';
  const type = document.getElementById('adminOrderType')?.value || '';
  try {
    let url = '/orders?limit=50';
    if (status) url += `&status=${status}`;
    if (type) url += `&type=${type}`;
    const { orders } = await apiCall(url);
    document.getElementById('adminOrdersList').innerHTML = orders?.length
      ? orders.map(o => `<div class="order-card">
          <div class="order-header">
            <div><div class="order-number">#${o.orderNumber}</div><div class="order-date">${new Date(o.createdAt).toLocaleDateString('en-IN')} · ${o.orderType.toUpperCase()}</div><div style="font-size:12px;color:var(--text-light);margin-top:3px">${o.user?.name||o.customerName||'Walk-in'} · ${o.user?.phone||o.customerPhone||'-'}</div></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="status-badge status-${o.status}">${o.status}</span><span class="status-badge status-${o.paymentStatus}">${o.paymentStatus}</span></div>
          </div>
          <div class="order-items">${o.items.map(i=>`${i.name}×${i.quantity}`).join(', ')}</div>
          <div class="order-footer"><strong class="order-total">₹${o.finalAmount.toFixed(2)}</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <select onchange="updateOrderStatus('${o._id}',this.value)" style="padding:6px 10px;border:2px solid var(--border);border-radius:6px;font-size:13px;outline:none">
                <option value="">Update Status</option>
                ${['Placed','Processing','Dispatched','Delivered','Cancelled'].map(s=>`<option value="${s}" ${o.status===s?'selected':''}>${s}</option>`).join('')}
              </select>
            </div>
          </div></div>`).join('')
      : '<div class="empty-state" style="padding:40px"><h3>No orders found</h3></div>';
  } catch { showToast('Failed to load orders', 'error'); }
}

async function updateOrderStatus(id, status) {
  if (!status) return;
  try { await apiCall(`/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }); showToast('Status updated', 'success'); loadAdminOrders(); }
  catch (e) { showToast(e.message, 'error'); }
}

let offlineTimeout;
async function searchOfflineMedicine(val) {
  clearTimeout(offlineTimeout);
  const res = document.getElementById('offlineMedResults');
  if (!val || val.length < 2) { res.style.display = 'none'; return; }
  offlineTimeout = setTimeout(async () => {
    try {
      const data = await apiCall(`/medicines?search=${encodeURIComponent(val)}&limit=8`);
      res.style.display = data.medicines.length ? 'block' : 'none';
      res.innerHTML = data.medicines.map(m => `<div class="offline-result-item" onclick="selectOfflineMed('${m._id}','${m.name}',${m.price},${m.stock})"><span><strong>${m.name}</strong> · ${m.category}</span><span>₹${m.price} · Stock: ${m.stock}</span></div>`).join('');
    } catch {}
  }, 350);
}

function selectOfflineMed(id, name, price, stock) {
  state.selectedMedicineForOffline = { id, name, price, stock };
  document.getElementById('offlineMedSearch').value = name;
  document.getElementById('offlineMedResults').style.display = 'none';
  const info = document.getElementById('selectedMedInfo');
  info.style.display = 'block';
  info.innerHTML = `<i class="fas fa-check-circle" style="color:var(--green)"></i> <strong>${name}</strong> · ₹${price}/unit · Stock: <strong>${stock}</strong>`;
  document.getElementById('offlineSaleBtn').disabled = false;
}

async function submitOfflineSale() {
  if (!state.selectedMedicineForOffline) { showToast('Select a medicine first', 'warning'); return; }
  const qty = parseInt(document.getElementById('offlineQty').value);
  if (!qty || qty < 1) { showToast('Enter valid quantity', 'warning'); return; }
  if (qty > state.selectedMedicineForOffline.stock) { showToast(`Only ${state.selectedMedicineForOffline.stock} in stock`, 'warning'); return; }
  showLoader();
  try {
    await apiCall(`/medicines/${state.selectedMedicineForOffline.id}/sell-offline`, {
      method: 'POST',
      body: JSON.stringify({ quantity: qty, customerName: document.getElementById('offlineCustomerName').value.trim() || 'Walk-in', customerPhone: document.getElementById('offlineCustomerPhone').value.trim() })
    });
    showToast(`Sale of ₹${(qty * state.selectedMedicineForOffline.price).toFixed(2)} recorded!`, 'success');
    state.selectedMedicineForOffline = null;
    ['offlineMedSearch','offlineCustomerName','offlineCustomerPhone'].forEach(id => { const el = document.getElementById(id); if(el) el.value = ''; });
    document.getElementById('offlineQty').value = 1;
    document.getElementById('selectedMedInfo').style.display = 'none';
    document.getElementById('offlineSaleBtn').disabled = true;
  } catch (e) { showToast(e.message, 'error'); }
  finally { hideLoader(); }
}

async function loadAdminUsers() {
  try {
    const { users } = await apiCall('/users');
    document.getElementById('adminUsersList').innerHTML = users?.length
      ? users.map(u => `<div class="user-row"><div><strong>${u.name}</strong><span style="color:var(--text-light);margin-left:10px;font-size:13px">${u.phone}</span>${u.email?`<span style="color:var(--text-light);margin-left:8px;font-size:13px">${u.email}</span>`:''}<br/><small style="color:var(--text-light)">${new Date(u.createdAt).toLocaleDateString('en-IN')}</small></div><div style="display:flex;align-items:center;gap:10px"><span class="status-badge ${u.isActive?'status-Delivered':'status-Cancelled'}">${u.isActive?'Active':'Inactive'}</span><button class="btn-outline btn-sm" onclick="toggleUser('${u._id}')">${u.isActive?'Deactivate':'Activate'}</button></div></div>`).join('')
      : '<div class="empty-state" style="padding:40px"><h3>No users yet</h3></div>';
  } catch { showToast('Failed to load users', 'error'); }
}

async function toggleUser(id) {
  try { const { message } = await apiCall(`/users/${id}/toggle`, { method: 'PUT' }); showToast(message, 'success'); loadAdminUsers(); }
  catch (e) { showToast(e.message, 'error'); }
}

async function loadLowStock() {
  try {
    const { medicines, count } = await apiCall('/medicines/low-stock');
    document.getElementById('lowStockList').innerHTML = count === 0
      ? `<div class="empty-state" style="padding:40px"><svg width="60" height="60" viewBox="0 0 60 60" fill="none" style="margin:0 auto 14px;opacity:0.5"><circle cx="30" cy="30" r="28" stroke="var(--green)" stroke-width="2"/><path d="M18 30l9 9 15-15" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><h3 style="color:var(--green)">All stocks healthy!</h3></div>`
      : medicines.map(m => `<div class="low-stock-item"><div><strong>${m.name}</strong><span style="color:var(--text-light);margin-left:10px">${m.category}</span><br/><small style="color:var(--text-light)">Alert threshold: ${m.lowStockThreshold} units</small></div><div style="text-align:right"><div style="font-size:1.6rem;font-weight:800;color:${m.stock===0?'var(--red)':'var(--orange)'}">${m.stock}</div><div style="font-size:12px;color:var(--text-light)">units left</div><button class="btn-primary btn-sm" style="margin-top:6px" onclick="editMedicine('${m._id}');switchAdminTab('medicines')">Update Stock</button></div></div>`).join('');
  } catch { showToast('Failed to load low stock', 'error'); }
}

document.getElementById('medicineModal')?.addEventListener('click', function(e) { if (e.target === this) closeMedicineModal(); });
