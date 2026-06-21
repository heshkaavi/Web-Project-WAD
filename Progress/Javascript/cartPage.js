const cartItems = Array.from(JSON.parse(localStorage.getItem("CartItems")))
const quantity = document.getElementsByClassName("qty")
const cartItemsDiv = document.getElementById("cart-items")
const orderSummary = document.getElementById("order-summary")


function countDecrease(i) {
    let qty = quantity[i]
    count = parseInt(qty.innerText)
    if(count>1){
        count = count - 1
        subTotal -= cartItems[i].price
        document.getElementById("subTotal").innerText = `Rs:${subTotal}.00`
        document.getElementById("total-price").innerText = `Rs:${subTotal + 1500}.00`
    } else {
        count = 1
    }
    qty.innerText = count 
    cartItems[i].quantity = count
    localStorage.setItem("CartItems", JSON.stringify(cartItems))
    
}

function countIncrease(i) {
    let qty = quantity[i]
    count = parseInt(qty.innerText)
    count = count + 1
    qty.innerText = count
    cartItems[i].quantity = count
    localStorage.setItem("CartItems", JSON.stringify(cartItems))
    subTotal += cartItems[i].price
    document.getElementById("subTotal").innerText = `Rs:${subTotal}.00`
    document.getElementById("total-price").innerText = `Rs:${subTotal + 1500}.00`
}

function removeItem(index) {
    cartItems.splice(index, 1);
    localStorage.setItem("CartItems", JSON.stringify(cartItems))
    location.reload()
}

let elementCart= ` `
let subTotal = 0;

if (cartItems[0]) {
    cartItems.forEach(item => {
        let i = cartItems.findIndex(obj => obj.id === item.id)
        elementCart = elementCart +
            `<div class="cart-card">
                <div class="product-img-box">
                    <img src="${item.imageUrls[0]}" alt="Engine Mount">
                </div>
                <div class="product-details">
                    <h3>${item.name}</h3>
                    <p>Type : ${item.quality}</p>
                    <h2 class="price">Rs. ${item.price}.00</h2>
                    <div class="quantity-bar">
                        <span>Quantity</span>
                        <div class="qty-controls">
                            <button class="minus-btn" onclick="countDecrease(${i})">-</button>
                            <span class="qty">${item.quantity}</span>
                            <button id="plus-btn" onclick="countIncrease(${i})">+</button>
                        </div>
                    </div>
                    <button id="remove-btn" onclick="removeItem(${i})">REMOVE</button>
                </div>
            </div>
    
        `
        subTotal += parseInt(item.price) * parseInt(item.quantity)
    })
} else {
    elementCart = `
    <center><h2>You have not added any items to cart</h2></center>
    <center><h2><a href="browse-products.html">Click here to browse products!</a></h2></center>
    `
    cartItemsDiv.style.border="none"
    document.getElementById("checkout-btn").style.display = "none"
}

let deliveryFee = cartItems[0]? 1500:0

let elementOrders = `   
        <h3>ORDER SUMMARY</h3>
        <div class="summary-details">
        <div class="summary-row">
            <span class="label">Subtotal:</span>
            <span class="value" id="subTotal">Rs: ${subTotal}.00</span>
        </div>
        <div class="summary-row">
            <span class="label">Delivery Fee:</span>
            <span class="value">Rs: ${deliveryFee}.00</span>
        </div>
        <div class="summary-row">
            <span class="label">Total:</span>
            <span id="total-price">Rs.${subTotal + deliveryFee}.00</span>
        </div>
    </div>
    <button id="checkout-btn" onclick="window.location.href='checkout.html'">PROCEED TO CHECKOUT</button>
`
cartItemsDiv.innerHTML = elementCart
orderSummary.innerHTML = elementOrders