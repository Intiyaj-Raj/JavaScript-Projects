// Product data with categories
const products = {
    electronics: [
        {
            id: 1,
            name: "iPhone 13",
            price: 69999,
            image: "image/iphone13.png",
            description: "A15 Bionic chip, Super Retina XDR display"
        },
        {
            id: 2,
            name: "Samsung Galaxy S21",
            price: 54999,
            image: "image/s21.png",
            description: "Exynos 2100, 108MP camera system"
        },
        {
            id: 3,
            name: "Apple Watch Series 10",
            price: 49999,
            image: "image/apple watch.jpeg",
            description: "Apple Watch Magnetic Fast Charger to USB-C Cable (1 m)"
        },
        {
            id: 4,
            name: "BoAt Stone 350 Pro",
            price: 1599,
            image: "image/speaker.png",
            description: "12 HRS Playback, IPX5 & TWS Feature"
        }
    ],
    fashion: [
        {
            id: 5,
            name: "Men's Cotton T-Shirt",
            price: 499,
            image: "image/tshirt.jpg",
            description: "100% cotton, Regular fit"
        },
        {
            id: 6,
            name: "Women's Floral Dress",
            price: 999,
            image: "image/Women's Floral Dress.jpg",
            description: "Floral print, A-line dress"
        },
        {
            id: 7,
            name: "Men's Formal Shoes",
            price: 1499,
            image: "image/Men's Formal Shoes.jpg",
            description: "Genuine leather, Black color"
        }
    ],
    home: [
        {
            id: 8,
            name: "Bedsheet Set",
            price: 899,
            image: "image/Bedsheet Set.webp",
            description: "100% Cotton, Double bed size"
        }
    ],
    beauty: [
        {
            id: 9,
            name: "Face Serum",
            price: 599,
            image: "image/Face Serum.png",
            description: "Vitamin C enriched, 30ml"
        },
        {
            id: 10,
            name: "Lakmé Peach Milk VIT E Moisturise-Riser",
            price: 267,
            image: "image/lakeme.png",
            description: "Peach Milk VIT E Moisturise-Riser, 200ml"
        },
        {
            id: 11,
            name: "USTRAA Hair Cream for Men",
            price: 245,
            image: "image/ustraa.png",
            description: " Use with Light Hold - Style & Nourishment Hair Cream  (100 g)"
        },
        {
            id: 12,
            name: "deconstruct Sunscreen ",
            price: 330,
            image: "image/deconstruct.png",
            description: "SPF 50 PA+++| For men & Women |  (50 g)"
        },
    ]
};

// Cart data
let cart = [];
let currentCategory = 'all';

// DOM Elements
const productsContainer = document.getElementById('products');
const loginBtn = document.getElementById('loginBtn');
const cartBtn = document.getElementById('cartBtn');
const loginModal = document.getElementById('loginModal');
const cartModal = document.getElementById('cartModal');
const closeBtns = document.getElementsByClassName('close');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const loginForm = document.getElementById('loginForm');
const categoryTitle = document.getElementById('category-title');
const categoryBtns = document.querySelectorAll('.category-btn');

// Display products based on category
function displayProducts(category = 'all') {
    let productsToShow = [];
    if (category === 'all') {
        productsToShow = Object.values(products).flat();
    } else {
        productsToShow = products[category] || [];
    }

    categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1) + ' Products';

    productsContainer.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">₹${product.price}</p>
            <p class="description">${product.description}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// Category button click handler
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        currentCategory = category;

        // Update active button
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        displayProducts(category);
    });
});

// Add to cart function
function addToCart(productId) {
    const product = Object.values(products)
        .flat()
        .find(p => p.id === productId);

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    alert('Product added to cart!');
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Display cart items
function displayCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>Quantity: ${item.quantity}</p>
            </div>
            <div>
                <p>₹${item.price * item.quantity}</p>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    cartTotal.textContent = total;
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCartItems();
}

// Modal functionality
loginBtn.onclick = () => loginModal.style.display = "block";
cartBtn.onclick = () => {
    cartModal.style.display = "block";
    displayCartItems();
};

// Close modal functionality
Array.from(closeBtns).forEach(btn => {
    btn.onclick = function () {
        loginModal.style.display = "none";
        cartModal.style.display = "none";
    }
});

window.onclick = function (event) {
    if (event.target == loginModal) {
        loginModal.style.display = "none";
    }
    if (event.target == cartModal) {
        cartModal.style.display = "none";
    }
}

// Login form submission
loginForm.onsubmit = function (e) {
    e.preventDefault();
    alert('Login successful!');
    loginModal.style.display = "none";
}

// Initialize the page
displayProducts();
updateCartCount();