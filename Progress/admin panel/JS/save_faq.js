document.addEventListener("DOMContentLoaded", function () {

    // ================= OPEN / CLOSE MODAL =================
    window.openAddModal = function () {
        document.getElementById("faqSubject").value  = "";
        document.getElementById("faqQuestion").value = "";
        document.getElementById("faqAnswer").value   = "";
        clearFaqMsg();
        document.getElementById("faqModal").classList.add("open");
    };

    window.closeAddModal = function () {
        document.getElementById("faqModal").classList.remove("open");
    };

    // ================= SUBMIT NEW FAQ =================
    window.submitFaq = function () {
        let subject  = document.getElementById("faqSubject").value.trim();
        let question = document.getElementById("faqQuestion").value.trim();
        let answer   = document.getElementById("faqAnswer").value.trim();

        if (question === "" || answer === "") {
            showFaqMsg("Question and answer are required.", false);
            return;
        }

        let xhr = new XMLHttpRequest();
        xhr.open("POST", "../PHP/save_faq.php", true);
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.onload = function () {
            if (xhr.status === 200) {
                let result;
                try {
                    result = JSON.parse(xhr.responseText);
                } catch (e) {
                    showFaqMsg("Unexpected server response.", false);
                    return;
                }

                if (result.success) {
                    showFaqMsg("FAQ created successfully!", true);
                    setTimeout(function () {
                        closeAddModal();
                        if (typeof window.loadFAQs === "function") {
                            window.loadFAQs();
                        }
                    }, 700);
                } else {
                    showFaqMsg(result.message || "Failed to create FAQ.", false);
                }
            }
        };

        xhr.onerror = function () {
            showFaqMsg("Request failed. Check your connection.", false);
        };

        xhr.send(JSON.stringify({ subject: subject, question: question, answer: answer }));
    };

    // ================= MODAL MESSAGE HELPERS =================
    function showFaqMsg(text, success) {
        let msg = document.getElementById("faqMsg");
        if (!msg) return;
        msg.textContent = text;
        msg.className   = "faq-msg " + (success ? "success" : "error");
    }

    function clearFaqMsg() {
        let msg = document.getElementById("faqMsg");
        if (!msg) return;
        msg.textContent = "";
        msg.className   = "faq-msg";
    }

});