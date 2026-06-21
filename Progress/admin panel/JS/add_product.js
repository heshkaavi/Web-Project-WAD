document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("edit-order-form");
    const cancelBtn = document.getElementById("cancel-btn-bottom");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        submitProduct();
    });

    cancelBtn.addEventListener("click", function () {
        window.location.href = "productmanagement.html";
    });

    function submitProduct() {
        const name     = document.getElementById("input-product").value.trim();
        const quality  = document.getElementById("input-quality").value.trim();
        const price    = document.getElementById("input-brand").value.trim();
        const quantity = document.getElementById("input-stock").value.trim();
        const location = document.getElementById("input-location").value.trim();
        const inStock  = document.getElementById("input-instock").value;

        const image1 = document.getElementById("input-firstimg").value.trim();
        const image2 = document.getElementById("input-secondimg").value.trim();
        const image3 = document.getElementById("input-thirdimg").value.trim();
        const image4 = document.getElementById("input-fourthimg").value.trim();

        if (name === "" || price === "") {
            showMsg("Product name and price are required.", false);
            return;
        }

        let formData = new FormData();
        formData.append("action",          "add");
        formData.append("name",            name);
        formData.append("quality",         quality);
        formData.append("price",           price);
        formData.append("quantity",        quantity || 0);
        formData.append("location_of_use", location);
        formData.append("in_stock",        inStock);
        formData.append("image1",          image1);
        formData.append("image2",          image2);
        formData.append("image3",          image3);
        formData.append("image4",          image4);

        const submitBtn = document.getElementById("submit-btn");
        submitBtn.disabled = true;

        let xhr = new XMLHttpRequest();
        xhr.open("POST", "../PHP/add_products.php", true);

        xhr.onload = function () {
            submitBtn.disabled = false;

            if (xhr.status === 200) {
                let result;
                try {
                    result = JSON.parse(xhr.responseText);
                } catch (e) {
                    showMsg("Unexpected server response.", false);
                    return;
                }

                if (result.status === "success") {
                    showMsg("Product added successfully!", true);
                    form.reset();
                } else {
                    showMsg(result.message || "Failed to add product.", false);
                }
            }
        };

        xhr.onerror = function () {
            submitBtn.disabled = false;
            showMsg("Request failed. Check your connection.", false);
        };

        xhr.send(formData);
    }

    function showMsg(text, success) {
        let msg = document.getElementById("msg");
        if (!msg) {
            alert(text);
            return;
        }
        msg.textContent = text;
        msg.className   = "msg " + (success ? "success" : "error");
        setTimeout(function () { msg.className = "msg"; }, 3000);
    }

});