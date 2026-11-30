
// ==========================================
// THE COZY CORNER - HOME & LIVING
// Complete JavaScript
// ==========================================

// PRODUCT DATA - 100 PRODUCTS
const products = [
    // FURNITURE (1-20)
    {id:1, name:"Modern Sofa", price:12500, category:"Furniture", image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"},
    {id:2, name:"Wooden Coffee Table", price:3500, category:"Furniture", image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"},
    {id:3, name:"Accent Chair", price:4500, category:"Furniture", image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600"},
    {id:4, name:"Modern Bookshelf", price:5200, category:"Furniture", image:"https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600"},
    {id:5, name:"Dining Table", price:8500, category:"Furniture", image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600"},
    {id:6, name:"Wooden Dining Chair", price:1800, category:"Furniture", image:"https://images.unsplash.com/photo-1503602642458-232111445657?w=600"},
    {id:7, name:"Bedside Table", price:2200, category:"Furniture", image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"},
    {id:8, name:"Minimalist Desk", price:4800, category:"Furniture", image:"https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600"},
    {id:9, name:"TV Entertainment Stand", price:6500, category:"Furniture", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:10, name:"Comfortable Recliner", price:9800, category:"Furniture", image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600"},
    {id:11, name:"Round Side Table", price:1600, category:"Furniture", image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"},
    {id:12, name:"Modern Wardrobe", price:11500, category:"Furniture", image:"https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600"},
    {id:13, name:"Wooden Bench", price:2800, category:"Furniture", image:"https://images.unsplash.com/photo-1503602642458-232111445657?w=600"},
    {id:14, name:"Vanity Table", price:5500, category:"Furniture", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"},
    {id:15, name:"Floating Wall Shelf", price:1200, category:"Furniture", image:"https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600"},
    {id:16, name:"Storage Cabinet", price:4200, category:"Furniture", image:"https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600"},
    {id:17, name:"Upholstered Ottoman", price:2500, category:"Furniture", image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600"},
    {id:18, name:"Office Chair", price:3900, category:"Furniture", image:"https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600"},
    {id:19, name:"Wooden Console Table", price:3700, category:"Furniture", image:"https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"},
    {id:20, name:"Modern Bed Frame", price:14500, category:"Furniture", image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"},

    // HOME DECOR (21-40)
    {id:21, name:"Ceramic Flower Vase", price:450, category:"Home Decor", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
    {id:22, name:"Decorative Wall Art", price:850, category:"Home Decor", image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"},
    {id:23, name:"Artificial Indoor Plant", price:650, category:"Home Decor", image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"},
    {id:24, name:"Decorative Mirror", price:1200, category:"Home Decor", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"},
    {id:25, name:"Minimalist Wall Clock", price:550, category:"Home Decor", image:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600"},
    {id:26, name:"Scented Candle", price:299, category:"Home Decor", image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"},
    {id:27, name:"Decorative Ceramic Bowl", price:399, category:"Home Decor", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
    {id:28, name:"Macrame Wall Hanging", price:750, category:"Home Decor", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:29, name:"Photo Frame Set", price:350, category:"Home Decor", image:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600"},
    {id:30, name:"Decorative Tray", price:450, category:"Home Decor", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:31, name:"Glass Flower Vase", price:399, category:"Home Decor", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
    {id:32, name:"Boho Table Decor", price:599, category:"Home Decor", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"},
    {id:33, name:"Decorative Sculpture", price:950, category:"Home Decor", image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600"},
    {id:34, name:"Indoor Succulent Set", price:299, category:"Home Decor", image:"https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600"},
    {id:35, name:"Woven Storage Basket", price:499, category:"Home Decor", image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=600"},
    {id:36, name:"Decorative Pillow", price:499, category:"Home Decor", image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"},
    {id:37, name:"Abstract Canvas Art", price:1100, category:"Home Decor", image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"},
    {id:38, name:"Decorative Ceramic Pot", price:350, category:"Home Decor", image:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600"},
    {id:39, name:"Round Wall Mirror", price:1350, category:"Home Decor", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"},
    {id:40, name:"Wooden Decorative Box", price:550, category:"Home Decor", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},

    // KITCHEN AND DINING (41-60)
    {id:41, name:"Ceramic Dinner Plate Set", price:850, category:"Kitchen", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:42, name:"Glass Drinking Set", price:450, category:"Kitchen", image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"},
    {id:43, name:"Wooden Serving Board", price:399, category:"Kitchen", image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600"},
    {id:44, name:"Coffee Mug Set", price:350, category:"Kitchen", image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"},
    {id:45, name:"Kitchen Storage Jars", price:550, category:"Kitchen", image:"https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600"},
    {id:46, name:"Wooden Cutting Board", price:299, category:"Kitchen", image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600"},
    {id:47, name:"Modern Table Runner", price:399, category:"Kitchen", image:"https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600"},
    {id:48, name:"Ceramic Soup Bowl", price:250, category:"Kitchen", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:49, name:"Wooden Utensil Set", price:350, category:"Kitchen", image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"},
    {id:50, name:"Elegant Serving Tray", price:499, category:"Kitchen", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:51, name:"Ceramic Teapot", price:650, category:"Kitchen", image:"https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600"},
    {id:52, name:"Glass Water Pitcher", price:399, category:"Kitchen", image:"https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=600"},
    {id:53, name:"Kitchen Spice Rack", price:550, category:"Kitchen", image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"},
    {id:54, name:"Woven Placemat Set", price:299, category:"Kitchen", image:"https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600"},
    {id:55, name:"Minimalist Cutlery Set", price:750, category:"Kitchen", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:56, name:"Ceramic Coffee Cup", price:199, category:"Kitchen", image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600"},
    {id:57, name:"Wooden Bread Box", price:899, category:"Kitchen", image:"https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600"},
    {id:58, name:"Glass Food Container", price:350, category:"Kitchen", image:"https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600"},
    {id:59, name:"Ceramic Serving Bowl", price:450, category:"Kitchen", image:"https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=600"},
    {id:60, name:"Kitchen Organizer", price:599, category:"Kitchen", image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600"},

    // BEDROOM ESSENTIALS (61-80)
    {id:61, name:"Soft Cotton Bedsheet", price:1200, category:"Bedroom", image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"},
    {id:62, name:"Fluffy Comforter", price:1850, category:"Bedroom", image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"},
    {id:63, name:"Memory Foam Pillow", price:650, category:"Bedroom", image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"},
    {id:64, name:"Knitted Throw Blanket", price:850, category:"Bedroom", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:65, name:"Bedside Organizer", price:450, category:"Bedroom", image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"},
    {id:66, name:"Soft Bedroom Rug", price:999, category:"Bedroom", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:67, name:"Decorative Bed Cushion", price:399, category:"Bedroom", image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"},
    {id:68, name:"Blackout Curtains", price:950, category:"Bedroom", image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"},
    {id:69, name:"Laundry Hamper", price:550, category:"Bedroom", image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=600"},
    {id:70, name:"Bedside Storage Basket", price:399, category:"Bedroom", image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=600"},
    {id:71, name:"Luxury Pillowcase Set", price:499, category:"Bedroom", image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"},
    {id:72, name:"Fleece Blanket", price:750, category:"Bedroom", image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600"},
    {id:73, name:"Quilted Bed Cover", price:1450, category:"Bedroom", image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"},
    {id:74, name:"Decorative Bed Runner", price:550, category:"Bedroom", image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600"},
    {id:75, name:"Wooden Jewelry Organizer", price:650, category:"Bedroom", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"},
    {id:76, name:"Soft Bath Towel Set", price:799, category:"Bedroom", image:"https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=600"},
    {id:77, name:"Bedside Cushion", price:350, category:"Bedroom", image:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600"},
    {id:78, name:"Closet Storage Box", price:299, category:"Bedroom", image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=600"},
    {id:79, name:"Decorative Wall Tapestry", price:899, category:"Bedroom", image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"},
    {id:80, name:"Cozy Bedroom Slippers", price:299, category:"Bedroom", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},

    // LIGHTING AND ACCESSORIES (81-100)
    {id:81, name:"Modern Table Lamp", price:950, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:82, name:"Pendant Ceiling Light", price:1800, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:83, name:"Floor Standing Lamp", price:2200, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:84, name:"Decorative LED Lights", price:399, category:"Lighting", image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600"},
    {id:85, name:"Minimalist Desk Lamp", price:750, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:86, name:"Wall Sconce Light", price:1200, category:"Lighting", image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600"},
    {id:87, name:"Rattan Pendant Lamp", price:1650, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:88, name:"Bedside Night Light", price:450, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:89, name:"LED Strip Lights", price:350, category:"Lighting", image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600"},
    {id:90, name:"Modern Chandelier", price:3500, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:91, name:"Decorative Lantern", price:550, category:"Lighting", image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600"},
    {id:92, name:"Wooden Lamp Base", price:899, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:93, name:"Glass Table Lamp", price:1250, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:94, name:"Warm Fairy Lights", price:299, category:"Lighting", image:"https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600"},
    {id:95, name:"Modern Wall Light", price:1100, category:"Lighting", image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
    {id:96, name:"Rattan Storage Basket", price:599, category:"Lighting", image:"https://images.unsplash.com/photo-1591129841117-3adfd313e34f?w=600"},
    {id:97, name:"Decorative Floor Vase", price:899, category:"Lighting", image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600"},
    {id:98, name:"Minimalist Wall Decor", price:750, category:"Lighting", image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"},
    {id:99, name:"Wooden Candle Holder", price:350, category:"Lighting", image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"},
    {id:100, name:"Cozy Home Accessory Set", price:1500, category:"Lighting", image:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600"}
];

// ==========================================
// SHOPPING CART
// ==========================================

let cart = JSON.parse(localStorage.getItem("cozyCornerCart")) || [];

function saveCart() {
    localStorage.setItem("cozyCornerCart", JSON.stringify(cart));
    updateCartCount();
}

function formatPrice(price) {
    return "₱" + price.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("#cart-count, .cart-count").forEach(element => {
        element.textContent = count;
    });
}

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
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

    alert(product.name + " has been added to your cart!");
    renderCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function changeQuantity(productId, amount) {
    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    renderCart();
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);
}

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function renderProducts(productList = products) {
    const container = document.getElementById("product-list") ||
                      document.getElementById("products-container");

    if (!container) {
        console.warn("Product container not found. Use id='product-list' or 'products-container'.");
        return;
    }

    container.innerHTML = "";

    productList.forEach(product => {
        const card = document.createElement("div");
        card.className = "col-lg-3 col-md-4 col-sm-6 mb-4";

        card.innerHTML = `
            <div class="card product-card h-100 shadow-sm border-0">
                <img
                    src="${product.image}"
                    class="card-img-top product-image"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/600x400/f5eee5/80664f?text=The+Cozy+Corner';"
                >

                <div class="card-body d-flex flex-column">
                    <span class="text-muted small">${product.category}</span>

                    <h5 class="card-title mt-2">${product.name}</h5>

                    <h5 class="product-price mt-auto mb-3">
                        ${formatPrice(product.price)}
                    </h5>

                    <div class="d-flex gap-2">
                        <button
                            class="btn btn-outline-dark btn-sm flex-fill"
                            onclick="viewDetails(${product.id})">
                            View Details
                        </button>

                        <button
                            class="btn btn-dark btn-sm flex-fill"
                            onclick="addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

// ==========================================
// PRODUCT DETAILS
// ==========================================

function viewDetails(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const modalTitle = document.getElementById("productModalLabel");
    const modalBody = document.getElementById("productModalBody");
    const modalElement = document.getElementById("productModal");

    if (modalTitle && modalBody && modalElement) {
        modalTitle.textContent = product.name;

        modalBody.innerHTML = `
            <img src="${product.image}"
                 class="img-fluid rounded mb-3"
                 alt="${product.name}"
                 onerror="this.onerror=null;this.src='https://placehold.co/600x400/f5eee5/80664f?text=The+Cozy+Corner';">

            <h4>${formatPrice(product.price)}</h4>
            <p><strong>Category:</strong> ${product.category}</p>
            <p>Bring warmth and comfort to your home with our
            ${product.name}. Perfect for creating a cozy living space.</p>

            <button class="btn btn-dark w-100"
                    onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        const modal = bootstrap.Modal.getOrCreateInstance(modalElement);
        modal.show();
    } else {
        alert(
            product.name +
            "\nPrice: " + formatPrice(product.price) +
            "\nCategory: " + product.category
        );
    }
}

// ==========================================
// SEARCH PRODUCTS
// ==========================================

function searchProducts() {
    const searchInput = document.getElementById("searchInput") ||
                        document.getElementById("productSearch");

    if (!searchInput) return;

    const keyword = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword)
    );

    renderProducts(filteredProducts);
}

// ==========================================
// CATEGORY FILTER
// ==========================================

function filterCategory(category) {
    if (category === "All" || category === "all") {
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
    );

    renderProducts(filteredProducts);
}

// ==========================================
// DISPLAY SHOPPING CART
// ==========================================

function renderCart() {
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="text-center py-4">
                <h5>Your cart is empty.</h5>
                <p class="text-muted">Start shopping at The Cozy Corner!</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement("div");

            cartItem.className =
                "d-flex align-items-center justify-content-between border-bottom py-3";

            cartItem.innerHTML = `
                <div class="d-flex align-items-center gap-3">
                    <img src="${item.image}"
                         alt="${item.name}"
                         width="65"
                         height="65"
                         class="rounded"
                         style="object-fit:cover;"
                         onerror="this.onerror=null;this.src='https://placehold.co/65x65/f5eee5/80664f?text=Item';">

                    <div>
                        <h6 class="mb-1">${item.name}</h6>
                        <small>${formatPrice(item.price)}</small>

                        <div class="d-flex align-items-center gap-2 mt-2">
                            <button class="btn btn-sm btn-outline-secondary"
                                onclick="changeQuantity(${item.id}, -1)">-</button>

                            <span>${item.quantity}</span>

                            <button class="btn btn-sm btn-outline-secondary"
                                onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                </div>

                <button class="btn btn-sm btn-outline-danger"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            `;

            cartContainer.appendChild(cartItem);
        });
    }

    const totalElement = document.getElementById("cart-total");

    if (totalElement) {
        totalElement.textContent = formatPrice(getCartTotal());
    }

    updateCartCount();
}

// ==========================================
// CHECKOUT
// ==========================================

function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    alert(
        "Thank you for shopping at The Cozy Corner!\n\n" +
        "Total Amount: " + formatPrice(getCartTotal()) +
        "\n\nThis is a demonstration checkout for your school project."
    );
}

// ==========================================
// CONTACT FORM
// ==========================================

function submitContactForm(event) {
    if (event) event.preventDefault();

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const message = document.getElementById("contactMessage");

    if (!name || !email || !message) return;

    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        alert("Please complete all contact form fields.");
        return;
    }

    alert("Thank you, " + name.value + "! Your message has been received.");

    name.value = "";
    email.value = "";
    message.value = "";
}

// ==========================================
// NEWSLETTER SUBSCRIPTION
// ==========================================

function subscribeNewsletter(event) {
    if (event) event.preventDefault();

    const emailInput = document.getElementById("newsletterEmail");

    if (!emailInput || !emailInput.value.trim()) {
        alert("Please enter your email address.");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Thank you for subscribing to The Cozy Corner!");

    emailInput.value = "";
}

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    // Display all 100 products
    renderProducts();

    // Display shopping cart
    renderCart();

    // Update shopping cart counter
    updateCartCount();

    // Search input
    const searchInput = document.getElementById("searchInput") ||
                        document.getElementById("productSearch");

    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }

    // Category filter buttons
    document.querySelectorAll("[data-category]").forEach(button => {
        button.addEventListener("click", function() {
            filterCategory(this.dataset.category);
        });
    });

    // Contact form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", submitContactForm);
    }

    // Newsletter form
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", subscribeNewsletter);
    }

    console.log("The Cozy Corner is ready!");
    console.log("Total Products:", products.length);
    console.log("Shopping Cart:", cart);
});
