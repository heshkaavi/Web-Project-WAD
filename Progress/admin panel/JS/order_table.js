document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/get_all_orders.php')
        .then(res => res.json())
        .then(data => {
            let tbody = document.querySelector(".orders-table tbody");

            if (!data.success || data.orders.length === 0) {
                tbody.innerHTML = '<tr><td colspan="6">No orders found.</td></tr>';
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
                        <td><span class="${statusLower}">${order.order_status}</span></td>
                        <td>
                            <button class="action-btn edit" data-id="${order.order_id}">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button class="action-btn delete" data-id="${order.order_id}">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
            });

            tbody.innerHTML = html;

            // ── EDIT BUTTON ──
            document.querySelectorAll(".action-btn.edit").forEach(btn => {
                btn.addEventListener("click", function () {
                    let orderId = this.getAttribute("data-id");
                    window.location.href = '../HTML/edit_order.html?order_id=' + orderId; // 👈 redirect
                });
            });

            // ── DELETE BUTTON ──
            document.querySelectorAll(".action-btn.delete").forEach(btn => {
                btn.addEventListener("click", function () {
                    let orderId = this.getAttribute("data-id");
                    let row = this.closest("tr");

                    if (!confirm("Delete order #" + orderId + "? This cannot be undone.")) {
                        return;
                    }

                    fetch('../PHP/delete_order.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: 'order_id=' + orderId
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            row.remove();
                        } else {
                            alert('Failed to delete: ' + (data.error || 'Unknown error'));
                        }
                    })
                    .catch(function () {
                        alert('Something went wrong deleting the order.');
                    });
                });
            });
        })
        .catch(function () {
            document.querySelector(".orders-table tbody").innerHTML = '<tr><td colspan="6">Failed to load orders.</td></tr>';
        });
});