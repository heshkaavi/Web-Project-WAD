var DELIVERY_FEE    = 1500;
var cartItems       = [];
var selectedPayment = '';

//LOAD CART ITEMS
function loadCart() {
    cartItems = JSON.parse(localStorage.getItem("CartItems")) || [];
    var container = document.getElementById("summary-items");

    if (!cartItems.length) {
        container.innerHTML = '<div class="empty-cart-notice">Your cart is empty</div>';
        document.getElementById("place-order-btn").disabled = true;
        updateTotals(0);
        return;
    }

    var subtotal = 0;
    var html     = "";

    for (var i = 0; i < cartItems.length; i++) {
        var item      = cartItems[i];
        var itemTotal = item.price * item.quantity;
        subtotal     += itemTotal;

        html += '<div class="summary-item">' +
            '<span class="item-name">' + item.name + '</span>' +
            '<span class="item-qty"> x' + item.quantity + '</span>' +
            '<span class="item-price"> Rs. ' + itemTotal.toFixed(2) + '</span>' +
            '</div>';
    }

    container.innerHTML = html;
    updateTotals(subtotal);
}

//UPDATE TOTALS
function updateTotals(subtotal) {
    var total = subtotal + DELIVERY_FEE;
    document.getElementById("summary-subtotal").textContent = "Rs. " + subtotal.toFixed(2);
    document.getElementById("summary-total").textContent    = "Rs. " + total.toFixed(2);
}

//PAYMENT METHOD SELECTION
function selectPayment(method) {
    selectedPayment = method;

    document.getElementById("opt-card").classList.remove("selected");
    document.getElementById("opt-cod").classList.remove("selected");
    document.getElementById("card-details").classList.remove("show");
    document.getElementById("cod-details").classList.remove("show");

    if (method === "card") {
        document.getElementById("opt-card").classList.add("selected");
        document.getElementById("card-details").classList.add("show");
    } else if (method === "cod") {
        document.getElementById("opt-cod").classList.add("selected");
        document.getElementById("cod-details").classList.add("show");
    }
}

//CARD NUMBER FORMATTING
function formatCardNumber(input) {
    var val   = input.value.replace(/\D/g, "").substring(0, 16);
    var parts = [];
    for (var i = 0; i < val.length; i += 4) {
        parts.push(val.substring(i, i + 4));
    }
    input.value = parts.join(" ");
}

//EXPIRY FORMATTING
function formatExpiry(input) {
    var val = input.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 3) {
        input.value = val.substring(0, 2) + " / " + val.substring(2);
    } else {
        input.value = val;
    }
}

//VALIDATION 
function validateForm() {
    var valid  = true;
    var fields = [
        { id: "first-name", errId: "err-first-name" },
        { id: "email",      errId: "err-email"      },
        { id: "phone",      errId: "err-phone"      },
        { id: "address",    errId: "err-address"    },
        { id: "city",       errId: "err-city"       },
        { id: "province",   errId: "err-province"   }
    ];

    for (var i = 0; i < fields.length; i++) {
        var el  = document.getElementById(fields[i].id);
        var err = document.getElementById(fields[i].errId);
        if (!el.value.trim()) {
            el.classList.add("error");
            err.style.display = "block";
            valid = false;
        } else {
            el.classList.remove("error");
            err.style.display = "none";
        }
    }

    if (!selectedPayment) {
        alert("Please select a payment method.");
        valid = false;
    }

    if (selectedPayment === "card") {
        var cardName   = document.getElementById("card-name").value.trim();
        var cardNumber = document.getElementById("card-number").value.replace(/\s/g, "");
        var cardExpiry = document.getElementById("card-expiry").value.trim();
        var cardCvv    = document.getElementById("card-cvv").value.trim();

        if (!cardName || cardNumber.length < 16 || !cardExpiry || cardCvv.length < 3) {
            alert("Please fill in all card details correctly.");
            valid = false;
        }
    }

    return valid;
}

//PLACE ORDER
function placeOrder() {
    if (!cartItems.length) {
        alert("Your cart is empty.");
        return;
    }

    if (!validateForm()) return;

    var subtotal = 0;
    for (var i = 0; i < cartItems.length; i++) {
        subtotal += cartItems[i].price * cartItems[i].quantity;
    }
    var total = subtotal + DELIVERY_FEE;

    var orderData = {
        customer_name:   document.getElementById("first-name").value.trim(),
        email:           document.getElementById("email").value.trim(),
        phone:           document.getElementById("phone").value.trim(),
        address:         document.getElementById("address").value.trim(),
        city:            document.getElementById("city").value.trim(),
        province:        document.getElementById("province").value,
        payment_method:  selectedPayment,
        cardholder_name: selectedPayment === "card" ? document.getElementById("card-name").value.trim()   : null,
        card_number:     selectedPayment === "card" ? document.getElementById("card-number").value.trim() : null,
        subtotal:        subtotal,
        delivery_fee:    DELIVERY_FEE,
        total_amount:    total,
        items:           cartItems.map(function (item) {
            return {
                id:    item.id,
                name:  item.name,
                qty:   item.quantity,  
                price: item.price
            };
        })
    };

    var btn         = document.getElementById("place-order-btn");
    btn.disabled    = true;
    btn.textContent = "Processing...";

    fetch("Php/place-order.php", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(orderData)
    })
    .then(function (response) { return response.json(); })
    .then(function (data) {
        if (data.status === "success") {
            localStorage.removeItem("CartItems");
            alert("✅ Order placed successfully!\n\nOrder ID: " + data.order_id + "\nThank you!");
            window.location.href = "browse-products.html";
        } else {
            alert("❌ " + data.message);
            btn.disabled    = false;
            btn.textContent = "PLACE ORDER";
        }
    })
    .catch(function (error) {
        console.error("Error:", error);
        alert("Something went wrong. Please try again.");
        btn.disabled    = false;
        btn.textContent = "PLACE ORDER";
    });
}

document.addEventListener("DOMContentLoaded", function () {
    loadCart();
});