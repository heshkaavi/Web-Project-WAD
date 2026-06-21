document.addEventListener("DOMContentLoaded", function () {

    let userData = JSON.parse(localStorage.getItem("currentUserData"));

    if (!userData || !userData.email) {
        document.getElementById("order-list").innerHTML = "<p>Please log in to view orders.</p>";
        return;
    }

    let userEmail = userData.email;

    fetch("Php/get-orders.php?email=" + userEmail)
        .then(res => res.json())
        .then(data => {
            let html = "";

            if (data.orders.length === 0) {
                html = "<p>No orders found.</p>";
            } else {
                data.orders.forEach(order => {
                    html += `
                        <div class="tracking-item">
                            <div class="card-detail">${order.order_id}</div>
                            <div class="card-detail">Rs. ${order.total_amount}</div>
                            <div class="card-detail">${order.order_status}</div>
                        </div>
                        <div class="row-separator"></div>
                    `;
                });
            }

            document.getElementById("order-list").innerHTML = html;
        })
        .catch(function () {
            document.getElementById("order-list").innerHTML = "<p>Failed to load orders.</p>";
        });
});