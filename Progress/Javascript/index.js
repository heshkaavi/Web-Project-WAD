const state = localStorage.getItem("state")

const userNavItem = document.getElementById('nav-item-user');

if (state == 1) {
    userNavItem.innerHTML =
        `<a href="profile.html" class="nav-link user-link">
                <img src="Image/user.png" class="nav-icon" alt="User Icon">
                <span>My Profile</span>
            </a>`

} else {
    userNavItem.innerHTML =
        `<a href="las login.html" class="nav-link user-link">
                    <img src="Image/user.png" class="nav-icon" alt="User Icon">
                    <span>Login/Register</span>
            </a>`
}