const state = localStorage.getItem("state")

const userNavItem = Array.from(document.getElementsByClassName('nav-item-user'))
const cart = document.getElementById("cart")

if (state == 1) {
    userNavItem[0].innerHTML =
        `<a href="user-page.html" class="nav-link user-link">
                <img src="Image/user.png" class="nav-icon" alt="User Icon">
                <span>My Profile</span>
            </a>`
    userNavItem[1].innerHTML =
        `<a href="user-page.html">My Profile</a>`
    cart.innerHTML = 
    `<a href="cart-page.html" class="nav-link cart-link">
        <img src="Image/cart.png" class="nav-icon" alt="Cart Icon">
        <span>Cart</span>
    </a>`
} else {
    userNavItem[0].innerHTML =
        `<a href="las login.html" class="nav-link user-link">
                    <img src="Image/user.png" class="nav-icon" alt="User Icon">
                    <span>Login/Register</span>
            </a>`
    userNavItem[1].innerHTML = 
        `<a href="las login.html">Login/Register</a>`
    cart.innerHTML = 
    `<a href="las login.html" class="nav-link cart-link">
        <img src="Image/cart.png" class="nav-icon" alt="Cart Icon">
        <span>Cart</span>
    </a>`
}