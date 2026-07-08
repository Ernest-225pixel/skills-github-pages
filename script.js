// ===== Product Data =====
const products = [
  {
    id: 1,
    name: 'Classic Navy Suit',
    category: 'suits',
    price: 850,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80',
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Charcoal Slim Fit Suit',
    category: 'suits',
    price: 920,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Gold Chronograph Watch',
    category: 'watches',
    price: 450,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    badge: 'Popular'
  },
  {
    id: 4,
    name: 'Leather Strap Watch',
    category: 'watches',
    price: 320,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80',
    badge: null
  },
  {
    id: 5,
    name: 'Premium Cotton Tee',
    category: 'tshirts',
    price: 65,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
    badge: null
  },
  {
    id: 6,
    name: 'Graphic Street Tee',
    category: 'tshirts',
    price: 55,
    image: 'https://images.unsplash.com/photo-1583743814966-6a588294e523?w=500&q=80',
    badge: 'Sale'
  },
  {
    id: 7,
    name: 'Oxford Leather Shoes',
    category: 'shoes',
    price: 380,
    image: 'https://images.unsplash.com/photo-1614252238186-43a97115d1c6?w=500&q=80',
    badge: 'Bestseller'
  },
  {
    id: 8,
    name: 'Casual Sneakers',
    category: 'shoes',
    price: 290,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&q=80',
    badge: null
  },
  {
    id: 9,
    name: 'Aviator Sunglasses',
    category: 'spectacles',
    price: 120,
    image: 'https://images.unsplash.com/photo-1572635196233-14b2507dc64c?w=500&q=80',
    badge: 'New'
  },
  {
    id: 10,
    name: 'Round Frame Glasses',
    category: 'spectacles',
    price: 95,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80',
    badge: null
  }
];

// ===== State =====
let cart = JSON.parse(localStorage.getItem('ernesto-cart')) || [];

// ===== DOM Elements =====
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const header = document.getElementById('header');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');

// ===== Render Products =====
function renderProducts(filter = 'all') {
  productGrid.innerHTML = '';

  const filtered = filter === 'all'
    ? products
    : products.filter(p => p.category === filter);

  filtered.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.category = product.category;

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="product-category">${formatCategory(product.category)}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">GH₵ ${product.price.toFixed(2)}</p>
        <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
      </div>
    `;

    productGrid.appendChild(card);
  });

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

function formatCategory(cat) {
  const labels = {
    suits: 'Suits',
    watches: 'Watches',
    tshirts: 'T-Shirts',
    shoes: 'Shoes',
    spectacles: 'Spectacles'
  };
  return labels[cat] || cat;
}

// ===== Cart Functions =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('ernesto-cart', JSON.stringify(cart));
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;
  cartTotal.textContent = `GH₵ ${getCartTotal().toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">GH₵ ${item.price.toFixed(2)}</p>
        <div class="cart-item-qty">
          <button onclick="updateQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== WhatsApp Checkout =====
function checkout() {
  if (cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  let message = 'Hello Ernesto-clothingGH! I would like to order:\n\n';
  cart.forEach(item => {
    message += `• ${item.name} x${item.qty} — GH₵ ${(item.price * item.qty).toFixed(2)}\n`;
  });
  message += `\nTotal: GH₵ ${getCartTotal().toFixed(2)}`;
  message += '\n\nPlease confirm availability.';

  const phone = '233532012908';
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// ===== Toast =====
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== Filter =====
function setFilter(filter) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderProducts(filter);
}

// ===== Event Listeners =====
cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', checkout);

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

categoryCards.forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const category = card.dataset.category;
    setFilter(category);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;

  const whatsappMsg = `Hello Ernesto-clothingGH!\n\nName: ${name}\nPhone: ${phone}\n\nMessage: ${message}`;
  window.open(`https://wa.me/233532012908?text=${encodeURIComponent(whatsappMsg)}`, '_blank');

  contactForm.reset();
  showToast('Redirecting to WhatsApp...');
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Init =====
renderProducts();
updateCartUI();
