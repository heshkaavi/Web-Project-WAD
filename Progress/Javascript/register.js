regsitrForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userDataObj = {
        id: `Legacy-${new Date().toISOString()}`,
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirm-password').value,
    };

    // Form Validations
    if (userDataObj.email == "") {
        message.innerHTML = "Enter your email";
        return;
    } else if (userDataObj.phone == "") {
        message.innerHTML = "Enter your number";
        return;
    } else if (!phonePattern.test(userDataObj.phone)) {
        message.innerHTML = "Enter a valid phone number, Example:- 077 874 7878";
        return;
    } else if (userDataObj.password == "") {
        message.innerHTML = "Enter your password";
        return;
    } else if (userDataObj.confirmPassword == "") {
        message.innerHTML = "Confirm your password";
        return;
    }
    
    if (userDataObj.password !== userDataObj.confirmPassword) {
        message.innerHTML = "PASSWORDS DO NOT MATCH";
        return;
    }

    // Send data to PHP via AJAX Fetch
    fetch("Php/register.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userDataObj)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
        
            let savedUserData = JSON.parse(localStorage.getItem("userData")) || [];
            savedUserData.push(userDataObj);
            
            localStorage.setItem("userData", JSON.stringify(savedUserData));
            localStorage.setItem("currentUserData", JSON.stringify(userDataObj));
            localStorage.setItem("state", 1);
            
            window.location.href = "user-page.html";
        } else {
            // Display errors 
            message.innerHTML = data.message;
        }
    })
    .catch(error => {
        console.error("Error during registration:", error);
        message.innerHTML = "An error occurred. Please try again later.";
    });
});