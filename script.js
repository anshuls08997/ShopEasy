// Sample data for products
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        description: "High-quality wireless headphones with noise cancellation and up to 20 hours of battery life.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 15
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        description: "Feature-rich smartwatch with heart rate monitoring, GPS, and smartphone notifications.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 10
    },
    {
        id: 3,
        name: "Smartphone",
        price: 699.99,
        description: "Latest smartphone with high-resolution camera, powerful processor, and all-day battery life.",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 8
    },
    {
        id: 4,
        name: "Laptop",
        price: 1299.99,
        description: "Powerful laptop with fast processor, ample storage, and high-resolution display.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 5
    },
    {
        id: 5,
        name: "Digital Camera",
        price: 549.99,
        description: "Professional digital camera with 4K video recording and interchangeable lenses.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 7
    },
    {
        id: 6,
        name: "Gaming Console",
        price: 499.99,
        description: "Next-generation gaming console with immersive graphics and exclusive titles.",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
        stock: 12
    }
];

// Sample data for orders
const orders = [
    {
        id: 1001,
        date: "2023-06-15",
        status: "Delivered",
        total: 299.98,
        products: [
            { id: 1, name: "Wireless Headphones", price: 99.99, quantity: 1, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" },
            { id: 2, name: "Smart Watch", price: 199.99, quantity: 1, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" }
        ]
    },
    {
        id: 1002,
        date: "2023-06-20",
        status: "Pending",
        total: 699.99,
        products: [
            { id: 3, name: "Smartphone", price: 699.99, quantity: 1, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" }
        ]
    }
];

// Current user state
let currentUser = null;
let isAdmin = false;
let cart = [];
let currentPage = "login-page";

// DOM elements
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const adminNavLinks = document.querySelectorAll('.admin-nav-link');
const adminSections = document.querySelectorAll('.admin-section');
const logoutBtn = document.getElementById('logout-btn');
const loginForm = document.getElementById('login-form');
const productsGrid = document.getElementById('products-grid');
const cartContainer = document.getElementById('cart-container');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const ordersContainer = document.getElementById('orders-container');
const productDetail = document.getElementById('product-detail');
const orderDetail = document.getElementById('order-detail');
const checkoutBtn = document.getElementById('checkout-btn');

// Initialize the application
function init() {
    // Load products
    renderProducts();
    
    // Load orders
    renderOrders();
    
    // Update cart count
    updateCartCount();
    
    // Event listeners
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    checkoutBtn.addEventListener('click', handleCheckout);
    
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
        });
    });
    
    // Admin navigation
    adminNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = e.target.getAttribute('data-page');
            showPage(page);
        });
    });
}

// Show specific page
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    document.getElementById(pageId).classList.add('active');
    currentPage = pageId;
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const adminLogin = document.getElementById('admin-login').checked;
    
    // Simple validation - in a real app, this would call an API
    if (username && password) {
        currentUser = username;
        isAdmin = adminLogin;
        
        // Show/hide admin links based on login
        adminNavLinks.forEach(link => {
            link.style.display = isAdmin ? 'block' : 'none';
        });
        
        // Show logout button
        logoutBtn.style.display = 'block';
        
        // Show products page
        showPage('products-page');
    }
}

// Handle logout
function handleLogout() {
    currentUser = null;
    isAdmin = false;
    
    // Hide admin links
    adminNavLinks.forEach(link => {
        link.style.display = 'none';
    });
    
    // Hide logout button
    logoutBtn.style.display = 'none';
    
    // Show login page
    showPage('login-page');
}

// Render products
function renderProducts() {
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="product-stock">${product.stock} in stock</p>
                <div class="product-actions">
                    <button class="btn-secondary view-product" data-id="${product.id}">View Details</button>
                    <button class="btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Add event listeners to product buttons
    document.querySelectorAll('.view-product').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            showProductDetail(productId);
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Show product detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        productDetail.innerHTML = `
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <h2>${product.name}</h2>
                <p class="product-detail-price">$${product.price.toFixed(2)}</p>
                <p class="product-detail-description">${product.description}</p>
                <p class="product-stock">${product.stock} in stock</p>
                
                <div class="quantity-selector">
                    <button class="decrease-quantity">-</button>
                    <input type="number" id="product-quantity" value="1" min="1" max="${product.stock}">
                    <button class="increase-quantity">+</button>
                </div>
                
                <button class="btn-primary add-to-cart-detail" data-id="${product.id}">Add to Cart</button>
                <button class="btn-secondary back-to-products">Back to Products</button>
            </div>
        `;
        
        // Event listeners for quantity selector
        const quantityInput = document.getElementById('product-quantity');
        
        document.querySelector('.decrease-quantity').addEventListener('click', () => {
            if (quantityInput.value > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
            }
        });
        
        document.querySelector('.increase-quantity').addEventListener('click', () => {
            if (quantityInput.value < product.stock) {
                quantityInput.value = parseInt(quantityInput.value) + 1;
            }
        });
        
        // Add to cart from detail page
        document.querySelector('.add-to-cart-detail').addEventListener('click', () => {
            const quantity = parseInt(quantityInput.value);
            addToCart(productId, quantity);
        });
        
        // Back to products
        document.querySelector('.back-to-products').addEventListener('click', () => {
            showPage('products-page');
        });
        
        showPage('product-detail-page');
    }
}

// Add to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    
    if (product) {
        // Check if product is already in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            // Update quantity if already in cart
            if (existingItem.quantity + quantity <= product.stock) {
                existingItem.quantity += quantity;
            } else {
                alert(`Cannot add more than available stock. Only ${product.stock} available.`);
                return;
            }
        } else {
            // Add new item to cart
            if (quantity <= product.stock) {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            } else {
                alert(`Cannot add more than available stock. Only ${product.stock} available.`);
                return;
            }
        }
        
        updateCartCount();
        alert('Product added to cart!');
    }
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart
function renderCart() {
    cartContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">$${item.price.toFixed(2)} each</p>
                <div class="cart-item-actions">
                    <button class="btn-secondary decrease-quantity" data-id="${item.id}">-</button>
                    <span>Quantity: ${item.quantity}</span>
                    <button class="btn-secondary increase-quantity" data-id="${item.id}">+</button>
                    <button class="btn-danger remove-from-cart" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
        
        cartContainer.appendChild(cartItem);
    });
    
    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
    
    // Add event listeners to cart buttons
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateCartItemQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            updateCartItemQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.remove-from-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (item && product) {
        if (item.quantity + change <= 0) {
            removeFromCart(productId);
        } else if (item.quantity + change <= product.stock) {
            item.quantity += change;
            renderCart();
            updateCartCount();
        } else {
            alert(`Cannot add more than available stock. Only ${product.stock} available.`);
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCart();
    updateCartCount();
}

// Handle checkout
function handleCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Create a new order
    const newOrder = {
        id: generateOrderId(),
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        products: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image
        }))
    };
    
    // Add to orders
    orders.unshift(newOrder);
    
    // Update product stock
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            product.stock -= item.quantity;
        }
    });
    
    // Clear cart
    cart = [];
    updateCartCount();
    
    // Show success message
    alert(`Order placed successfully! Your order ID is ${newOrder.id}`);
    
    // Render updated orders
    renderOrders();
    
    // Show orders page
    showPage('orders-page');
}

// Generate a random order ID
function generateOrderId() {
    return Math.floor(1000 + Math.random() * 9000);
}

// Render orders
function renderOrders() {
    ordersContainer.innerHTML = '';
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = '<p>You have no orders yet.</p>';
        return;
    }
    
    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        orderCard.innerHTML = `
            <div class="order-header">
                <span class="order-id">Order #${order.id}</span>
                <span class="order-date">${order.date}</span>
            </div>
            <div class="order-status ${order.status.toLowerCase()}">
                ${order.status}
            </div>
            <p>${order.products.length} product(s)</p>
            <div class="order-total">Total: $${order.total.toFixed(2)}</div>
        `;
        
        orderCard.addEventListener('click', () => {
            showOrderDetail(order.id);
        });
        
        ordersContainer.appendChild(orderCard);
    });
}

// Show order detail
function showOrderDetail(orderId) {
    const order = orders.find(o => o.id === orderId);
    
    if (order) {
        orderDetail.innerHTML = `
            <div class="order-detail-header">
                <h2>Order #${order.id}</h2>
                <p>Date: ${order.date}</p>
                <div class="order-status ${order.status.toLowerCase()}">
                    ${order.status}
                </div>
            </div>
            
            <div class="order-detail-products">
                <h3>Products</h3>
                ${order.products.map(product => `
                    <div class="order-detail-product">
                        <div class="order-detail-product-image">
                            <img src="${product.image}" alt="${product.name}">
                        </div>
                        <div class="order-detail-product-info">
                            <h4>${product.name}</h4>
                            <p>Price: $${product.price.toFixed(2)}</p>
                            <p>Quantity: ${product.quantity}</p>
                            <p>Subtotal: $${(product.price * product.quantity).toFixed(2)}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="order-detail-summary">
                <h3>Total: $${order.total.toFixed(2)}</h3>
            </div>
            
            <button class="btn-secondary back-to-orders">Back to Orders</button>
        `;
        
        // Back to orders
        document.querySelector('.back-to-orders').addEventListener('click', () => {
            showPage('orders-page');
        });
        
        showPage('order-detail-page');
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);