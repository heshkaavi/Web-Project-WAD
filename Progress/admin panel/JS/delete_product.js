document.addEventListener("DOMContentLoaded", function () {

    // Event delegation: works even if buttons are re-rendered after each delete
    document.addEventListener("click", function (e) {
        const btn = e.target.closest(".delete-btn");
        if (!btn) return;

        const id = btn.getAttribute("data-id");
        if (!id) return;

        if (!confirm("Delete this product and all its images? This cannot be undone.")) {
            return;
        }

        deleteProduct(id, btn);
    });

    function deleteProduct(id, btn) {
        let formData = new FormData();
        formData.append("action", "delete");
        formData.append("id", id);

        let xhr = new XMLHttpRequest();
        xhr.open("POST", "../PHP/delete_product.php", true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                let response = xhr.responseText.trim();

                if (response === "success") {
                    // Remove the product's row/card from the DOM immediately
                    const card = btn.closest("[data-product-row], .product-card, tr");
                    if (card) card.remove();

                    if (typeof showMsg === "function") {
                        showMsg("Product deleted successfully!", true);
                    }
                    // If a reload function exists on this page, refresh the list
                    if (typeof loadProducts === "function") {
                        loadProducts();
                    }
                } else {
                    if (typeof showMsg === "function") {
                        showMsg(response, false);
                    } else {
                        alert(response);
                    }
                }
            }
        };

        xhr.onerror = function () {
            if (typeof showMsg === "function") {
                showMsg("Request failed. Check your connection.", false);
            } else {
                alert("Request failed.");
            }
        };

        xhr.send(formData);
    }

});