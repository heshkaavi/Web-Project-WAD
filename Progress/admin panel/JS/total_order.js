document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/total_orders.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById('stat-total-orders').textContent = Number(data.total_orders).toLocaleString();
            }
        })
        .catch(function () {
            console.error("Failed to load total orders.");
        });

});