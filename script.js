
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MAE'S RURAL FINDS - PRODUCT DATA
    // =====================================

    const products = [
        { name: "Floral Summer Dress", category: "Clothing", price: 450, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600" },
        { name: "Casual White Shirt", category: "Clothing", price: 250, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
        { name: "Pink Blouse", category: "Clothing", price: 350, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=600" },
        { name: "Denim Jacket", category: "Clothing", price: 650, image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600" },
        { name: "Casual Jeans", category: "Clothing", price: 550, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600" },
        { name: "Summer Skirt", category: "Clothing", price: 400, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600" },
        { name: "Elegant Top", category: "Clothing", price: 380, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600" },
        { name: "Casual Pants", category: "Clothing", price: 500, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600" },
        { name: "Pink Hoodie", category: "Clothing", price: 600, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600" },
        { name: "Crop Top", category: "Clothing", price: 280, image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600" },

        { name: "Leather Handbag", category: "Accessories", price: 750, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
        { name: "Pink Shoulder Bag", category: "Accessories", price: 550, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
        { name: "Fashion Sunglasses", category: "Accessories", price: 200, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600" },
        { name: "Gold Necklace", category: "Accessories", price: 350, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600" },
        { name: "Pearl Earrings", category: "Accessories", price: 180, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600" },
        { name: "Fashion Watch", category: "Accessories", price: 500, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600" },
        { name: "Hair Clips Set", category: "Accessories", price: 120, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600" },
        { name: "Ladies Wallet", category: "Accessories", price: 300, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600" },
        { name: "Fashion Bracelet", category: "Accessories", price: 150, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600" },
        { name: "Pink Backpack", category: "Accessories", price: 650, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" }
    ];

    // Generate 80 more products to make 100.
    const extraNames = [
        "Classic Blouse", "Printed Shirt", "Elegant Dress", "Casual T-Shirt",
        "Denim Shorts", "Wide Leg Pants", "Floral Skirt", "Knit Sweater",
        "Summer Cardigan", "Puff Sleeve Top", "Ribbed Tank Top", "Office Blazer",
        "Casual Jumpsuit", "Long Sleeve Shirt", "Pleated Skirt", "Linen Pants",
        "Fashion Vest", "Maxi Dress", "Mini Dress", "Oversized Shirt",
        "Crossbody Bag", "Mini Handbag", "Tote Bag", "Canvas Backpack",
        "Fashion Belt", "Pearl Necklace", "Heart Pendant", "Hoop Earrings",
        "Stud Earrings", "Charm Bracelet", "Ankle Bracelet", "Hair Band",
        "Scrunchie Set", "Claw Clips", "Silk Scarf", "Bucket Hat",
        "Baseball Cap", "Fashion Ring", "Layered Necklace", "Card Holder",
        "Travel Pouch", "Coin Purse", "Shoulder Tote", "Mini Wallet",
        "Cat Eye Sunglasses", "Round Sunglasses", "Gold Watch", "Silver Watch",
        "Beaded Bracelet", "Flower Earrings", "Bow Hair Clip", "Pearl Hair Clip",
        "Fashion Sandals", "Casual Sneakers", "Flat Shoes", "Ladies Slippers",
        "Platform Sandals", "Canvas Shoes", "Ankle Boots", "Summer Slides",
        "Denim Tote", "Woven Bag", "Rattan Bag", "Quilted Bag",
        "Bow Necklace", "Butterfly Necklace", "Star Earrings", "Heart Earrings",
        "Layered Bracelet", "Gold Bangle", "Fashion Brooch", "Pearl Headband",
        "Knit Beanie", "Summer Hat", "Mini Crossbody", "Travel Backpack",
        "Zip Wallet", "Phone Pouch", "Fashion Tote", "Classic Handbag"
    ];

    const extraImages = [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600",
        "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600",
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    ];

    extraNames.forEach(function (name, index) {
        products.push({
            name: name,
            category: index < 40 ? "Clothing" : "Accessories",
            price: 150 + ((index * 47) % 600),
            image: extraImages[index % extraImages.length]
        });
    });

    // =====================================
    // ELEMENTS
    // =====================================

    const productContainer = document.getElementById("product-container");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    let cart = [];

    // =====================================
    // DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList) {

        if (!productContainer) return;

        productContainer.innerHTML = "";

        if (productList.length === 0) {
            productContainer.innerHTML =
                '<div class="col-12 text-center"><h4>No products found.</h4></div>';
            return;
        }

        productList.forEach(function (product) {

            const productIndex = products.indexOf(product);

            const productCard = document.createElement("div");
            productCard.className = "col-6 col-md-4 col-lg-3";

            productCard.innerHTML = `
                <div class="card h-100 shadow-sm product-card">

                    <img
                        src="${product.image}"
                        class="card-img-top"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/600x600/ffe4ec/9d174d?text=Mae%27s+Rural+Finds'"
                    >

                    <div class="card-body text-center d-flex flex-column">

                        <h5 class="card-title">${product.name}</h5>

                        <p class="text-muted">${product.category}</p>

                        <h5 class="product-price">₱${product.price.toFixed(2)}</h5>

                        <div class="mt-auto d-grid gap-2">

                            <button
                                class="btn btn-outline-danger"
                                onclick="viewDetails(${productIndex})">
                                View Details
                            </button>

                            <button
                                class="btn btn-pink"
                                onclick="addToCart(${productIndex})">
                                Add to Cart
                            </button>

                        </div>
                    </div>
                </div>
            `;

            productContainer.appendChild(productCard);
        });
    }

    // =====================================
    // SEARCH AND FILTER
    // =====================================

    function filterProducts() {

        const searchText = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        const filteredProducts = products.filter(function (product) {

            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        displayProducts(filteredProducts);
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterProducts);
    }

    // =====================================
    // VIEW PRODUCT DETAILS
    // =====================================

    window.viewDetails = function (index) {

        const product = products[index];

        if (!product) return;

        const modalTitle = document.getElementById("productModalLabel");
        const modalBody = document.getElementById("productModalBody");
        const modalElement = document.getElementById("productModal");

        if (!modalTitle || !modalBody || !modalElement) return;

        modalTitle.textContent = product.name;

        modalBody.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="img-fluid rounded mb-3"
                onerror="this.src='https://placehold.co/600x600/ffe4ec/9d174d?text=Mae%27s+Rural+Finds'"
            >

            <h4>${product.name}</h4>

            <p>Category: ${product.category}</p>

            <h5 class="text-danger">₱${product.price.toFixed(2)}</h5>

            <button class="btn btn-pink w-100"
                onclick="addToCart(${index})">
                Add to Cart
            </button>
        `;

        bootstrap.Modal.getOrCreateInstance(modalElement).show();
    };

    // =====================================
    // ADD TO CART
    // =====================================

    window.addToCart = function (index) {

        const product = products[index];

        if (!product) return;

        const existingItem = cart.find(function (item) {
            return item.index === index;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                index: index,
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        updateCart();

        alert(product.name + " added to your cart!");
    };

    // =====================================
    // UPDATE CART
    // =====================================

    function updateCart() {

        if (!cartItems || !cartCount || !cartTotal) return;

        cartItems.innerHTML = "";

        let total = 0;
        let itemCount = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        cart.forEach(function (item, cartIndex) {

            const subtotal = item.price * item.quantity;

            total += subtotal;
            itemCount += item.quantity;

            const cartRow = document.createElement("div");

            cartRow.className =
                "d-flex justify-content-between align-items-center mb-3";

            cartRow.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <br>
                    <small>₱${item.price.toFixed(2)} each</small>
                    <br>

                    <button class="btn btn-sm btn-outline-secondary"
                        onclick="changeQuantity(${cartIndex}, -1)">−</button>

                    <span class="mx-2">${item.quantity}</span>

                    <button class="btn btn-sm btn-outline-secondary"
                        onclick="changeQuantity(${cartIndex}, 1)">+</button>
                </div>

                <div class="text-end">
                    <strong>₱${subtotal.toFixed(2)}</strong>
                    <br>

                    <button class="btn btn-sm btn-danger mt-2"
                        onclick="removeFromCart(${cartIndex})">
                        Remove
                    </button>
                </div>
            `;

            cartItems.appendChild(cartRow);
        });

        cartCount.textContent = itemCount;
        cartTotal.textContent = total.toFixed(2);
    }

    // =====================================
    // CHANGE QUANTITY
    // =====================================

    window.changeQuantity = function (index, amount) {

        if (!cart[index]) return;

        cart[index].quantity += amount;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        updateCart();
    };

    // =====================================
    // REMOVE FROM CART
    // =====================================

    window.removeFromCart = function (index) {

        if (index < 0 || index >= cart.length) return;

        cart.splice(index, 1);

        updateCart();
    };

    // =====================================
    // CHECKOUT
    // =====================================

    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {

        checkoutButton.addEventListener("click", function () {

            if (cart.length === 0) {
                alert("Your shopping cart is empty!");
                return;
            }

            const total = cart.reduce(function (sum, item) {
                return sum + item.price * item.quantity;
            }, 0);

            alert(
                "Thank you for shopping at Mae's Rural Finds!\n\n" +
                "Your total is ₱" + total.toFixed(2) +
                "\n\nThis is a demonstration checkout."
            );

            cart = [];
            updateCart();

            const cartModal = document.getElementById("cartModal");

            if (cartModal) {
                bootstrap.Modal.getOrCreateInstance(cartModal).hide();
            }
        });
    }

    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Thank you for contacting Mae's Rural Finds!");

            contactForm.reset();
        });
    }

    // =====================================
    // NEWSLETTER FORM
    // =====================================

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Thank you for subscribing!");

            newsletterForm.reset();
        });
    }

    // =====================================
    // BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // =====================================
    // CURRENT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // =====================================
    // INITIALIZE WEBSITE
    // =====================================

    displayProducts(products);
    updateCart();

    console.log("Mae's Rural Finds loaded successfully!");
    console.log("Total products:", products.length);

});
