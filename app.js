// Food Data (Mock Database)
const menuItems = [
    { id: 1, name: "Margherita Pizza", category: "pizza", type: "veg", price: 299, rating: 4.5, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80", desc: "Classic delight with 100% real mozzarella cheese and fresh basil." },
    { id: 2, name: "Pepperoni Pizza", category: "pizza", type: "nonveg", price: 449, rating: 4.8, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80", desc: "Topped with spicy pepperoni, cheese, and Italian herbs." },
    { id: 3, name: "Veggie Supreme Pizza", category: "pizza", type: "veg", price: 399, rating: 4.6, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80", desc: "Loaded with fresh vegetables, black olives, and mushrooms." },
    { id: 4, name: "Aloo Tikki Burger", category: "burger", type: "veg", price: 99, rating: 4.2, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", desc: "Crispy potato patty with fresh veggies and creamy mayo." },
    { id: 5, name: "Chicken Zinger Burger", category: "burger", type: "nonveg", price: 199, rating: 4.7, image: "https://images.unsplash.com/photo-1594212688094-1a94119d690a?w=600&q=80", desc: "Signature crispy chicken breast with fresh lettuce." },
    { id: 6, name: "Double Cheese Burger", category: "burger", type: "nonveg", price: 249, rating: 4.9, image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80", desc: "Double juicy beef patty loaded with melting cheddar cheese." },
    { id: 7, name: "Paneer Butter Masala", category: "indian", type: "veg", price: 249, rating: 4.6, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80", desc: "Cottage cheese in rich and creamy tomato gravy." },
    { id: 8, name: "Chicken Biryani", category: "indian", type: "nonveg", price: 349, rating: 4.9, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80", desc: "Aromatic basmati rice cooked with tender, spiced chicken." },
    { id: 9, name: "Dal Makhani", category: "indian", type: "veg", price: 210, rating: 4.5, image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80", desc: "Slow-cooked black lentils with butter and fresh cream." },
    { id: 10, name: "Hakka Noodles", category: "chinese", type: "veg", price: 180, rating: 4.4, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=80", desc: "Wok-tossed noodles with crunchy vegetables and soy sauce." },
    { id: 11, name: "Chicken Dumplings", category: "chinese", type: "nonveg", price: 220, rating: 4.7, image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&q=80", desc: "Steamed dim sums stuffed with minced chicken and herbs." },
    { id: 12, name: "Mexican Tacos", category: "mexican", type: "veg", price: 199, rating: 4.6, image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80", desc: "Crispy taco shells filled with spicy beans, salsa, and cheese." },
    { id: 13, name: "Chicken Burrito", category: "mexican", type: "nonveg", price: 279, rating: 4.8, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&q=80", desc: "Large tortilla wrap packed with rice, grilled chicken, and guacamole." },
    { id: 14, name: "Quinoa Salad Bowl", category: "healthy", type: "veg", price: 250, rating: 4.5, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80", desc: "Nutritious quinoa mixed with fresh greens and balsamic dressing." },
    { id: 15, name: "Choco Lava Cake", category: "dessert", type: "veg", price: 129, rating: 4.8, image: "https://images.unsplash.com/photo-1578985545062-69928b1ea9d0?w=600&q=80", desc: "Warm chocolate cake with a gooey, melted center." },
    { id: 16, name: "Berry Ice Cream", category: "dessert", type: "veg", price: 149, rating: 4.5, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80", desc: "Creamy vanilla ice cream topped with mixed berries." },
    { id: 17, name: "Cold Coffee", category: "beverage", type: "veg", price: 110, rating: 4.3, image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80", desc: "Chilled blended coffee with vanilla ice cream and chocolate syrup." },
    { id: 18, name: "Virgin Mojito", category: "beverage", type: "veg", price: 99, rating: 4.4, image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80", desc: "Refreshing mocktail with fresh mint, lime juice, and soda." }
];

// Categories
const categories = [
    { name: "Pizza", icon: "🍕", filter: "pizza" },
    { name: "Burger", icon: "🍔", filter: "burger" },
    { name: "Indian", icon: "🍛", filter: "indian" },
    { name: "Chinese", icon: "🍜", filter: "chinese" },
    { name: "Mexican", icon: "🌮", filter: "mexican" },
    { name: "Healthy", icon: "🥗", filter: "healthy" },
    { name: "Dessert", icon: "🍰", filter: "dessert" },
    { name: "Beverage", icon: "🍹", filter: "beverage" }
];

// State
let cart = JSON.parse(localStorage.getItem('flavordash_cart')) || [];
let currentFilter = 'all';
let isVegOnly = false;
let currentSort = 'default';
let searchQuery = '';

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const cartBadge = document.getElementById('cartBadge');
const cartItemsContainer = document.getElementById('cartItems');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const cartTaxEl = document.getElementById('cartTax');
const cartTotalEl = document.getElementById('cartTotal');
const checkoutTotalAmount = document.getElementById('checkoutTotalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartDrawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('overlay');
const toastContainer = document.getElementById('toastContainer');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    renderCategories();
    renderMenu();
    updateCartUI();
    setupEventListeners();
});

function setupEventListeners() {
    // Theme Toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Cart Drawer Toggle
    document.getElementById('cartOpenBtn').addEventListener('click', openCart);
    document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);

    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderMenu();
        });
    });

    document.getElementById('vegToggle').addEventListener('change', (e) => {
        isVegOnly = e.target.checked;
        renderMenu();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderMenu();
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderMenu();
        if(searchQuery.length > 0) {
            // Scroll to menu section when typing if not already there
            const menuSection = document.getElementById('menu');
            const rect = menuSection.getBoundingClientRect();
            if(rect.top > window.innerHeight || rect.bottom < 0) {
                menuSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });

    // Checkout Modal
    checkoutBtn.addEventListener('click', openCheckout);
    document.getElementById('closeCheckoutBtn').addEventListener('click', closeCheckout);
    document.getElementById('checkoutForm').addEventListener('submit', handleCheckout);
}

// Rendering Functions
function renderCategories() {
    const carousel = document.querySelector('.category-carousel');
    carousel.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="setFilter('${cat.filter}')">
            <div style="font-size: 3rem;">${cat.icon}</div>
            <span>${cat.name}</span>
        </div>
    `).join('');
}

function setFilter(filter) {
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === filter);
    });
    currentFilter = filter;
    renderMenu();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

function renderMenu() {
    let filteredMenu = menuItems.filter(item => {
        const matchFilter = currentFilter === 'all' || item.category === currentFilter;
        const matchVeg = !isVegOnly || item.type === 'veg';
        const matchSearch = item.name.toLowerCase().includes(searchQuery) || item.desc.toLowerCase().includes(searchQuery);
        return matchFilter && matchVeg && matchSearch;
    });

    if (currentSort === 'price-low') filteredMenu.sort((a, b) => a.price - b.price);
    else if (currentSort === 'price-high') filteredMenu.sort((a, b) => b.price - a.price);
    else if (currentSort === 'rating') filteredMenu.sort((a, b) => b.rating - a.rating);

    if (filteredMenu.length === 0) {
        menuGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color: var(--text-muted);">No dishes found matching your criteria.</div>`;
        return;
    }

    menuGrid.innerHTML = filteredMenu.map(item => {
        const inCart = cart.find(c => c.id === item.id);
        const vegIcon = item.type === 'veg' ? '<i class="fa-solid fa-seedling veg-icon"></i> Veg' : '<i class="fa-solid fa-drumstick-bite nonveg-icon"></i> Non-Veg';
        
        let actionBtn = `<button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>`;
        if (inCart) {
            actionBtn = `
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                    <span class="qty-count">${inCart.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
            `;
        }

        return `
            <div class="food-card">
                <div class="food-badge">${vegIcon}</div>
                <img src="${item.image}" alt="${item.name}" class="food-img" loading="lazy">
                <div class="food-details">
                    <div class="food-header">
                        <h3 class="food-title">${item.name}</h3>
                        <span class="food-rating"><i class="fa-solid fa-star" style="font-size:0.8rem"></i> ${item.rating}</span>
                    </div>
                    <p class="food-desc">${item.desc}</p>
                    <div class="food-footer">
                        <span class="food-price">₹${item.price}</span>
                        ${actionBtn}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Cart Logic
function addToCart(id) {
    const item = menuItems.find(m => m.id === id);
    if (item) {
        cart.push({ ...item, qty: 1 });
        saveCart();
        renderMenu();
        updateCartUI();
        showToast(`${item.name} added to cart!`);
    }
}

function updateQty(id, change) {
    const itemIndex = cart.findIndex(c => c.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].qty += change;
        if (cart[itemIndex].qty <= 0) {
            cart.splice(itemIndex, 1);
            showToast(`Item removed from cart`);
        }
        saveCart();
        renderMenu();
        updateCartUI();
    }
}

function saveCart() {
    localStorage.setItem('flavordash_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalQty;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="empty-cart-msg">Your cart is empty.</div>`;
        cartSubtotalEl.textContent = '₹0';
        cartTaxEl.textContent = '₹0';
        cartTotalEl.textContent = '₹0';
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">₹${item.price}</div>
                <div class="cart-item-controls">
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span class="qty-count">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                    <span style="font-weight:600">₹${item.price * item.qty}</span>
                </div>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = Math.round(subtotal * 0.05); // 5% GST
    const total = subtotal + tax + 40; // 40 is delivery fee

    cartSubtotalEl.textContent = `₹${subtotal}`;
    cartTaxEl.textContent = `₹${tax}`;
    cartTotalEl.textContent = `₹${total}`;
    checkoutTotalAmount.textContent = total;
}

// UI Utilities
function openCart() {
    cartDrawer.classList.add('open');
    overlay.classList.add('show');
}
function closeCart() {
    cartDrawer.classList.remove('open');
    overlay.classList.remove('show');
}
function openCheckout() {
    closeCart();
    document.getElementById('checkoutModal').classList.add('show');
    overlay.classList.add('show');
}
function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('show');
    overlay.classList.remove('show');
}

function handleCheckout(e) {
    e.preventDefault();
    closeCheckout();
    cart = [];
    saveCart();
    updateCartUI();
    renderMenu();
    
    // Confetti and Success message
    showToast("🎉 Order placed successfully! Food is on the way.", true);
}

function showToast(message, isSuccess = false) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid ${isSuccess ? 'fa-circle-check' : 'fa-bell'}" style="color:var(--primary-color)"></i> ${message}`;
    toastContainer.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('flavordash_theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}
function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('flavordash_theme', 'light');
        document.getElementById('themeToggle').innerHTML = '<i class="fa-regular fa-moon"></i>';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('flavordash_theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '<i class="fa-solid fa-sun"></i>';
    }
}
