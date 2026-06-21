document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/total_users.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById('stat-total-members').textContent = Number(data.total_users).toLocaleString();
            }
        })
        .catch(function () {
            console.error("Failed to load total users.");
        });

});