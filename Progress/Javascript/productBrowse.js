let carParts = [];
let searchedParts = [];

const productGrid = document.getElementById("product-grid");
const clear = document.getElementById("clear");

// ================= LOAD PRODUCTS FROM DATABASE =================
function loadProducts() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", "Php/Browse-product.php?action=get_all", true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            try {
                carParts = JSON.parse(xhr.responseText);
            } catch (e) {
                console.error("Invalid JSON:", xhr.responseText);
                productGrid.innerHTML = `<center><h1>Failed to load products.</h1></center>`;
                return;
            }

            // If the user had a previous search stored, keep showing that;
            // otherwise show everything we just loaded.
            const stored = JSON.parse(localStorage.getItem("SearchedItems"));
            searchedParts = stored && stored.length ? stored : carParts;

            renderProducts(searchedParts);
        }
    };

    xhr.onerror = function () {
        console.error("Request failed.");
        productGrid.innerHTML = `<center><h1>Could not connect to the server.</h1></center>`;
    };

    xhr.send();
}

// ================= RENDER PRODUCT GRID =================
function renderProducts(list) {
    let element = ``;
    list.forEach(i => {
        element = element +
            `<a href="product-display.html">
                <div class="product-card" onclick="currentCarSelection(${i.id})">
                    <img src="${i.imageUrls[0] || ''}" alt="${i.name}">
                    <h3>${i.name}</h3>
                    <div class="price-tag">RS : ${i.price}/</div>
                </div>
            </a>`;
    });
    productGrid.innerHTML = element;
}

// ================= SEARCH =================
function search() {
    event.preventDefault();

    let searchResults = [];
    const value = document.getElementById("search-input").value.toLowerCase().trim();

    carParts.forEach(item => {
        const itemName = item.name.toLowerCase().trim();
        if (itemName.includes(value)) {
            searchResults.push(item);
        }
    });

    if (searchResults.length === 0) {
        productGrid.innerHTML = `<center><h1>The Item(s) You Searched For Are Unavailable</h1></center>`;
        clear.style.display = "inline-flex";
        return;
    } else {
        searchedParts = searchResults;
    }

    renderProducts(searchedParts);
    localStorage.setItem("SearchedItems", JSON.stringify(searchedParts));

    if (value) {
        clear.style.display = "inline-flex";
    } else {
        clear.style.display = "none";
    }
}

// ================= PRODUCT SELECTION =================
function currentCarSelection(id) {
    localStorage.setItem("currentCar", id);
}

// ================= CLEAR SEARCH =================
function clearSearch() {
    localStorage.removeItem("SearchedItems");
}

document.getElementById("clear").addEventListener("click", () => {
    clearSearch();
    location.reload();
});

// ================= INIT =================
loadProducts();