document.querySelectorAll(".action-btn.delete").forEach(btn => {
    btn.addEventListener("click", function () {
        let orderId = this.getAttribute("data-id");
        let row = this.closest("tr");

        if (!confirm("Delete order #" + orderId + "? This cannot be undone.")) {
            return;
        }

        fetch('../PHP/delete_order.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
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