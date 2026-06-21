document.addEventListener("DOMContentLoaded", function () {

    let userData = JSON.parse(localStorage.getItem("currentUserData"));

    if (!userData || !userData.email) {
        document.getElementById("tableBody").innerHTML = "<tr><td colspan='4'>Please log in to view orders.</td></tr>";
        return;
    }

    let userEmail = userData.email;

    fetch("Php/orders.php?email=" + userEmail)
        .then(res => res.json())
        .then(data => {
            if (data.status === "success" && data.orders.length > 0) {
                let html = "";
                data.orders.forEach(order => {
                    html += `
                        <tr>
                            <td>${order.order_id}</td>
                            <td>${order.customer_name}</td>
                            <td>Rs. ${parseFloat(order.total_amount).toLocaleString()}</td>
                            <td>${order.payment_method}</td>
                        </tr>
                    `;
                });
                document.getElementById("tableBody").innerHTML = html;
            } else {
                document.getElementById("tableBody").innerHTML = "<tr><td colspan='4'>No orders found.</td></tr>";
            }
        })
        .catch(function () {
            document.getElementById("tableBody").innerHTML = "<tr><td colspan='4'>Failed to load orders.</td></tr>";
        });
})