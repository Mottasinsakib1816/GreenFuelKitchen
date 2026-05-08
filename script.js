// ==========================================
// GreenFuel Kitchen - Main JavaScript
// ==========================================

// --- Menu Data ---
const menuItems = [
  { id: 1, name: "Quinoa Power Bowl", category: "salads", calories: 380, price: 12.99, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80", description: "Quinoa, avocado, cherry tomatoes, cucumber with lemon tahini dressing.", tags: ["low", "vegan"], popular: true },
  { id: 2, name: "Grilled Chicken Caesar", category: "salads", calories: 420, price: 14.99, image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80", description: "Grilled chicken breast, romaine lettuce, parmesan, whole-wheat croutons.", tags: ["high", "protein"], popular: true },
  { id: 3, name: "Berry Blast Smoothie", category: "smoothies", calories: 210, price: 8.99, image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?auto=format&fit=crop&w=600&q=80", description: "Mixed berries, banana, almond milk, chia seeds, honey.", tags: ["low", "vegan"], popular: true },
  { id: 4, name: "Teriyaki Salmon Plate", category: "protein", calories: 550, price: 16.99, image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80", description: "Grilled salmon with teriyaki glaze, steamed broccoli, brown rice.", tags: ["high", "protein"], popular: true },
  { id: 5, name: "Green Detox Juice", category: "smoothies", calories: 120, price: 6.99, image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=600&q=80", description: "Celery, cucumber, green apple, lemon, ginger, spirulina.", tags: ["low", "vegan"], popular: false },
  { id: 6, name: "Mediterranean Falafel Wrap", category: "vegan", calories: 460, price: 11.99, image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80", description: "Falafel, hummus, tabbouleh, pickles in whole-wheat wrap.", tags: ["vegan"], popular: false },
  { id: 7, name: "Lean Beef Stir Fry", category: "protein", calories: 520, price: 15.99, image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80", description: "Lean beef strips, bell peppers, snap peas, ginger soy sauce.", tags: ["high", "protein"], popular: false },
  { id: 8, name: "Tropical Green Smoothie", category: "smoothies", calories: 240, price: 9.49, image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=600&q=80", description: "Mango, spinach, coconut water, flax seeds, lime.", tags: ["low", "vegan"], popular: false },
  { id: 9, name: "Chickpea Buddha Bowl", category: "vegan", calories: 410, price: 11.99, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80", description: "Roasted chickpeas, sweet potato, kale, tahini dressing.", tags: ["vegan", "low"], popular: true },
  { id: 10, name: "Grilled Turkey Breast", category: "protein", calories: 480, price: 14.49, image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=600&q=80", description: "Herb-crusted turkey, roasted vegetables, quinoa pilaf.", tags: ["high", "protein"], popular: false },
  { id: 11, name: "Kale & Avocado Salad", category: "salads", calories: 290, price: 10.99, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80", description: "Massaged kale, avocado, pumpkin seeds, citrus vinaigrette.", tags: ["low", "vegan"], popular: false },
  { id: 12, name: "Protein Peanut Butter Shake", category: "smoothies", calories: 350, price: 10.49, image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80", description: "Peanut butter, banana, whey protein, oats, almond milk.", tags: ["high", "protein"], popular: false }
];

const dietPlans = {
  slim: { name: "Slim & Fit Plan", price: 59.99, items: ["14 meals/week", "Detox drinks included"] },
  power: { name: "Power Build Plan", price: 89.99, items: ["21 meals/week", "Protein shakes included"] },
  wellness: { name: "Wellness Balance Plan", price: 69.99, items: ["14 meals/week", "Wellness drinks included"] }
};

let cart = [];
let currentCategory = 'all';
let currentCalorieFilter = 'all';
let currentSearch = '';
let currentProduct = null;
let currentCustomizations = { size: 'regular', addProtein: [], removeIngredients: [] };

// --- DOM Elements ---
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartBody = document.getElementById('cartBody');
const cartEmpty = document.getElementById('cartEmpty');
const cartItems = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.getElementById('cartCount');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDelivery = document.getElementById('cartDelivery');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const popularGrid = document.getElementById('popularGrid');
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.getElementById('menuTabs');
const calorieFilter = document.getElementById('calorieFilter');
const searchInput = document.getElementById('searchInput');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const stickyOrderBtn = document.getElementById('stickyOrderBtn');

// Product Modal
const productModalOverlay = document.getElementById('productModalOverlay');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

// Checkout Modal
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutModalClose = document.getElementById('checkoutModalClose');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutItems = document.getElementById('checkoutItems');
const checkoutSubtotal = document.getElementById('checkoutSubtotal');
const checkoutDelivery = document.getElementById('checkoutDelivery');
const checkoutTotal = document.getElementById('checkoutTotal');

// Confirmation Modal
const confirmationOverlay = document.getElementById('confirmationOverlay');
const confirmationModal = document.getElementById('confirmationModal');
const confirmationClose = document.getElementById('confirmationClose');
const confirmationDetails = document.getElementById('confirmationDetails');

// --- Cart Functions ---
function loadCart() {
  try {
    const saved = localStorage.getItem('gfk_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (e) { cart = []; }
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('gfk_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id && JSON.stringify(c.customizations) === JSON.stringify(item.customizations));
  if (existing) {
    existing.qty += item.qty || 1;
  } else {
    cart.push({ ...item, qty: item.qty || 1, cartId: Date.now() + Math.random() });
  }
  saveCart();
}

function removeFromCart(cartId) {
  cart = cart.filter(c => c.cartId !== cartId);
  saveCart();
}

function updateQty(cartId, delta) {
  const item = cart.find(c => c.cartId === cartId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(cartId);
  else saveCart();
}

function getCartTotal() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal >= 35 ? 0 : 5.99;
  return { subtotal, delivery, total: subtotal + delivery };
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  cartCount.textContent = totalItems;
  const { subtotal, delivery, total } = getCartTotal();
  const freeDeliveryAt = 35;
  const deliveryProgress = Math.min((subtotal / freeDeliveryAt) * 100, 100);

  // Update cart count badge with bounce animation
  if (totalItems > 0) {
    cartCount.classList.add('cart-count--pulse');
    setTimeout(() => cartCount.classList.remove('cart-count--pulse'), 300);
  }

  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartItems.style.display = 'none';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartItems.style.display = 'block';
    cartFooter.style.display = 'block';
    cartItems.innerHTML = cart.map((item, index) => {
      const customText = item.customizations ? formatCustomizations(item.customizations) : '';
      return `
      <div class="cart-card anim-slideIn" style="animation-delay: ${index * 0.06}s" data-cart-id="${item.cartId}">
        <button class="cart-card-remove" aria-label="Remove item" data-action="remove">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
        </button>
        <div class="cart-card-image"><img src="${item.image}" alt="${item.name}"></div>
        <div class="cart-card-body">
          <div class="cart-card-name">${item.name}</div>
          ${customText ? `<div class="cart-card-custom">${customText}</div>` : ''}
          <div class="cart-card-meta">
            <div class="cart-stepper">
              <button class="cart-stepper-btn cart-stepper-btn--minus" data-delta="-1" aria-label="Decrease quantity">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/></svg>
              </button>
              <span class="cart-stepper-value">${item.qty}</span>
              <button class="cart-stepper-btn cart-stepper-btn--plus" data-delta="1" aria-label="Increase quantity">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>
            <span class="cart-card-price">$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        </div>
      </div>
    `}).join('');
  }

  // Update header with item count
  const cartHeaderTitle = document.querySelector('.cart-header h3');
  if (cartHeaderTitle) {
    cartHeaderTitle.innerHTML = `Your Cart ${totalItems > 0 ? `<span class="cart-header-count">(${totalItems} item${totalItems !== 1 ? 's' : ''})</span>` : ''}`;
  }

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartDelivery.textContent = delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;

  // Update delivery progress
  const deliveryBar = document.getElementById('deliveryBar');
  const deliveryMsg = document.getElementById('deliveryMsg');
  if (deliveryBar) deliveryBar.style.width = `${deliveryProgress}%`;
  if (deliveryMsg) {
    if (subtotal >= freeDeliveryAt) {
      deliveryMsg.innerHTML = `<span class="delivery-free">🎉 You got free delivery!</span>`;
    } else {
      deliveryMsg.innerHTML = `Add <strong>$${(freeDeliveryAt - subtotal).toFixed(2)}</strong> more for free delivery`;
    }
  }
}

function formatCustomizations(c) {
  const parts = [];
  if (c.size && c.size !== 'regular') parts.push(c.size.charAt(0).toUpperCase() + c.size.slice(1));
  if (c.addProtein && c.addProtein.length) parts.push('+ ' + c.addProtein.join(', '));
  if (c.removeIngredients && c.removeIngredients.length) parts.push('- ' + c.removeIngredients.join(', '));
  return parts.join(' | ') || '';
}

// --- Rendering ---
function getTagsHTML(item) {
  const tags = [];
  if (item.calories < 300) tags.push('<span class="card-badge card-badge--low">Low Calorie</span>');
  if (item.calories > 500) tags.push('<span class="card-badge card-badge--high">High Protein</span>');
  if (item.tags.includes('vegan')) tags.push('<span class="card-badge card-badge--vegan">Vegan</span>');
  if (item.popular) tags.push('<span class="card-badge card-badge--new">Popular</span>');
  return tags.join('');
}

function createCard(item) {
  return `
    <div class="card hover-lift" data-id="${item.id}">
      <div class="card-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="card-badges">${getTagsHTML(item)}</div>
        <div class="card-overlay">
          <span class="card-view-text">View Details</span>
        </div>
      </div>
      <div class="card-content">
        <h3 class="card-title">${item.name}</h3>
        <div class="card-meta">
          <span class="card-cal">🔥 ${item.calories} kcal</span>
        </div>
        <p class="card-desc">${item.description}</p>
        <div class="card-footer">
          <span class="card-price">$${item.price.toFixed(2)}</span>
          <button class="btn-add wiggle" type="button" data-product-id="${item.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderPopular() {
  const popular = menuItems.filter(i => i.popular).slice(0, 4);
  popularGrid.innerHTML = popular.map(createCard).join('');
}

function renderMenu() {
  let filtered = menuItems;

  if (currentCategory !== 'all') {
    filtered = filtered.filter(i => i.category === currentCategory);
  }

  if (currentCalorieFilter !== 'all') {
    if (currentCalorieFilter === 'low') filtered = filtered.filter(i => i.calories < 300);
    else if (currentCalorieFilter === 'medium') filtered = filtered.filter(i => i.calories >= 300 && i.calories <= 500);
    else if (currentCalorieFilter === 'high') filtered = filtered.filter(i => i.calories > 500);
  }

  if (currentSearch.trim()) {
    const s = currentSearch.toLowerCase();
    filtered = filtered.filter(i => i.name.toLowerCase().includes(s) || i.description.toLowerCase().includes(s));
  }

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--color-text-light)"><p style="font-size:1.2rem;margin-bottom:12px">No meals found</p><p>Try adjusting your filters or search terms</p></div>`;
  } else {
    menuGrid.innerHTML = filtered.map(createCard).join('');
  }
}

// --- Product Modal ---
function openProductModal(id) {
  const item = menuItems.find(i => i.id === id);
  if (!item) return;
  currentProduct = item;
  currentCustomizations = { size: 'regular', addProtein: [], removeIngredients: [] };

  const badgeHTML = (cal) => {
    let badges = '';
    if (cal < 300) badges += `<span class="pd-tag pd-tag--low">Low Calorie</span>`;
    if (cal > 500) badges += `<span class="pd-tag pd-tag--high">High Protein</span>`;
    if (item.tags.includes('vegan')) badges += `<span class="pd-tag pd-tag--vegan">Vegan</span>`;
    if (item.popular) badges += `<span class="pd-tag pd-tag--new">Best Seller</span>`;
    return badges;
  };

  const getCategoryIcon = (cat) => {
    const map = { salads: '🥗', protein: '🍗', vegan: '🌿', smoothies: '🥤' };
    return map[cat] || '🍽️';
  };

  modalBody.innerHTML = `
    <div class="pd-hero">
      <div class="pd-hero-img-wrap">
        <img src="${item.image}" alt="${item.name}" class="pd-hero-img">
        <div class="pd-hero-fade"></div>
        <div class="pd-hero-tags">${badgeHTML(item.calories)}</div>
      </div>
    </div>
    <div class="pd-body anim-stagger">
      <div class="pd-header anim-item">
        <div class="pd-category">${getCategoryIcon(item.category)} ${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</div>
        <h2 class="pd-title">${item.name}</h2>
        <div class="pd-meta">
          <span class="pd-meta-item">
            <span class="pd-meta-icon">🔥</span>
            <span class="pd-meta-label">${item.calories}</span>
            <span class="pd-meta-sublabel">kcal</span>
          </span>
          <span class="pd-meta-divider"></span>
          <span class="pd-meta-item">
            <span class="pd-meta-icon">⏱️</span>
            <span class="pd-meta-label">25</span>
            <span class="pd-meta-sublabel">min</span>
          </span>
          <span class="pd-meta-divider"></span>
          <span class="pd-meta-item">
            <span class="pd-meta-icon">⭐</span>
            <span class="pd-meta-label">4.9</span>
            <span class="pd-meta-sublabel">rating</span>
          </span>
        </div>
      </div>

      <div class="pd-desc anim-item">${item.description}</div>

      <div class="pd-section anim-item">
        <h3 class="pd-section-title">Nutrition Highlights</h3>
        <div class="pd-nutrition">
          <div class="pd-nutri-item"><span class="pd-nutri-val">${Math.round(item.calories * 0.12)}g</span><span class="pd-nutri-label">Protein</span></div>
          <div class="pd-nutri-item"><span class="pd-nutri-val">${Math.round(item.calories * 0.45)}g</span><span class="pd-nutri-label">Carbs</span></div>
          <div class="pd-nutri-item"><span class="pd-nutri-val">${Math.round(item.calories * 0.25)}g</span><span class="pd-nutri-label">Fats</span></div>
          <div class="pd-nutri-item"><span class="pd-nutri-val">${item.calories}</span><span class="pd-nutri-label">Calories</span></div>
        </div>
      </div>

      <div class="pd-section anim-item">
        <h3 class="pd-section-title">Customize Your Meal</h3>
        <div class="pd-option-group">
          <label class="pd-option-label">Portion Size</label>
          <div class="pd-option-row" id="sizeOptions">
            <button class="pd-option-btn active" data-size="regular">
              <span class="pd-opt-icon">🍽️</span>
              <span class="pd-opt-text">Regular</span>
              <span class="pd-opt-price">Base</span>
            </button>
            <button class="pd-option-btn" data-size="large">
              <span class="pd-opt-icon">🍲</span>
              <span class="pd-opt-text">Large</span>
              <span class="pd-opt-price">+$3.00</span>
            </button>
          </div>
        </div>
        <div class="pd-option-group">
          <label class="pd-option-label">Add Extra Protein</label>
          <div class="pd-protein-grid" id="proteinOptions">
            <label class="pd-protein-card">
              <input type="checkbox" value="chicken" hidden>
              <div class="pd-protein-inner">
                <span class="pd-protein-icon">🍗</span>
                <span class="pd-protein-name">Chicken</span>
                <span class="pd-protein-price">+$2.50</span>
              </div>
            </label>
            <label class="pd-protein-card">
              <input type="checkbox" value="tofu" hidden>
              <div class="pd-protein-inner">
                <span class="pd-protein-icon">🧈</span>
                <span class="pd-protein-name">Tofu</span>
                <span class="pd-protein-price">+$1.50</span>
              </div>
            </label>
            <label class="pd-protein-card">
              <input type="checkbox" value="eggs" hidden>
              <div class="pd-protein-inner">
                <span class="pd-protein-icon">🥚</span>
                <span class="pd-protein-name">Eggs</span>
                <span class="pd-protein-price">+$1.00</span>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div class="pd-footer anim-item">
        <div class="pd-price-wrap">
          <span class="pd-price-label">Total</span>
          <span class="pd-price" id="modalPrice">$${item.price}</span>
        </div>
        <button class="btn btn-primary btn-block pd-add-btn" id="modalAddBtn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg>
          Add to Cart
        </button>
      </div>
    </div>
  `;

  // Attach event listeners programmatically
  modalBody.querySelectorAll('#sizeOptions .pd-option-btn').forEach(btn => {
    btn.addEventListener('click', () => setSize(btn.dataset.size));
  });
  // Protein checkbox change handlers
  modalBody.querySelectorAll('#proteinOptions .pd-protein-card input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => toggleProtein(cb));
  });
  // Protein card click handler (for clicking outside the checkbox)
  modalBody.querySelectorAll('#proteinOptions .pd-protein-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Only handle clicks on the card itself, not the checkbox (which is handled by change event)
      if (e.target.tagName === 'INPUT' || e.target.closest('input[type="checkbox"]')) return;
      e.preventDefault();
      const cb = card.querySelector('input[type="checkbox"]');
      cb.checked = !cb.checked;
      // Manually trigger toggle since change event may not fire from JS toggle
      toggleProtein(cb);
    });
  });
  const addBtn = modalBody.querySelector('#modalAddBtn');
  if (addBtn) addBtn.addEventListener('click', addProductToCart);

  productModalOverlay.classList.add('active');
  productModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  productModalOverlay.classList.remove('active');
  productModal.classList.remove('active');
  document.body.style.overflow = '';
  currentProduct = null;
}

function setSize(size) {
  currentCustomizations.size = size;
  document.querySelectorAll('#sizeOptions .pd-option-btn').forEach(btn => {
    const isActive = btn.dataset.size === size;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.style.background = 'var(--color-primary)';
      btn.style.color = '#fff';
      btn.style.borderColor = 'var(--color-primary)';
      btn.style.boxShadow = '0 4px 14px rgba(45,106,79,0.35)';
    } else {
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = '';
      btn.style.boxShadow = '';
    }
  });
  updateModalPrice();
}

function toggleProtein(cb) {
  const card = cb.closest('.pd-protein-card');
  if (cb.checked) {
    // Use Set to prevent duplicates
    const proteinSet = new Set(currentCustomizations.addProtein);
    proteinSet.add(cb.value);
    currentCustomizations.addProtein = Array.from(proteinSet);
    if (card) {
      card.classList.add('active');
      card.style.borderColor = 'var(--color-primary)';
      card.style.background = 'rgba(45,106,79,0.08)';
      card.style.boxShadow = '0 4px 14px rgba(45,106,79,0.15)';
    }
  } else {
    currentCustomizations.addProtein = currentCustomizations.addProtein.filter(p => p !== cb.value);
    if (card) {
      card.classList.remove('active');
      card.style.borderColor = '';
      card.style.background = '';
      card.style.boxShadow = '';
    }
  }
  updateModalPrice();
}

function updateModalPrice() {
  if (!currentProduct) return;
  let price = currentProduct.price;
  if (currentCustomizations.size === 'large') price += 3.00;
  price += currentCustomizations.addProtein.reduce((sum, p) => {
    return sum + (p === 'chicken' ? 2.50 : p === 'tofu' ? 1.50 : p === 'eggs' ? 1.00 : 0);
  }, 0);
  const priceEl = modalBody.querySelector('#modalPrice');
  const btn = modalBody.querySelector('#modalAddBtn');
  if (priceEl) priceEl.textContent = `$${price.toFixed(2)}`;
  if (btn) btn.textContent = `Add to Cart — $${price.toFixed(2)}`;
}

function addProductToCart() {
  if (!currentProduct) return;
  let price = currentProduct.price;
  if (currentCustomizations.size === 'large') price += 3.00;
  price += currentCustomizations.addProtein.reduce((sum, p) => {
    return sum + (p === 'chicken' ? 2.50 : p === 'tofu' ? 1.50 : p === 'eggs' ? 1.00 : 0);
  }, 0);

  addToCart({
    id: currentProduct.id,
    name: currentProduct.name,
    price: price,
    image: currentProduct.image,
    customizations: { ...currentCustomizations }
  });

  closeProductModal();
  openCart();
}

// --- Cart Sidebar ---
function openCart() {
  cartOverlay.classList.add('active');
  cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartOverlay.classList.remove('active');
  cartSidebar.classList.remove('active');
  document.body.style.overflow = '';
}

// --- Checkout ---
function openCheckout() {
  closeCart();
  const { subtotal, delivery, total } = getCartTotal();
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  // Generate order item cards with staggered animation
  checkoutItems.innerHTML = cart.map((item, index) => `
    <div class="ch-item-card anim-fadeIn" style="animation-delay: ${0.3 + index * 0.08}s">
      <div class="ch-item-img"><img src="${item.image}" alt="${item.name}"></div>
      <div class="ch-item-info">
        <div class="ch-item-name">${item.name}</div>
        ${item.customizations ? `<div class="ch-item-custom">${formatCustomizations(item.customizations)}</div>` : ''}
        <div class="ch-item-row">
          <span class="ch-item-qty">Qty: ${item.qty}</span>
          <span class="ch-item-price">$${(item.price * item.qty).toFixed(2)}</span>
        </div>
      </div>
    </div>
  `).join('');

  // Update summary counts and totals
  document.getElementById('summaryCount').textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
  document.getElementById('submitTotal').textContent = `$${total.toFixed(2)}`;
  checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  checkoutDelivery.textContent = delivery === 0 ? 'FREE' : `$${delivery.toFixed(2)}`;
  checkoutTotal.textContent = `$${total.toFixed(2)}`;

  checkoutModalOverlay.classList.add('active');
  checkoutModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}


function closeCheckout() {
  checkoutModalOverlay.classList.remove('active');
  checkoutModal.classList.remove('active');
  document.body.style.overflow = '';
}

// --- Confirmation ---
function showConfirmation(data) {
  const { subtotal, delivery, total } = getCartTotal();
  const payment = data.paymentMethod === 'card' ? 'Credit/Debit Card' : 'Credit/Debit Card';

  confirmationDetails.innerHTML = `
    <p><strong>Order ID:</strong> #GFK${Math.floor(Math.random() * 900000 + 100000)}</p>
    <p><strong>Customer:</strong> ${data.name}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Payment:</strong> ${payment}</p>
    <p><strong>Total:</strong> $${total.toFixed(2)}</p>
  `;

  confirmationOverlay.classList.add('active');
  confirmationModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeConfirmation() {
  confirmationOverlay.classList.remove('active');
  confirmationModal.classList.remove('active');
  document.body.style.overflow = '';
  cart = [];
  saveCart();
}

// --- Event Listeners ---
cartBtn.addEventListener('click', openCart);
cartOverlay.addEventListener('click', closeCart);
cartClose.addEventListener('click', closeCart);
document.getElementById('cartBrowseBtn').addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', openCheckout);
checkoutModalClose.addEventListener('click', closeCheckout);
checkoutModalOverlay.addEventListener('click', closeCheckout);

modalClose.addEventListener('click', closeProductModal);
productModalOverlay.addEventListener('click', closeProductModal);

confirmationClose.addEventListener('click', closeConfirmation);
confirmationOverlay.addEventListener('click', closeConfirmation);

// Product card clicks (event delegation)
function handleGridClick(e) {
  // Check if Add to Cart button was clicked
  const addBtn = e.target.closest('.btn-add');
  if (addBtn) {
    e.stopPropagation();
    const id = parseInt(addBtn.dataset.productId);
    if (!isNaN(id)) {
      const item = menuItems.find(i => i.id === id);
      if (item) {
        addToCart({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          customizations: { size: 'regular', addProtein: [], removeIngredients: [] }
        });
        openCart();
      }
    }
    return;
  }

  // Otherwise, open product modal for card click
  const card = e.target.closest('.card');
  if (!card) return;
  const id = parseInt(card.dataset.id);
  if (!isNaN(id)) openProductModal(id);
}
popularGrid.addEventListener('click', handleGridClick);
menuGrid.addEventListener('click', handleGridClick);

// Cart item clicks (event delegation)
cartItems.addEventListener('click', (e) => {
  const itemEl = e.target.closest('.cart-card');
  if (!itemEl) return;
  const cartId = parseFloat(itemEl.dataset.cartId);

  // Stepper buttons
  const stepperBtn = e.target.closest('.cart-stepper-btn');
  if (stepperBtn) {
    const delta = parseInt(stepperBtn.dataset.delta);
    updateQty(cartId, delta);
    return;
  }
  // Remove button
  if (e.target.closest('.cart-card-remove')) {
    itemEl.style.transform = 'translateX(100%)';
    itemEl.style.opacity = '0';
    setTimeout(() => removeFromCart(cartId), 250);
  }
});

// No delivery/payment card selections needed - form uses direct inputs

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(checkoutForm);
  const data = {
    name: document.getElementById('checkoutName').value,
    phone: document.getElementById('checkoutPhone').value,
    address: document.getElementById('checkoutAddress').value,
    address2: document.getElementById('checkoutAddress2').value,
    state: document.getElementById('checkoutState').value,
    country: document.getElementById('checkoutCountry').value,
    zip: document.getElementById('checkoutZip').value,
    notes: document.getElementById('checkoutNotes').value,
    paymentMethod: formData.get('paymentMethod')
  };

  closeCheckout();
  showConfirmation(data);
});

// Menu tab clicks
menuTabs.addEventListener('click', (e) => {
  if (e.target.classList.contains('tab-btn')) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    renderMenu();
  }
});

calorieFilter.addEventListener('change', (e) => {
  currentCalorieFilter = e.target.value;
  renderMenu();
});

searchInput.addEventListener('input', (e) => {
  currentSearch = e.target.value;
  renderMenu();
});

// Diet plan buttons
document.querySelectorAll('.add-plan-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const planKey = btn.dataset.plan;
    const plan = dietPlans[planKey];
    if (!plan) return;
    addToCart({
      id: `plan_${planKey}`,
      name: plan.name,
      price: plan.price,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=60',
      customizations: { plan: true }
    });
    openCart();
  });
});

// Mobile nav
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Navbar scroll
document.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
  else navbar.style.boxShadow = 'none';

  if (window.scrollY > 400) stickyOrderBtn.style.opacity = '1';
  else stickyOrderBtn.style.opacity = '0';
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

document.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 100;
    if (scrollY >= top) current = s.getAttribute('id');
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
  });
});

// Sticky order initial state
stickyOrderBtn.style.opacity = '0';
stickyOrderBtn.style.transition = 'opacity 0.3s ease';

// --- Scroll Reveal Animation Observer ---
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Optional: stop observing after reveal
      // revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

// Observe all reveal elements
document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
  revealObserver.observe(el);
});

// --- Parallax Effect for Hero ---
function initParallax() {
  const heroImage = document.querySelector('.hero-image img');
  if (!heroImage) return;
  
  document.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.3;
    heroImage.style.transform = `translateY(${rate}px) scale(1.1)`;
  });
}

// --- Enhanced Card Hover Effects ---
function initCardEffects() {
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// --- Counter Animation for Stats ---
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
      entry.target.classList.add('counted');
      const target = parseInt(entry.target.dataset.count);
      if (target) animateCounter(entry.target, target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-count]').forEach(stat => {
  statsObserver.observe(stat);
});

// --- Smooth Scroll Enhancement ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// --- Footer Modal Functions ---
function openFaqModal() {
  const overlay = document.getElementById('faqModalOverlay');
  const modal = document.getElementById('faqModal');
  if (overlay && modal) {
    overlay.classList.add('active');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closeFaqModal() {
  const overlay = document.getElementById('faqModalOverlay');
  const modal = document.getElementById('faqModal');
  if (overlay && modal) {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function openDeliveryModal() {
  const overlay = document.getElementById('deliveryModalOverlay');
  const modal = document.getElementById('deliveryModal');
  if (overlay && modal) {
    overlay.classList.add('active');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closeDeliveryModal() {
  const overlay = document.getElementById('deliveryModalOverlay');
  const modal = document.getElementById('deliveryModal');
  if (overlay && modal) {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function openPrivacyModal() {
  const overlay = document.getElementById('privacyModalOverlay');
  const modal = document.getElementById('privacyModal');
  if (overlay && modal) {
    overlay.classList.add('active');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closePrivacyModal() {
  const overlay = document.getElementById('privacyModalOverlay');
  const modal = document.getElementById('privacyModal');
  if (overlay && modal) {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// --- Page Load Animations ---
function initPageLoadAnimations() {
  // Add fade-in class to hero elements
  const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons, .hero-stats');
  heroElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100 + index * 150);
  });
}

// --- Init ---
loadCart();
renderPopular();
renderMenu();
initParallax();
initCardEffects();
initPageLoadAnimations();
