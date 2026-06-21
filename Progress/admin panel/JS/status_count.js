document.addEventListener("DOMContentLoaded", function () {
    loadOrderStats();
});

function loadOrderStats() {
    fetch('../PHP/status_count.php', {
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
    .then(data => {
        // Safely update text content using native DOM methods
        document.getElementById('stat-pending-orders').textContent = data.Pending;
        document.getElementById('stat-proceed-orders').textContent = data.Proceed;
        document.getElementById('stat-Canceled-orders').textContent = data.Canceled;
        document.getElementById('stat-completed-orders').textContent = data.Complete;
    })
    .catch(error => {
        console.error('Failed to load order stats:', error);
    });
}