document.addEventListener("DOMContentLoaded", function () {

    let authXhr = new XMLHttpRequest();
    authXhr.open("GET", "../PHP/check_admin.php", true);

    authXhr.onload = function () {
        if (authXhr.status === 200) {
            let response = JSON.parse(authXhr.responseText);
            if (response.status !== "admin") {
                alert("Unauthorized access!");
                window.location.href = "../../las login.html";
            }
        }
    };

    authXhr.onerror = function () {
        window.location.href = "../../las login.html";
    };

    authXhr.send();

    // ================= LOGOUT =================
    document.querySelector(".logout").addEventListener("click", function (e) {
        e.preventDefault();

        let xhr = new XMLHttpRequest();
        xhr.open("GET", "../PHP/logout.php", true);
        xhr.onload = function () {
            window.location.replace("http://localhost/Progress/las login.html");
        };
        xhr.send();
    });

});