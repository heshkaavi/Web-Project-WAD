document.addEventListener("DOMContentLoaded", function () {

    fetch('../PHP/faq_count.php')
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                document.getElementById('stat-faq').textContent = Number(data.total_faq).toLocaleString();
            }
        })
        .catch(function () {
            console.error("Failed to load FAQ count.");
        });

});