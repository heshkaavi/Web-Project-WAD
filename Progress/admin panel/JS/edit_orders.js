document.addEventListener("DOMContentLoaded", function () {

    // ── GET ORDER ID FROM URL ──
    let params  = new URLSearchParams(window.location.search);
    let orderId = params.get("order_id");

    if (!orderId) {
        alert("No order ID found.");
        window.location.href = "ordermanagement.html";
        return;
    }

    // ── LOAD ORDER DATA ──
    fetch('../PHP/get_order.php?order_id=' + orderId)
        .then(res => res.json())
        .then(data => {
            if (!data.success) {
                alert("Order not found.");
                window.location.href = "ordermanagement.html";
                return;
            }

            let order = data.order;

            // Fill breadcrumb
            document.getElementById("breadcrumb-order-number").textContent = "Order #" + order.order_id;

            // Fill form fields
            document.getElementById("input-name").value     = order.customer_name  || "";
            document.getElementById("input-phone").value    = order.phone          || "";
            document.getElementById("input-email").value    = order.email          || "";
            document.getElementById("input-address").value  = order.address        || "";
            document.getElementById("input-city").value     = order.city           || "";
            document.getElementById("input-province").value = order.province       || "";
            document.getElementById("input-status").value   = order.order_status   || "";
        })
        .catch(function () {
            alert("Failed to load order.");
        });

    // ── SAVE CHANGES ──
    document.getElementById("edit-order-form").addEventListener("submit", function (e) {
        e.preventDefault();

        let body = new URLSearchParams();
        body.append("order_id",      orderId);
        body.append("customer_name", document.getElementById("input-name").value);
        body.append("phone",         document.getElementById("input-phone").value);
        body.append("email",         document.getElementById("input-email").value);
        body.append("address",       document.getElementById("input-address").value);
        body.append("city",          document.getElementById("input-city").value);
        body.append("province",      document.getElementById("input-province").value);
        body.append("order_status",  document.getElementById("input-status").value);

        fetch('../PHP/update_order.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString()
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Order updated successfully!");
                window.location.href = "ordermanagement.html";
            } else {
                alert("Failed to update: " + (data.message || "Unknown error"));
            }
        })
        .catch(function () {
            alert("Something went wrong.");
        });
    });

    // ── CANCEL BUTTON ──
    document.getElementById("cancel-btn-top").addEventListener("click", function () {
        window.location.href = "ordermanagement.html";
    });

});