document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const responseMessage = document.getElementById("formResponse");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); 
        // Gather form data
        const formData = new FormData(form);

        // Send data 
        fetch("Php/save-message.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.json()) 
        .then(data => {
            if (data.status === "success") {
                responseMessage.style.color = "#00bcd4";
                responseMessage.textContent = data.message;
                form.reset(); 
            } else {
                responseMessage.style.color = "#ff3333"; 
                responseMessage.textContent = data.message;
            }
        })
        .catch(error => {
            console.error("Error:", error);
            responseMessage.style.color = "#ff3333";
            responseMessage.textContent = "Something went wrong. Please try again later.";
        });
    });
});