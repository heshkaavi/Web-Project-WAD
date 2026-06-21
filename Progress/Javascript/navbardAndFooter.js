const header = document.getElementById("navigation")
const footer = document.getElementById("footer")

const navbar = `
    <nav class="navbar">
        <a href="las home.html" class="nav-logo">
            <img src="Image/logo.png" alt="Legacy Logo" class="logo-img">
            <div class="logo-text-group">
                <h1 class="logo-text">LEGACY</h1>
                <p class="logo-subtext">AUTO SPARES</p>
            </div>
        </a>
        <ul class="nav-menu">
            <li class="nav-item"><a href="las home.html" class="nav-link">Home</a></li>
            <li class="nav-item"><a href="browse-products.html" class="nav-link">Shop</a></li>
            <li class="nav-item"><a href="las about.html" class="nav-link">About Us</a></li>
            <li class="nav-item" id="cart">
                <a href="cart-page.html" class="nav-link cart-link">
                    <img src="Image/cart.png" class="nav-icon" alt="Cart Icon">
                    <span>Cart</span>
                </a>
            </li>
            <li class="nav-item-user">
                <a href="las login.html" class="nav-link user-link">
                    <img src="Image/user.png" class="nav-icon" alt="User Icon">
                    <span>Login/Register</span>
                </a>
            </li>
        </ul>
    </nav>`

const footerContent = `
<footer class="footer-container" >
    <div class="footer-content">
        <div class="footer-col">
            <h3>VISIT US</h3>
            <div class="status-box">
                <p class="hours-detail"> ꪜ MON-FRI: 9AM—6PM<br> ꪜ SAT: 9AM—1PM <br>✖ SUN: CLOSED</p>
            </div>
            <div class="location">
                <h3>Main Branch</h3>
                <p>62 Ambalamwatte Rd,<br>Sri Jayawardenepura Kotte</p>
                <a href="https://maps.app.goo.gl/MJzAaPL2sHF4Zt2L7" class="directions">⇗ Directions</a>
            </div>
        </div>
        <div class="footer-col">
            <h3>Contact Us</h3>
            <ul>
                <li>✉︎ Email - legacy@gmail.com</li>
                <li>☎︎ Tel - 011 9001044</li>
                <li>✆ WhatsApp - 076 5002900</li>
            </ul>
        </div>
        <div class="footer-col">
            <h3>Quick Links</h3>
            <ul>
                <li><a href="las home.html">Home</a></li>
                <li><a href="browse-products.html">Shop</a></li>
                <li><a href="las about.html">About Us</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li class="nav-item-user"><a href="las login.html">Login/Register</a></li>    
            </ul>
        </div>
        <div class="footer-col">
            <h3>Customer</h3>
            <ul>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms & Conditions</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <hr>
        <p>© 2026 All rights reserved. LEGACY AUTO SPARES</p>
    </div>
</footer>`

header.innerHTML = navbar
footer.innerHTML = footerContent

