loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userDataObj = {
        email: document.getElementById('email').value.trim(),
        password: document.getElementById('password').value,
    };

    if (userDataObj.email == "") {
        message.innerHTML = "Enter your email";
        return;
    } else if (userDataObj.password == "") {
        message.innerHTML = "Enter your password";
        return;
    }

    // Connect to backend
    fetch("Php/login.php", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userDataObj)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {

            localStorage.setItem("currentUserData", JSON.stringify(data.user));
            localStorage.setItem("paymentDetails", JSON.stringify(data.payment));
            localStorage.setItem("state", 1);
            localStorage.setItem("user_id", data.user.id);

            if (data.user.role === "admin") {
                window.location.href = "admin panel/HTML/dashboard.html";
            } else {
                window.location.href = "user-page.html";
            }
        } else {
            message.innerHTML = data.message;
        }
    })
    .catch(error => {
        console.error("AJAX validation exception error:", error);
        message.innerHTML = "Network connection failure. Please retry.";
    });
});