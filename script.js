
// ==========================================
// SKIN FRESH - PRODUCT SHOWCASE WEBSITE
// 100 BODY CARE AND FACE CARE PRODUCTS
// ==========================================

// PRODUCT DATA - EXACTLY 100 PRODUCTS
const products = [
    { id: 1, name: "Hydrating Facial Cleanser", category: "Face Care", price: 250, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 2, name: "Moisturizing Face Cream", category: "Face Care", price: 350, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 3, name: "Vitamin C Face Serum", category: "Face Care", price: 399, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 4, name: "Daily Body Lotion", category: "Body Care", price: 299, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 5, name: "Refreshing Body Wash", category: "Body Care", price: 220, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 6, name: "Exfoliating Body Scrub", category: "Body Care", price: 280, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 7, name: "Sunscreen SPF 50", category: "Sun Protection", price: 450, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 8, name: "Lip Care Balm", category: "Face Care", price: 120, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 9, name: "Aloe Vera Gel", category: "Body Care", price: 180, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 10, name: "Gentle Facial Toner", category: "Face Care", price: 230, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },

    { id: 11, name: "Rose Water Toner", category: "Face Care", price: 210, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 12, name: "Niacinamide Serum", category: "Face Care", price: 420, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 13, name: "Hyaluronic Acid Serum", category: "Face Care", price: 450, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 14, name: "Brightening Face Wash", category: "Face Care", price: 260, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 15, name: "Gentle Cleansing Foam", category: "Face Care", price: 240, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 16, name: "Overnight Face Mask", category: "Face Care", price: 390, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 17, name: "Clay Facial Mask", category: "Face Care", price: 320, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 18, name: "Charcoal Face Mask", category: "Face Care", price: 299, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 19, name: "Eye Cream", category: "Face Care", price: 380, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 20, name: "Facial Moisturizer", category: "Face Care", price: 330, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },

    { id: 21, name: "Cocoa Butter Lotion", category: "Body Care", price: 280, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 22, name: "Shea Butter Body Cream", category: "Body Care", price: 350, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 23, name: "Lavender Body Lotion", category: "Body Care", price: 290, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 24, name: "Vanilla Body Wash", category: "Body Care", price: 230, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 25, name: "Milk Body Scrub", category: "Body Care", price: 310, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 26, name: "Coffee Body Scrub", category: "Body Care", price: 320, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 27, name: "Coconut Body Oil", category: "Body Care", price: 270, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 28, name: "Almond Body Oil", category: "Body Care", price: 300, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 29, name: "Hand Moisturizing Cream", category: "Body Care", price: 150, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 30, name: "Foot Repair Cream", category: "Body Care", price: 190, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },

    { id: 31, name: "Daily Sunscreen SPF 30", category: "Sun Protection", price: 350, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 32, name: "Sunscreen SPF 50+", category: "Sun Protection", price: 480, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 33, name: "Lightweight Sun Gel", category: "Sun Protection", price: 390, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 34, name: "Sun Protection Cream", category: "Sun Protection", price: 420, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 35, name: "After Sun Aloe Lotion", category: "Sun Protection", price: 280, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 36, name: "Daily Sun Stick", category: "Sun Protection", price: 350, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 37, name: "Sun Care Face Mist", category: "Sun Protection", price: 260, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 38, name: "Waterproof Sunscreen", category: "Sun Protection", price: 500, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },
    { id: 39, name: "Daily Sun Lotion", category: "Sun Protection", price: 320, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 40, name: "Sun Protection Spray", category: "Sun Protection", price: 430, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600" },

    { id: 41, name: "Berry Lip Balm", category: "Face Care", price: 120, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 42, name: "Strawberry Lip Balm", category: "Face Care", price: 130, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 43, name: "Honey Lip Treatment", category: "Face Care", price: 160, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 44, name: "Lip Sleeping Mask", category: "Face Care", price: 220, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 45, name: "Tinted Lip Balm", category: "Face Care", price: 180, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 46, name: "Lip Moisture Stick", category: "Face Care", price: 110, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 47, name: "Lip Repair Balm", category: "Face Care", price: 150, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 48, name: "Rose Lip Care", category: "Face Care", price: 140, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 49, name: "Vitamin E Lip Balm", category: "Face Care", price: 130, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },
    { id: 50, name: "Coconut Lip Balm", category: "Face Care", price: 125, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600" },

    { id: 51, name: "Gentle Hand Soap", category: "Body Care", price: 110, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 52, name: "Antibacterial Body Wash", category: "Body Care", price: 210, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 53, name: "Hydrating Shower Gel", category: "Body Care", price: 250, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 54, name: "Floral Shower Cream", category: "Body Care", price: 240, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 55, name: "Refreshing Body Mist", category: "Body Care", price: 280, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 56, name: "Vanilla Body Mist", category: "Body Care", price: 290, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 57, name: "Rose Body Mist", category: "Body Care", price: 290, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 58, name: "Silky Body Lotion", category: "Body Care", price: 310, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 59, name: "Intensive Body Butter", category: "Body Care", price: 380, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 60, name: "Daily Body Moisturizer", category: "Body Care", price: 270, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },

    { id: 61, name: "Makeup Remover Water", category: "Face Care", price: 240, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 62, name: "Micellar Cleansing Water", category: "Face Care", price: 280, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 63, name: "Gentle Makeup Remover", category: "Face Care", price: 260, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 64, name: "Pore Cleansing Gel", category: "Face Care", price: 290, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 65, name: "Acne Care Facial Wash", category: "Face Care", price: 270, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 66, name: "Tea Tree Face Serum", category: "Face Care", price: 340, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 67, name: "Hydrating Face Essence", category: "Face Care", price: 360, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 68, name: "Brightening Face Cream", category: "Face Care", price: 370, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 69, name: "Daily Face Moisturizer", category: "Face Care", price: 320, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 70, name: "Soothing Face Gel", category: "Face Care", price: 280, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },

    { id: 71, name: "Gentle Exfoliating Scrub", category: "Body Care", price: 250, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 72, name: "Sugar Body Scrub", category: "Body Care", price: 290, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 73, name: "Sea Salt Body Scrub", category: "Body Care", price: 310, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 74, name: "Coconut Body Scrub", category: "Body Care", price: 300, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 75, name: "Coffee Body Polish", category: "Body Care", price: 330, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 76, name: "Honey Body Scrub", category: "Body Care", price: 320, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 77, name: "Mild Bath Soap", category: "Body Care", price: 90, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 78, name: "Moisturizing Bath Soap", category: "Body Care", price: 110, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 79, name: "Aloe Bath Soap", category: "Body Care", price: 100, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },
    { id: 80, name: "Milk Bath Soap", category: "Body Care", price: 120, image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?w=600" },

    { id: 81, name: "Hydrating Face Sheet Mask", category: "Face Care", price: 80, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 82, name: "Collagen Sheet Mask", category: "Face Care", price: 95, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 83, name: "Aloe Face Sheet Mask", category: "Face Care", price: 85, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 84, name: "Vitamin C Sheet Mask", category: "Face Care", price: 100, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 85, name: "Green Tea Face Mask", category: "Face Care", price: 90, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 86, name: "Soothing Face Mask", category: "Face Care", price: 85, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 87, name: "Charcoal Sheet Mask", category: "Face Care", price: 95, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 88, name: "Pearl Brightening Mask", category: "Face Care", price: 110, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },
    { id: 89, name: "Hydrating Night Mask", category: "Face Care", price: 350, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 90, name: "Nourishing Face Pack", category: "Face Care", price: 290, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600" },

    { id: 91, name: "Lavender Hand Cream", category: "Body Care", price: 170, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 92, name: "Coconut Hand Cream", category: "Body Care", price: 170, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 93, name: "Rose Hand Cream", category: "Body Care", price: 180, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 94, name: "Nourishing Foot Lotion", category: "Body Care", price: 190, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 95, name: "Refreshing Foot Spray", category: "Body Care", price: 210, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 96, name: "Body Care Gift Set", category: "Body Care", price: 650, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 97, name: "Face Care Gift Set", category: "Face Care", price: 750, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 98, name: "Skin Fresh Essentials Kit", category: "Body Care", price: 599, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" },
    { id: 99, name: "Complete Skincare Set", category: "Face Care", price: 899, image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600" },
    { id: 100, name: "Premium Body Care Set", category: "Body Care", price: 799, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600" }
];

// ==========================================
// VARIABLES
// ==========================================

let cart = [];
let currentProduct = null;

const productContainer = document.getElementById("product-container");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList = products) {
    if (!productContainer) return;

    if (productList.length === 0) {
        productContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4>No products found.</h4>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    productContainer.innerHTML = productList.map(product => `
        <div class="col-6 col-md-4 col-lg-3 mb-4">
            <div class="card product-card h-100 shadow-sm">
                <img
                    src="${product.image}"
                    class="card-img-top product-image"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x600/f1f5f0/42634a?text=Skin+Fresh';"
                >

                <div class="card-body d-flex flex-column text-center">
                    <h6 class="card-title">${product.name}</h6>

                    <p class="text-muted small mb-2">
                        ${product.category}
                    </p>

                    <h5 class="product-price mb-3">
                        ₱${product.price.toLocaleString("en-PH")}
                    </h5>

                    <div class="mt-auto d-grid gap-2">
                        <button
                            class="btn btn-outline-success btn-sm"
                            onclick="viewProduct(${product.id})">
                            View Details
                        </button>

                        <button
                            class="btn btn-success btn-sm"
                            onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join("");
}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

function searchProducts() {
    const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const category = categoryFilter ? categoryFilter.value : "All";

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// ==========================================
// VIEW PRODUCT DETAILS
// ==========================================

function viewProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    currentProduct = product;

    const name = document.getElementById("details-name");
    const image = document.getElementById("details-image");
    const price = document.getElementById("details-price");
    const description = document.getElementById("details-description");
    const category = document.getElementById("details-category");

    if (name) name.textContent = product.name;

    if (image) {
        image.src = product.image;
        image.alt = product.name;
    }

    if (price) {
        price.textContent = `₱${product.price.toLocaleString("en-PH")}`;
    }

    if (description) {
        description.textContent =
            `${product.name} is part of our Skin Fresh ${product.category} collection. Explore our skincare and body care selection.`;
    }

    if (category) category.textContent = product.category;

    const modalElement = document.getElementById("productModal");

    if (modalElement && window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(modalElement).show();
    }
}

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(`${product.name} has been added to your cart!`);
}

// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {
    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="text-center py-4">
                <i class="bi bi-cart fs-1 text-muted"></i>
                <p class="mt-2">Your cart is empty.</p>
            </div>
        `;

        cartTotal.textContent = "₱0.00";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="d-flex align-items-center justify-content-between border-bottom py-3 gap-2">
            <div class="d-flex align-items-center gap-2">
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    width="55"
                    height="55"
                    class="rounded object-fit-cover"
                    onerror="this.onerror=null;this.src='https://placehold.co/100x100?text=Product';"
                >

                <div>
                    <h6 class="mb-1">${item.name}</h6>
                    <small>₱${item.price.toLocaleString("en-PH")} each</small>

                    <div class="mt-1">
                        <button
                            class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span class="mx-2">${item.quantity}</span>

                        <button
                            class="btn btn-sm btn-outline-secondary"
                            onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>
                    </div>
                </div>
            </div>

            <div class="text-end">
                <strong>
                    ₱${(item.price * item.quantity).toLocaleString("en-PH")}
                </strong>

                <br>

                <button
                    class="btn btn-sm btn-link text-danger"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = `₱${total.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    })}`;
}

// ==========================================
// CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// ==========================================
// REMOVE PRODUCT FROM CART
// ==========================================

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// ==========================================
// CHECKOUT - DEMO ONLY
// ==========================================

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    alert(
        `Thank you for choosing Skin Fresh!\n\n` +
        `Your demo order total is ₱${total.toLocaleString("en-PH", {
            minimumFractionDigits: 2
        })}.\n\n` +
        `This is a website prototype. No real payment or order has been placed.`
    );

    cart = [];
    updateCart();

    const modalElement = document.getElementById("cartModal");

    if (modalElement && window.bootstrap) {
        bootstrap.Modal.getOrCreateInstance(modalElement).hide();
    }
}

// ==========================================
// CONTACT FORM - DEMO ONLY
// ==========================================

function handleContactForm(event) {
    event.preventDefault();

    alert(
        "Thank you for contacting Skin Fresh!\n" +
        "This is a demo form. Your message has not been sent."
    );

    event.target.reset();
}

// ==========================================
// NEWSLETTER FORM - DEMO ONLY
// ==========================================

function handleNewsletterForm(event) {
    event.preventDefault();

    alert("Thank you for subscribing to Skin Fresh!");

    event.target.reset();
}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

function setupBackToTop() {
    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

function initializeWebsite() {
    // Display all 100 products
    displayProducts();

    // Product search
    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

    // Product category filter
    if (categoryFilter) {
        categoryFilter.addEventListener("change", searchProducts);
    }

    // Checkout button
    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", checkout);
    }

    // Contact form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", handleContactForm);
    }

    // Newsletter form
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", handleNewsletterForm);
    }

    // Product modal Add to Cart button, if included
    const detailsAddToCart = document.getElementById("details-add-to-cart");

    if (detailsAddToCart) {
        detailsAddToCart.addEventListener("click", () => {
            if (currentProduct) {
                addToCart(currentProduct.id);
            }
        });
    }

    // Footer year
    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // Back to top
    setupBackToTop();

    // Initial cart display
    updateCart();

    console.log("Skin Fresh website initialized successfully!");
    console.log("Total products:", products.length);
}

// Start website after HTML loads
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeWebsite);
} else {
    initializeWebsite();
}
