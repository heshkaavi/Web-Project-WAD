document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/recent_orders.php')
        .then(res => res.json())
        .then(data => {
            let tbody = document.getElementById("recent-orders-body");

            if (!data.success || data.orders.length === 0) {
                tbody.innerHTML = '<tr><td colspan="5">No orders found.</td></tr>';
                return;
            }

            let html = "";
            data.orders.forEach(order => {
                let statusLower = order.order_status.toLowerCase();
                html += `
                    <tr>
                        <td>#ORD-${order.order_id}</td>
                        <td>${order.customer_name}</td>
                        <td>${order.city}</td>
                        <td>Rs. ${parseFloat(order.total_amount).toLocaleString()}</td>
                        <td><span class="${statusLower}"> ${order.order_status}</span></td>
                    </tr>
                `;
            });

            tbody.innerHTML = html;
        })
        .catch(function () {
            document.getElementById("recent-orders-body").innerHTML = '<tr><td colspan="5">Failed to load orders.</td></tr>';
        });
});