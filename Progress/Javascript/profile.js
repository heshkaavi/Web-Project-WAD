// --- 1. CORE DATA AND CONFIGURATION STATE ---
let currentUserData = JSON.parse(localStorage.getItem("currentUserData")) || {};
let savedUserData = JSON.parse(localStorage.getItem("userData")) || [];
let savedBankingDetails = JSON.parse(localStorage.getItem("bankingDetails")) || [];
let bankingDetails = JSON.parse(localStorage.getItem("paymentDetails")) || {};

let indexOfCurrentUserData = savedUserData.findIndex(i => i.id == currentUserData.id);
let indexOfCurrentBankingData = savedBankingDetails.some(i => i.id == currentUserData.id) 
    ? savedBankingDetails.findIndex(i => i.id == currentUserData.id) 
    : savedBankingDetails.length;

const contactCard = document.getElementById("contact-card");
const bankingCard = document.getElementById("banking-card");

if (savedBankingDetails[0]){
    bankingDetails = savedBankingDetails.find(i => i.id == currentUserData.id);
}

const accountModal = document.getElementById("modal");
const bankingModal = document.getElementById('banking-modal');
const warning = document.getElementById("warning");
const logOut = document.getElementById("logOut");

// --- 2. FIXED DOM ELEMENT SELECTIONS ---
// Correctly selects your form element IDs from your HTML
const editProfileForm = document.getElementById("editProfileForm");
const editBankingForm = document.getElementById("banking-form"); 

// Selects both <p class="message"></p> blocks as an indexable array
const message = Array.from(document.getElementsByClassName("message"));

const phonePattern = /^\d{10}$/;
const cardNumPattern = /^\d{16}$/;

// --- 3. MODAL AND UTILITY FUNCTIONS ---
function openEdit() { accountModal.style.display = "flex"; }
function closeEdit() { accountModal.style.display = "none"; }
function openBankingModal() { bankingModal.style.display = 'flex'; }
function closeBankingModal() { bankingModal.style.display = 'none'; }
function warnUser() { warning.style.display = 'flex'; }
function closeWarning(){ warning.style.display = 'none'; }
function warnLogOut(){ logOut.style.display = 'flex'; }
function closeWarningLogOut(){ logOut.style.display = 'none'; }

function exitProfile (){
    localStorage.removeItem("state");
    localStorage.removeItem("currentUserData");
    localStorage.removeItem("paymentDetails");
    window.location.href = "las login.html";
}

// --- 4. DYNAMIC VIEW CARDS DISPLAY GENERATION ---
let elementsUser = `
    <div class="avatar-circle">
        <img src="Image/avatar 1.png" alt="profile picture" class="avatar-image">
    </div>
    <h2 class="card-title">CONTACT DETAILS</h2>
    <div class="detail-item">
        <i class="fas fa-phone-alt"></i>
        <span>Phone Number: ${currentUserData.phone || ""} </span>
    </div>
    <div class="detail-item">
        <i class="far fa-envelope"></i>
        <span>Email Address: ${currentUserData.email || ""} </span>
    </div>
    <div class="detail-item">
        <i class="fas fa-phone-alt"></i>
        <span>Address: ${currentUserData.address ? currentUserData.address : ""}</span>
    </div>
    <div class="edit-profile-btn">
        <button class="edit-profile-btn" onclick="openEdit()">EDIT PROFILE</button>
    </div>`;
contactCard.innerHTML = elementsUser;

if (bankingDetails){
    let elementsBank = `
    <h2 class="card-title">BANKING DETAILS</h2>
    <div class="detail-item">
        <i class="fas fa-university"></i>
        <span>Bank Name: ${bankingDetails.bankName ? bankingDetails.bankName : ""}</span>
    </div>
    <div class="detail-item">
        <i class="far fa-user"></i>
        <span>Account Holder's Name: ${bankingDetails.accountHolderName ? bankingDetails.accountHolderName : ""}</span>
    </div>
    <div class="detail-item">
        <i class="far fa-credit-card"></i>
        <span>Card Number: ${bankingDetails.cardNumber ? bankingDetails.cardNumber : ""}</span>
    </div>
    <div class="detail-item">
        <i class="fas fa-credit-card"></i>
        <span>Card Type: ${bankingDetails.cardType ? bankingDetails.cardType : ""}</span>
    </div>
    <div class="edit-details-btn">
        <button class="edit-details-btn" onclick="openBankingModal()">EDIT DETAILS</button>
    </div>`;
    bankingCard.innerHTML = elementsBank;
}

// --- 5. AJAX DATA MODIFICATION & SERVER FETCH LISTENERS ---

// A. Profile Contacts Sync
editProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userDataObj = {
        action: "update_profile",
        id: currentUserData.id,
        email: document.getElementById('profileEmail').value.trim() || currentUserData.email,
        phone: document.getElementById('profileNumber').value.trim() || currentUserData.phone,
        address: document.getElementById('profileAddress').value.trim() || (currentUserData.address || "")
    };

    if (document.getElementById('profileNumber').value.trim() !== "") {
        if (!phonePattern.test(userDataObj.phone)) {
            message[0].innerHTML = "Enter a valid phone number, Example:- 077 874 7878";
            return;
        } 
    }

    fetch("Php/update-profile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userDataObj)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
            userDataObj.password = currentUserData.password; 
            localStorage.setItem("currentUserData", JSON.stringify(userDataObj));
            savedUserData[indexOfCurrentUserData] = userDataObj;
            localStorage.setItem("userData", JSON.stringify(savedUserData));
            window.location.reload(); 
        } else {
            message[0].innerHTML = data.message;
        }
    })
    .catch(err => console.error("Profile Backend Write Exception:", err));
});

// B. Banking Details Sync
editBankingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const bankingDataObj = {
        action: "update_banking",
        id: currentUserData.id,
        bankName: document.getElementById('bankName').value.trim() || (bankingDetails.bankName || ""),
        accountHolderName: document.getElementById('accountHolderName').value.trim() || (bankingDetails.accountHolderName || ""),
        cardNumber: document.getElementById('cardNumber').value.trim() || (bankingDetails.cardNumber || ""),
        cardType: document.getElementById('cardType').value.trim() || (bankingDetails.cardType || "")
    };

    if (document.getElementById('cardNumber').value.trim() !== "") {
        if (!cardNumPattern.test(bankingDataObj.cardNumber)) {
            message[1].innerHTML = "Enter a Valid Bank Card Number";
            return;
        } 
    }

    fetch("Php/update-profile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bankingDataObj)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
            localStorage.setItem("paymentDetails", JSON.stringify(bankingDataObj));
            savedBankingDetails[indexOfCurrentBankingData] = bankingDataObj;
            localStorage.setItem("bankingDetails", JSON.stringify(savedBankingDetails));
            window.location.reload();
        } else {
            message[1].innerHTML = data.message;
        }
    })
    .catch(err => console.error("Banking Backend Write Exception:", err));
});

// C. Drop Profile Data Record Execution
function deleteAccount(){
    const payload = {
        action: "delete_account",
        id: currentUserData.id
    };

    fetch("Php/update-profile.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === "success") {
            localStorage.removeItem("userData");
            localStorage.removeItem("bankingDetails");
            localStorage.removeItem("state");
            localStorage.removeItem("currentUserData");
            localStorage.removeItem("paymentDetails");
            window.location.href = "las login.html";
        } else {
            alert("Error purging user database entry: " + data.message);
        }
    })
    .catch(err => console.error("Purge Connection Error Failure:", err));
}