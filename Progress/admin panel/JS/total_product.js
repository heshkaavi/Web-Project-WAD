document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/total_products.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById('stat-products').textContent = Number(data.total_products).toLocaleString();
            }
        })
        .catch(function () {
            console.error("Failed to load total products.");
        });

});