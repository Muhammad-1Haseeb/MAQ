// Sample product data (replace with assets/data/products.json when ready)
const products = [
    { id: 1, name: "Men's Leather Jacket", price: 99.99, category: "men", image: "assets/images/products/mens-jacket.jpg", colors: ["Black", "Brown"], sizes: ["S", "M", "L"] },
    { id: 2, name: "Women's Designer Dress", price: 129.99, category: "women", image: "assets/images/products/womens-dress.jpg", colors: ["Red", "Blue"], sizes: ["XS", "S", "M"] },
    { id: 3, name: "Kids' Sneakers", price: 49.99, category: "kids", image: "assets/images/products/kids-sneakers.jpg", colors: ["White", "Black"], sizes: ["10", "11", "12"] },
    // Add more when images are ready
];

// Cart and Wishlist arrays
let cart = [];
let wishlist = [];

// DOM Elements
const searchBtn = document.querySelector('.search-btn');
const searchBar = document.querySelector('.search-bar');
const searchInput = document.querySelector('.search-input');
const searchResults = document.querySelector('.search-results');
const cartBtn = document.querySelector('.cart-btn');
const cartPanel = document.querySelector('.cart-panel');
const wishlistBtn = document.querySelector('.wishlist-btn');
const wishlistPanel = document.querySelector('.wishlist-panel');
const wishlistContent = document.querySelector('.wishlist-content');
const closeCart = document.querySelector('.close-cart');
const closeWishlist = document.querySelector('.close-wishlist');
const productModal = document.querySelector('.product-modal');
const modalContent = document.querySelector('.modal-content');
const closeModal = document.querySelector('.close-modal');
const hamburger = document.querySelector('.hamburger');
const navbarLinks = document.querySelector('.navbar-links');

// Initialize panels to be hidden on load
document.addEventListener('DOMContentLoaded', () => {
    cartPanel.style.display = 'none';
    wishlistPanel.style.display = 'none';
    searchBar.style.display = 'none';
    productModal.style.display = 'none';
    navbarLinks.classList.remove('active');
    hamburger.classList.remove('active');
});

// Close panels/modal on outside click
document.addEventListener('click', (e) => {
    if (!searchBar.contains(e.target) && !searchBtn.contains(e.target) && searchBar.style.display === 'block') {
        searchBar.classList.add('closing');
        setTimeout(() => {
            searchBar.style.display = 'none';
            searchBar.classList.remove('closing');
        }, 400);
    }
    if (!cartPanel.contains(e.target) && !cartBtn.contains(e.target) && cartPanel.style.display === 'block') {
        cartPanel.classList.add('closing');
        setTimeout(() => {
            cartPanel.style.display = 'none';
            cartPanel.classList.remove('closing');
        }, 400);
    }
    if (!wishlistPanel.contains(e.target) && !wishlistBtn.contains(e.target) && wishlistPanel.style.display === 'block') {
        wishlistPanel.classList.add('closing');
        setTimeout(() => {
            wishlistPanel.style.display = 'none';
            wishlistPanel.classList.remove('closing');
        }, 400);
    }
    if (!modalContent.contains(e.target) && !searchResults.contains(e.target) && productModal.style.display === 'flex') {
        productModal.classList.add('closing');
        modalContent.classList.add('closing');
        setTimeout(() => {
            productModal.style.display = 'none';
            productModal.classList.remove('closing');
            modalContent.classList.remove('closing');
        }, 400);
    }
});

// Toggle Hamburger Menu
hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    navbarLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    if (!navbarLinks.classList.contains('active')) {
        navbarLinks.classList.add('closing');
        setTimeout(() => {
            navbarLinks.classList.remove('closing');
        }, 400);
    }
});

// Toggle Search Bar
searchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchBar.style.display = searchBar.style.display === 'block' ? 'none' : 'block';
    if (searchBar.style.display === 'block') {
        searchInput.focus();
        searchBar.classList.remove('closing');
    } else {
        searchBar.classList.add('closing');
        setTimeout(() => searchBar.classList.remove('closing'), 400);
    }
});

// Search Functionality
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    searchResults.innerHTML = '';
    if (query) {
        const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        filtered.forEach(product => {
            const resultItem = document.createElement('div');
            resultItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                <div>
                    <p style="font-weight: 600;">${product.name}</p>
                    <p>$${product.price.toFixed(2)}</p>
                </div>
            `;
            resultItem.addEventListener('click', () => showProductModal(product));
            searchResults.appendChild(resultItem);
        });
    }
});

// Toggle Cart Panel
cartBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cartPanel.style.display = cartPanel.style.display === 'block' ? 'none' : 'block';
    if (cartPanel.style.display === 'block') {
        cartPanel.classList.remove('closing');
        updateCart();
    } else {
        cartPanel.classList.add('closing');
        setTimeout(() => cartPanel.classList.remove('closing'), 400);
    }
});

// Toggle Wishlist Panel
wishlistBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    wishlistPanel.style.display = wishlistPanel.style.display === 'block' ? 'none' : 'block';
    if (wishlistPanel.style.display === 'block') {
        wishlistPanel.classList.remove('closing');
        updateWishlist();
    } else {
        wishlistPanel.classList.add('closing');
        setTimeout(() => wishlistPanel.classList.remove('closing'), 400);
    }
});

// Close Panels
closeCart.addEventListener('click', () => {
    cartPanel.classList.add('closing');
    setTimeout(() => {
        cartPanel.style.display = 'none';
        cartPanel.classList.remove('closing');
    }, 400);
});

closeWishlist.addEventListener('click', () => {
    wishlistPanel.classList.add('closing');
    setTimeout(() => {
        wishlistPanel.style.display = 'none';
        wishlistPanel.classList.remove('closing');
    }, 400);
});

closeModal.addEventListener('click', () => {
    productModal.classList.add('closing');
    modalContent.classList.add('closing');
    setTimeout(() => {
        productModal.style.display = 'none';
        productModal.classList.remove('closing');
        modalContent.classList.remove('closing');
    }, 400);
});

// Update Cart
function updateCart() {
    cartContent.innerHTML = cart.length ? '' : '<p class="empty-cart">Your cart is empty.</p>';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.style = 'display: flex; gap: 10px; margin-bottom: 15px; align-items: center;';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <div style="flex: 1;">
                <p style="font-weight: 600;">${item.name}</p>
                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                <div style="display: flex; gap: 10px; margin-top: 5px;">
                    <button onclick="updateQuantity(${item.id}, 1)" style="background: #90EE90; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">+</button>
                    <button onclick="updateQuantity(${item.id}, -1)" style="background: #90EE90; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">-</button>
                </div>
            </div>
        `;
        cartContent.appendChild(cartItem);
    });
    cartTotal.textContent = total.toFixed(2);
    document.querySelector('.cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Update Wishlist
function updateWishlist() {
    wishlistContent.innerHTML = wishlist.length ? '' : '<p class="empty-wishlist">Your wishlist is empty.</p>';
    wishlist.forEach(item => {
        const wishlistItem = document.createElement('div');
        wishlistItem.style = 'display: flex; gap: 10px; margin-bottom: 15px; align-items: center;';
        wishlistItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <p style="font-weight: 600;">${item.name}</p>
        `;
        wishlistContent.appendChild(wishlistItem);
    });
    document.querySelector('.wishlist-count').textContent = wishlist.length;
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCart();
    }
}

function showProductModal(product) {
    modalContent.innerHTML = `
        <button class="close-modal">×</button>
        <div class="modal-main">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; max-height: 350px; object-fit: cover; border-radius: 10px;">
            <h3 style="font-size: 1.5rem; margin: 15px 0;">${product.name}</h3>
            <p style="font-size: 1.2rem; color: #D4AF37;">$${product.price.toFixed(2)}</p>
            <p>Available Colors: ${product.colors.join(', ')}</p>
            <p>Available Sizes: ${product.sizes.join(', ')}</p>
            <div style="display: flex; gap: 10px; margin-top: 15px;">
                <button onclick="addToCart(${product.id})" style="background: #90EE90; color: #1A1A1A; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 600;">Add to Cart</button>
                <button onclick="addToWishlist(${product.id})" style="background: #D4AF37; color: #1A1A1A; border: none; padding: 10px 20px; border-radius: 25px; cursor: pointer; font-weight: 600;">Add to Wishlist</button>
            </div>
        </div>
        <div class="modal-related" style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
            <img src="assets/images/products/product-1.jpg" alt="Related 1" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
            <img src="assets/images/products/product-2.jpg" alt="Related 2" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
            <img src="assets/images/products/product-3.jpg" alt="Related 3" style="width: 100px; height: 100px; object-fit: cover; border-radius: 5px;">
        </div>
    `;
    productModal.style.display = 'flex';
    searchBar.style.display = 'none';
    productModal.classList.remove('closing');
    modalContent.classList.remove('closing');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(i => i.id === productId);
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

// Add to Wishlist
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!wishlist.find(i => i.id === productId)) {
        wishlist.push(product);
        updateWishlist();
    }
}