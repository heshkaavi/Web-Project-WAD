let currentCar = null;

const productDisplay = document.getElementById("product-display");

// ================= LOAD PRODUCT FROM DATABASE =================
function loadProduct() {
    const currentCarId = localStorage.getItem("currentCar");

    if (!currentCarId) {
        productDisplay.innerHTML = `<center><h1>No product selected.</h1></center>`;
        return;
    }

    let xhr = new XMLHttpRequest();
    xhr.open("GET", "Php/Browse-product.php?action=get_one&id=" + encodeURIComponent(currentCarId), true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            let data;
            try {
                data = JSON.parse(xhr.responseText);
            } catch (e) {
                console.error("Invalid JSON:", xhr.responseText);
                productDisplay.innerHTML = `<center><h1>Failed to load product.</h1></center>`;
                return;
            }

            if (data.status === "error") {
                productDisplay.innerHTML = `<center><h1>Product not found.</h1></center>`;
                return;
            }

            currentCar = data;
            renderProduct(currentCar);
        }
    };

    xhr.onerror = function () {
        console.error("Request failed.");
        productDisplay.innerHTML = `<center><h1>Could not connect to the server.</h1></center>`;
    };

    xhr.send();
}

// ================= QUANTITY CONTROLS =================
function countDecrease() {
    let qtyEl = document.getElementById("qty");
    let count = parseInt(qtyEl.innerText);
    count = count - 1;
    qtyEl.innerText = count > 0 ? count : 1;
}

function countIncrease() {
    let qtyEl = document.getElementById("qty");
    let count = parseInt(qtyEl.innerText);
    count = count + 1;
    qtyEl.innerText = count;
}

// ================= BUY IT NOW =================
function buyNow() {
    if (!currentCar) return;

    let qtyEl = document.getElementById("qty");
    let quantity = parseInt(qtyEl.innerText) || 1;

    // Replace any existing cart with just this product
    let cart = [{
        id:            currentCar.id,
        name:          currentCar.name,
        quality:       currentCar.quality,
        locationOfUse: currentCar.locationOfUse,
        price:         currentCar.price,
        imageUrls:     currentCar.imageUrls,
        quantity:      quantity,
        inStock:       currentCar.inStock
    }];

    localStorage.setItem("CartItems", JSON.stringify(cart));
    window.location.href = "checkout.html";
}

// ================= ADD TO CART =================
function saveToCart() {
    let qtyEl = document.getElementById("qty");
    let cartItems = JSON.parse(localStorage.getItem("CartItems")) || [];
    currentCar.quantity = qtyEl.innerText;

    if (cartItems.some(i => i.id == currentCar.id)) {
        let existentCar = cartItems.find(i => i.id == currentCar.id);
        existentCar.quantity = parseInt(existentCar.quantity) + parseInt(currentCar.quantity);
        localStorage.setItem("CartItems", JSON.stringify(cartItems));
    } else {
        cartItems.push(currentCar);
        localStorage.setItem("CartItems", JSON.stringify(cartItems));
    }
}

// ================= RENDER PRODUCT DETAIL =================
function renderProduct(car) {
    // Safely fall back if a product has fewer than 5 images
    const mainImage = car.imageUrls[1] || car.imageUrls[0] || "";
    const thumb1 = car.imageUrls[2] || "";
    const thumb2 = car.imageUrls[3] || "";
    const thumb3 = car.imageUrls[4] || "";

    const cartFunction = (typeof state !== "undefined" && state == 1)
        ? "saveToCart()"
        : "window.location.href='las login.html'";

    productDisplay.innerHTML =
        `<div class="product-card">
            <div class="image-section">
                <div class="main-image">
                    <img src="${mainImage}" alt="${car.name}">
                </div>
                <div class="thumbnails">
                    ${thumb1 ? `<img src="${thumb1}" alt="Side view">` : ``}
                    ${thumb2 ? `<img src="${thumb2}" alt="Angle view">` : ``}
                    ${thumb3 ? `<img src="${thumb3}" alt="Rear view">` : ``}
                </div>
            </div>

            <div class="details-section">
                <h1 class="product-title">${car.quality}<br>${car.name} ${car.locationOfUse || ""}</h1>

                <div class=${car.inStock ? "stock-status-true" : "stock-status-false"}>
                    ${car.inStock ? `<span class="check-icon">✔</span> In Stock` : `<span class="check-icon">❌</span> Out of Stock`}
                </div>

                <div class="price">Rs.${car.price}.00</div>

                <div class="quantity-selector">
                    <label>Quantity</label>
                    <div class="qty-controls">
                        <button onclick="countDecrease()">−</button>
                        <span id="qty">1</span>
                        <button onclick="countIncrease()">+</button>
                    </div>
                </div>

                <div class="button-group">
                    <button class="btn" id="btn-add" onclick="${cartFunction}">Add to cart</button>
                    <button class="btn" id="btn-buy" onclick="buyNow()">Buy it now</button>
                </div>
            </div>
        </div>`;
}

// ================= INIT =================
loadProduct();