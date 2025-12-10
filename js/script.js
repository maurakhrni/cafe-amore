const overlay = document.getElementById("overlay");
const searchPanel = document.getElementById("search-panel");
const cartPanel = document.getElementById("cart-panel");
const menuPanel = document.getElementById("menu-panel");

function openPanel(panel) {
    closeAllPanels();
    panel.classList.add("active");
    overlay.style.display = "block";
}

function closeAllPanels() {
    searchPanel.classList.remove("active");
    cartPanel.classList.remove("active");
    checkoutPanel.classList.remove("active"); 
    menuPanel.classList.remove("active");
    overlay.style.display = "none";
}


document.getElementById("open-search").onclick = () => {
    openPanel(searchPanel);
    setTimeout(() => searchInput.focus(), 200);
};

document.getElementById("open-cart").onclick = () => openPanel(cartPanel);
document.getElementById("open-menu").onclick = () => openPanel(menuPanel);

overlay.onclick = closeAllPanels;

document.querySelectorAll(".close-btn").forEach(btn => {
    btn.onclick = closeAllPanels;
});

// SEARCH FILTER MENU
const searchInput = document.querySelector("#search-panel .input-box");
const menuBoxes = document.querySelectorAll(".menu .box");

searchInput.addEventListener("input", () => {
    let keyword = searchInput.value.toLowerCase();
    let found = false;

    menuBoxes.forEach(box => {
        let itemName = box.querySelector("h3").textContent.toLowerCase();
        if (itemName.includes(keyword)) {
            box.style.display = "block";
            found = true;
        } else {
            box.style.display = "none";
        }
    });
});

// ENTER untuk melakukan pencarian
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        performSearch();
    }
});

document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });

let cart = [];
let cartCount = 0;

const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPrice = document.getElementById("cart-total-price");
const cartBadge = document.getElementById("cart-count");

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        const name = btn.dataset.name;
        const price = parseInt(btn.dataset.price);
        const image = btn.dataset.image;

        addItem(name, price, image);

        showAddedPopup(name);
    });
});

function addItem(name, price, image) {
    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({
            name,
            price,
            image,
            qty: 1
        });
    }

    updateCart();
}

function updateCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cartCount = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        cartCount += item.qty;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rp ${item.price.toLocaleString()}</p>

                    <div class="qty-control">
                        <button onclick="changeQty('${item.name}', 'minus')">-</button>
                        <span>${item.qty}</span>
                        <button onclick="changeQty('${item.name}', 'plus')">+</button>
                    </div>

                    <span class="remove-item" onclick="removeItem('${item.name}')">Remove</span>
                </div>
            </div>
        `;
    });

    cartTotalPrice.textContent = "Rp " + total.toLocaleString();

    if (cartCount > 0) {
        cartBadge.style.display = "inline-block";
        cartBadge.textContent = cartCount;
    } else {
        cartBadge.style.display = "none";
    }
}

function changeQty(name, action) {
    const item = cart.find(i => i.name === name);

    if (action === "plus") item.qty++;
    if (action === "minus") item.qty--;

    if (item.qty <= 0) {
        cart = cart.filter(i => i.name !== name);
    }

    updateCart();
}

function removeItem(name) {
    cart = cart.filter(i => i.name !== name);
    updateCart();
}

const checkoutPanel = document.getElementById("checkout-panel");
const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn.onclick = () => {
    if (cart.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    openPanel(checkoutPanel);
};

document.getElementById("send-wa").onclick = () => {

    let name = document.getElementById("cust-name").value;
    let address = document.getElementById("cust-address").value;
    let wa = document.getElementById("cust-wa").value;
    let note = document.getElementById("cust-note").value;

    if (name === "" || address === "" || wa === "") {
        alert("Semua data wajib diisi kecuali catatan!");
        return;
    }

    // Format detail pesanan
    let orderText = "*Detail Pesanan Cafe Amoré:*\n\n";

    cart.forEach(item => {
        orderText += `• ${item.name} x${item.qty} - Rp ${item.price.toLocaleString()}\n`;
    });

    // Total
    let totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    orderText += `\n*Total: Rp ${totalPrice.toLocaleString()}*\n\n`;

    // Data diri
    orderText += "*Data Pemesan:*\n";
    orderText += `Nama: ${name}\n`;
    orderText += `Alamat: ${address}\n`;
    orderText += `No. WA: ${wa}\n`;
    orderText += `Catatan: ${note ? note : "-"}\n\n`;

    orderText += "Terima kasih sudah memesan 💛";

    let encodedText = encodeURIComponent(orderText);

    let storeNumber = "6289503503263";

    window.location.href = `https://wa.me/${storeNumber}?text=${encodedText}`;
};

function showAddedPopup(itemName) {
    const popup = document.getElementById("added-popup");
    const popupText = document.getElementById("added-popup-text");

    popupText.textContent = `${itemName} ditambahkan ke keranjang`;
    popup.classList.add("active");

    setTimeout(() => {
        popup.classList.remove("active");
    }, 2000); // hilang setelah 2 detik
}

function performSearch() {
    let keyword = searchInput.value.toLowerCase();
    menuBoxes.forEach(box => {
        let itemName = box.querySelector("h3").textContent.toLowerCase();
        box.style.display = itemName.includes(keyword) ? "block" : "none";
    });

    // otomatis tutup search lalu scroll ke menu
    closeAllPanels();
    document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
}

// === FIX SLIDER ABOUT ===
let slideIndex = 0;
const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(index) {
    slider.style.transform = `translateX(-${index * 100}%)`;
}

document.querySelector(".next").addEventListener("click", () => {
    slideIndex = (slideIndex + 1) % totalSlides;
    showSlide(slideIndex);
});

document.querySelector(".prev").addEventListener("click", () => {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    showSlide(slideIndex);
});

// Auto slide 4 detik
setInterval(() => {
    slideIndex = (slideIndex + 1) % totalSlides;
    showSlide(slideIndex);
}, 4000);
