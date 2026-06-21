document.addEventListener("DOMContentLoaded", function () {

    const userMap = {}; // ✅ store users by id

    loadUsers();

    // ================= LOAD ALL USERS =================
    function loadUsers() {
        let xhr = new XMLHttpRequest();
        xhr.open("GET", "../PHP/user.php?action=get_all", true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                let data;
                try {
                    data = JSON.parse(xhr.responseText);
                } catch (e) {
                    console.error("Invalid JSON:", xhr.responseText);
                    document.getElementById("userTableBody").innerHTML =
                        `<tr><td colspan="7" class="empty-state">Failed to parse server response.</td></tr>`;
                    return;
                }

                if (!Array.isArray(data) || data.length === 0) {
                    document.getElementById("userTableBody").innerHTML =
                        `<tr><td colspan="7" class="empty-state">No users found.</td></tr>`;
                    return;
                }

                let rows = "";
                data.forEach(function (u) {
                    userMap[u.id] = u; // ✅ save user object

                    rows += `
                        <tr>
                            <td class="muted">#${u.id}</td>
                            <td>${u.user_legacy_id || "—"}</td>
                            <td>${u.email || "—"}</td>
                            <td>${u.phone || "—"}</td>
                            <td>${u.address || "—"}</td>
                            <td>${u.bank_name || "—"}</td>
                            <td>
                                <div class="action-btns">
                                    <button class="btn-edit" onclick="openEditModal(${u.id})">
                                        <i class="fa-solid fa-pen"></i> Edit
                                    </button>
                                    <button class="btn-delete" onclick="deleteUser(${u.id})">
                                        <i class="fa-solid fa-trash"></i> Delete
                                    </button>
                                </div>
                            </td>
                        </tr>`;
                });

                document.getElementById("userTableBody").innerHTML = rows;
            }
        };

        xhr.onerror = function () {
            console.error("Request failed.");
        };

        xhr.send();
    }

    // ================= SEARCH FILTER =================
    document.getElementById("searchInput").addEventListener("input", function () {
        let val = this.value.toLowerCase();
        document.querySelectorAll("#userTableBody tr").forEach(function (row) {
            row.style.display =
                row.textContent.toLowerCase().includes(val) ? "" : "none";
        });
    });

    // ================= OPEN ADD MODAL =================
    window.openAddModal = function () {
        document.getElementById("modalTitle").textContent = "Add New User";
        document.getElementById("userId").value = "";
        clearForm();
        document.getElementById("modalOverlay").classList.add("open");
    };

    // ================= OPEN EDIT MODAL =================
    window.openEditModal = function (id) {
        let u = userMap[id]; // ✅ look up by id, no JSON in HTML
        if (!u) return;

        document.getElementById("modalTitle").textContent          = "Edit User";
        document.getElementById("userId").value                    = u.id;
        document.getElementById("f_user_legacy_id").value          = u.user_legacy_id      || "";
        document.getElementById("f_email").value                   = u.email               || "";
        document.getElementById("f_phone").value                   = u.phone               || "";
        document.getElementById("f_password").value                = "";
        document.getElementById("f_address").value                 = u.address             || "";
        document.getElementById("f_bank_name").value               = u.bank_name           || "";
        document.getElementById("f_account_holder_name").value     = u.account_holder_name || "";
        document.getElementById("f_card_number").value             = u.card_number         || "";
        document.getElementById("f_card_type").value               = u.card_type           || "";
        document.getElementById("modalOverlay").classList.add("open");
    };

    // ================= CLOSE MODAL =================
    window.closeModal = function () {
        document.getElementById("modalOverlay").classList.remove("open");
    };

    // ================= SAVE USER =================
    window.saveUser = function () {
        let id     = document.getElementById("userId").value;
        let action = id ? "update" : "add";

        let formData = new FormData();
        formData.append("action",               action);
        formData.append("id",                   id);
        formData.append("user_legacy_id",       document.getElementById("f_user_legacy_id").value);
        formData.append("email",                document.getElementById("f_email").value);
        formData.append("phone",                document.getElementById("f_phone").value);
        formData.append("password",             document.getElementById("f_password").value);
        formData.append("address",              document.getElementById("f_address").value);
        formData.append("bank_name",            document.getElementById("f_bank_name").value);
        formData.append("account_holder_name",  document.getElementById("f_account_holder_name").value);
        formData.append("card_number",          document.getElementById("f_card_number").value);
        formData.append("card_type",            document.getElementById("f_card_type").value);

        let xhr = new XMLHttpRequest();
        xhr.open("POST", "../PHP/user.php", true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                let response = xhr.responseText.trim();
                let success  = response === "success";
                closeModal();
                showMsg(success ? "User saved successfully!" : response, success);
                if (success) loadUsers();
            }
        };

        xhr.send(formData);
    };

    // ================= DELETE USER =================
    window.deleteUser = function (id) {
        if (!confirm("Are you sure you want to delete this user?")) return;

        let formData = new FormData();
        formData.append("action", "delete");
        formData.append("id",     id);

        let xhr = new XMLHttpRequest();
        xhr.open("POST", "../PHP/user.php", true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                let success = xhr.responseText.trim() === "success";
                showMsg(success ? "User deleted successfully!" : xhr.responseText, success);
                if (success) loadUsers();
            }
        };

        xhr.send(formData);
    };

    // ================= CLEAR FORM =================
    function clearForm() {
        [
            "f_user_legacy_id",
            "f_email",
            "f_phone",
            "f_password",
            "f_address",
            "f_bank_name",
            "f_account_holder_name",
            "f_card_number",
            "f_card_type"
        ].forEach(function (id) {
            let el = document.getElementById(id);
            if (el) el.value = "";
        });
    }

    // ================= SHOW MESSAGE =================
    function showMsg(text, success) {
        let msg = document.getElementById("msg");
        msg.textContent = text;
        msg.className   = "msg " + (success ? "success" : "error");
        setTimeout(function () { msg.className = "msg"; }, 3000);
    }

});