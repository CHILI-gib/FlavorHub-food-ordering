const menuItems = [
  {
    id: 1,
    name: 'Spicy Burger',
    price: 12.9,
    description: 'Juicy grilled beef with melted cheese, lettuce, and house sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Garden Pasta',
    price: 10.5,
    description: 'Creamy pasta tossed with roasted vegetables and parmesan.',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Crispy Pizza',
    price: 14.2,
    description: 'Stone-baked pizza with mozzarella, tomato, and basil.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Berry Bliss',
    price: 7.8,
    description: 'Cool dessert bowl with fresh berries and vanilla cream.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80'
  }
];

let cart = [];
let orders = [];

const menuGrid = document.getElementById('menuGrid');
const cartItems = document.getElementById('cartItems');
const subtotalEl = document.getElementById('subtotal');
const totalEl = document.getElementById('total');
const cartCount = document.getElementById('cartCount');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutMessage = document.getElementById('checkoutMessage');
const employeePanel = document.getElementById('employeePanel');
const employeeOrders = document.getElementById('employeeOrders');
const employeeToggle = document.getElementById('employeeToggle');
const closeEmployee = document.getElementById('closeEmployee');

function renderMenu() {
  menuGrid.innerHTML = menuItems.map((item) => `
    <article class="food-card">
      <img src="${item.image}" alt="${item.name}" />
      <h4>${item.name}</h4>
      <p class="desc">${item.description}</p>
      <div class="price-row">
        <span class="price">$${item.price.toFixed(2)}</span>
        <button class="add-btn" data-id="${item.id}">Add</button>
      </div>
    </article>
  `).join('');
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="desc">Your cart is empty.</p>';
    updateTotals();
    return;
  }

  cartItems.innerHTML = cart.map((entry) => `
    <div class="cart-item">
      <div>
        <strong>${entry.name}</strong>
        <div class="desc">$${entry.price.toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-action="decrease" data-id="${entry.id}">−</button>
        <span>${entry.qty}</span>
        <button class="qty-btn" data-action="increase" data-id="${entry.id}">+</button>
      </div>
    </div>
  `).join('');

  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
  const delivery = cart.length ? 3.5 : 0;
  const total = subtotal + delivery;
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  totalEl.textContent = `$${total.toFixed(2)}`;
  cartCount.textContent = cart.reduce((sum, entry) => sum + entry.qty, 0);
}

function addToCart(itemId) {
  const item = menuItems.find((entry) => entry.id === Number(itemId));
  if (!item) return;
  const existing = cart.find((entry) => entry.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
}

function changeQty(itemId, action) {
  const existing = cart.find((entry) => entry.id === Number(itemId));
  if (!existing) return;
  if (action === 'increase') existing.qty += 1;
  if (action === 'decrease') existing.qty -= 1;
  if (existing.qty <= 0) cart = cart.filter((entry) => entry.id !== Number(itemId));
  renderCart();
}

function renderEmployeeOrders() {
  if (orders.length === 0) {
    employeeOrders.innerHTML = '<p class="desc">No orders yet.</p>';
    return;
  }

  employeeOrders.innerHTML = orders.map((order) => `
    <div class="order-card">
      <strong>${order.customerName}</strong>
      <p class="desc">${order.address} • ${order.phone}</p>
      <div class="desc">Payment: ${order.paymentMethod}</div>
      <div class="desc">Items: ${order.items.map((item) => `${item.name} x${item.qty}`).join(', ')}</div>
      <strong>Total: $${order.total.toFixed(2)}</strong>
    </div>
  `).join('');
}

menuGrid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (button) addToCart(button.dataset.id);
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (button) changeQty(button.dataset.id, button.dataset.action);
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (cart.length === 0) {
    checkoutMessage.textContent = 'Add items to your cart before checkout.';
    return;
  }

  const subtotal = cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
  const total = subtotal + 3.5;
  const order = {
    customerName: document.getElementById('customerName').value.trim(),
    address: document.getElementById('customerAddress').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    paymentMethod: document.getElementById('paymentMethod').value,
    items: cart.map((entry) => ({ name: entry.name, qty: entry.qty })),
    total
  };

  orders.push(order);
  renderEmployeeOrders();
  checkoutMessage.textContent = 'Order placed successfully!';
  checkoutForm.reset();
  cart = [];
  renderCart();
});

employeeToggle.addEventListener('click', () => employeePanel.classList.toggle('hidden'));
closeEmployee.addEventListener('click', () => employeePanel.classList.add('hidden'));

renderMenu();
renderCart();
renderEmployeeOrders();
