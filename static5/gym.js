// Product data
const products = [
   {
        id: 1,
        name: "Premium Protein Powder",
        price: 49.99,
        image: "./image5/p1.jfif",
        category: "Supplements",
        rating: 4.5,
        isNew: false
    },
    {
        id: 2,
        name: "Adjustable Dumbbell Set",
        price: 299.99,
        image: "./image5/p3.jfif",
        category: "Strength Training",
        rating: 5,
        isNew: true
    },
    {
        id: 3,
        name: "Yoga Mat Premium",
        price: 34.99,
        image: "./image5/p4.jfif",
        category: "Accessories",
        rating: 4,
        isNew: true
    },
    {
        id: 4,
        name: "Fitness Tracker Watch",
        price: 89.99,
        image: "./image5/p1.avif",
        category: "Electronics",
        rating: 4.5,
        isNew: false
    },
    {
        id: 5,
        name: "Resistance Bands Set",
        price: 24.99,
        image: "./image5/p5.jfif",
        category: "Strength Training",
        rating: 4,
        isNew: true
    },
    {
        id: 6,
        name: "Pre-Workout Supplement",
        price: 39.99,
        image: "./image5/p2.jfif",
        category: "Supplements",
        rating: 4.5,
        isNew: false
    },
    {
        id: 7,
        name: "Gym Air Bike",
        price: 24.99,
        image: "./image5/p8.jfif",
        category: "Strength Training",
        rating: 4,
        isNew: true
    },
    {
        id: 8,
        name: "Home Gym Set",
        price: 39.99,
        image: "./image5/p6.jpg",
        category: "Supplements",
        rating: 4.5,
        isNew: false
    }
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem("cart")) || []; // load from localStorage

const cartCount = document.querySelector('.cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const emptyCartMessage = document.getElementById('empty-cart-message');
const checkoutBtn = document.getElementById('checkout-btn');
const cartTotal = document.querySelector('.cart-total');
const searchInput = document.getElementById('search-input'); // search box (HTML me banana hoga)

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    setupScrollAnimations();
    // setupSearch();
});

// Render products to the page
function renderProducts(filteredProducts = products) {
    const productsContainer = document.getElementById('products-container');
    const newProductsContainer = document.getElementById('new-products-container');
    
    // Clear existing content
    productsContainer.innerHTML = '';
    newProductsContainer.innerHTML = '';
    
    // Filter new products
    const newProducts = filteredProducts.filter(product => product.isNew);
    const regularProducts = filteredProducts.filter(product => !product.isNew);
    
    // Render regular products
    regularProducts.forEach(product => {
        productsContainer.innerHTML += createProductCard(product);
    });
    
    // Render new products
    newProducts.forEach(product => {
        newProductsContainer.innerHTML += createProductCard(product);
    });
    
    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.btn-add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Create product card HTML
function createProductCard(product) {
    const stars = generateStarRating(product.rating);
    
    return `
        <div class="col-md-4 col-lg-3 col-sm-6">
            <div class="product-card fade-in">
                <div class="product-img" style="background-image: url('${product.image}')"></div>
                <div class="product-body">
                    <h5 class="product-title">${product.name}</h5>
                    <div class="product-rating mb-2">
                        ${stars}
                    </div>
                    <div class="d-lg-flex d-md-flex d-sm-block g-sm-2 justify-content-between align-items-center">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <button class="btn-add-to-cart" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Generate star rating HTML
function generateStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showAddedToCartMessage(product.name);
}

// Update cart count in header
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (totalItems > 0) {
        cartCount.classList.add('pulse');
        setTimeout(() => {
            cartCount.classList.remove('pulse');
        }, 1000);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Show "added to cart" message
function showAddedToCartMessage(productName) {
    const toast = document.createElement('div');
    toast.className = 'position-fixed bottom-0 end-0 p-3';
    toast.style.zIndex = '11';
    
    toast.innerHTML = `
        <div id="liveToast" class="toast show" role="alert">
            <div class="toast-header" style="background: var(--darker); color: var(--light);">
                <i class="fas fa-shopping-cart text-primary me-2"></i>
                <strong class="me-auto">Added to Cart</strong>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body" style="background: var(--primary); color: var(--light);">
                ${productName} has been added to your cart.
            </div>
        </div>
    `;
    
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// Setup scroll animations
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(element => observer.observe(element));
}

// Update cart modal when opened
document.getElementById('cartModal').addEventListener('show.bs.modal', function() {
    updateCartModal();
});

// Update cart modal content
function updateCartModal() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMessage.classList.remove('d-none');
        checkoutBtn.classList.add('d-none');
        cartTotal.classList.add('d-none');
        return;
    }
    
    emptyCartMessage.classList.add('d-none');
    checkoutBtn.classList.remove('d-none');
    cartTotal.classList.remove('d-none');
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h6 class="cart-item-title">${item.name}</h6>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    cartTotalPrice.textContent = total.toFixed(2);
    
    // Event listeners
    document.querySelectorAll('.decrease-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(productId, -1);
        });
    });
    
    document.querySelectorAll('.increase-quantity').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            updateCartItemQuantity(productId, 1);
        });
    });
    
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const newQuantity = parseInt(this.value);
            
            if (newQuantity < 1) {
                this.value = 1;
                updateCartItemQuantity(productId, 0, 1);
            } else {
                updateCartItemQuantity(productId, 0, newQuantity);
            }
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            removeFromCart(productId);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(productId, change, newQuantity = null) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity !== null) {
            item.quantity = newQuantity;
        } else {
            item.quantity += change;
        }
        if (item.quantity < 1) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartModal();
            updateCartCount();
        }
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartModal();
    updateCartCount();
}

// Checkout functionality
checkoutBtn.addEventListener('click', function() {
    if (cart.length > 0) {
        alert('Thank you for your purchase! Your order total is $' + cartTotalPrice.textContent);
        cart = [];
        saveCart();
        updateCartModal();
        updateCartCount();
        
        const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
        modal.hide();
    }
});

// Setup Search
// Search button functionality
const searchBtn = document.querySelector('.input-group button');
if (searchBtn) {
  searchBtn.addEventListener('click', function () {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
    renderProducts(filtered);
  });
}

