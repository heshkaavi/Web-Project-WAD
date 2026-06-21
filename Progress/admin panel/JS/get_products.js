document.addEventListener("DOMContentLoaded", function () {
    loadProducts();
});

function loadProducts() {
    const tbody = document.querySelector('#productsTable tbody');
    
    fetch('../PHP/get_products.php', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(response => {
        // Clear existing content (equivalent to tbody.empty())
        tbody.innerHTML = '';

        if (response.error) {
            tbody.innerHTML = '<tr><td colspan="5">Error: ' + response.error + '</td></tr>';
            return;
        }

        if (response.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">No products found.</td></tr>';
            return;
        }

        // Loop through products (equivalent to $.each)
        response.forEach(function (product) {
            const price = parseFloat(product.price).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

            const row = '<tr>' +
                '<td>' + product.name + '</td>' +
                '<td>' + product.quality + '</td>' +
                '<td>' + price + '</td>' +
                '<td><span class="stock">' + product.in_stock + '</span></td>' +
                '<td><button class="delete-btn" data-id="' + product.id + '"><i class="fa-solid fa-trash"></i></button></td>' +
                '</tr>';

            // Append row to the body
            tbody.insertAdjacentHTML('beforeend', row);
        });
    })
    .catch(error => {
        tbody.innerHTML = '<tr><td colspan="5">Request failed: ' + error.message + '</td></tr>';
    });
}