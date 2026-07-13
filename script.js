// DATA MASTER MENU CAFE (SUDAH DIPERBAIKI TOTAL - DIJAMIN MUNCUL SEMUA)
const menuData = {
    minuman: [
        { id: 'm1', name: 'Espresso', price: 18000, img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500&auto=format&fit=crop&q=60' },
        { id: 'm2', name: 'Americano', price: 15000, img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60' },
        { id: 'm3', name: 'Cappuccino', price: 20000, img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=60' },
        { id: 'm4', name: 'Cafe Latte', price: 25000, img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60' },
        { id: 'm5', name: 'Vanilla Latte', price: 20000, img: 'https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=500&auto=format&fit=crop&q=60' },
        { id: 'm6', name: 'Caramel Latte', price: 20000, img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fc9f?w=500&auto=format&fit=crop&q=60' },
        { id: 'm8', name: 'Hazelnut Latte', price: 25000, img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&auto=format&fit=crop&q=60' },
        { id: 'm9', name: 'Matcha Latte', price: 22000, img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60' },
        { id: 'm10', name: 'Chocolate', price: 20000, img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&auto=format&fit=crop&q=60' },
        { id: 'm12', name: 'Lemon Tea', price: 12000, img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60' },
        { id: 'm13', name: 'Lychee Tea', price: 14000, img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60' },
        { id: 'm14', name: 'Ice Coffee Milk', price: 23000, img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60' },
        { id: 'm15', name: 'Mineral Water', price: 5000, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&auto=format&fit=crop&q=60' }
    ],
    makanan: [
        { id: 'f4', name: 'Spaghetti Bolognese', price: 40000, img: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=500&auto=format&fit=crop&q=60' },
        { id: 'f5', name: 'Nasi Goreng Special', price: 35000, img: 'https://images.unsplash.com/photo-1612241491746-73147ba81515?w=500&auto=format&fit=crop&q=60' },
        { id: 'f7', name: 'Sandwich', price: 28000, img: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=500&auto=format&fit=crop&q=60' },
        { id: 'f8', name: 'Toast Bread', price: 22000, img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60' },
        { id: 'f9', name: 'Croissant', price: 20000, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60' },
        { id: 'f10', name: 'Donut', price: 15000, img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop&q=60' },
        { id: 'f11', name: 'Brownies', price: 20000, img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60' },
        { id: 'f12', name: 'Cheesecake', price: 28000, img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60' },
        { id: 'f13', name: 'Tiramisu', price: 30000, img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=60' },
  
    ]
};

// KONEKSI UTAMA NOMOR WHATSAPP (Ditargetkan ke Nomor Anda)
const CAFE_WA_NUMBER = "628986464850"; 

let cart = [];

// DOM Elements
const menuMinumanContainer = document.getElementById('menu-minuman');
const menuMakananContainer = document.getElementById('menu-makanan');
const cartTableBody = document.querySelector('#cartTable tbody');
const tableNumberSelect = document.getElementById('tableNumber');
const orderForm = document.getElementById('orderForm');
const paymentMethodSelect = document.getElementById('paymentMethod');
const paymentInstructionsDiv = document.getElementById('paymentInstructions');

// Ringkasan Pembayaran DOM
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryTax = document.getElementById('summaryTax');
const summaryService = document.getElementById('summaryService');
const summaryGrandTotal = document.getElementById('summaryGrandTotal');

// Buttons DOM
const btnSubmitOrder = document.getElementById('btnSubmitOrder');
const btnResetForm = document.getElementById('btnResetForm');
const btnPrintReceipt = document.getElementById('btnPrintReceipt');

// ==========================================
// INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderMenuCard();
    generateTableOptions();
    setTodayDate();
    setupMobileMenu();
    setupScrollAnimation();
    setupPaymentMethodListener();
});

function formatRupiah(number) {
    return 'Rp' + number.toLocaleString('id-ID');
}

function setTodayDate() {
    const now = new Date();
    const day = ("0" + now.getDate()).slice(-2);
    const month = ("0" + (now.getMonth() + 1)).slice(-2);
    const today = now.getFullYear() + "-" + (month) + "-" + (day);
    document.getElementById('orderDate').value = today;

    const hours = ("0" + now.getHours()).slice(-2);
    const minutes = ("0" + now.getMinutes()).slice(-2);
    document.getElementById('orderTime').value = hours + ":" + minutes;
}

function generateTableOptions() {
    for (let i = 1; i <= 20; i++) {
        const option = document.createElement('option');
        option.value = `Meja ${i}`;
        option.textContent = `Meja ${i}`;
        tableNumberSelect.appendChild(option);
    }
}

// ==========================================
// RENDER MENU CARDS
// ==========================================
function renderMenuCard() {
    menuMinumanContainer.innerHTML = '';
    menuMakananContainer.innerHTML = '';

    menuData.minuman.forEach(item => {
        menuMinumanContainer.innerHTML += createCardHTML(item);
    });
    menuData.makanan.forEach(item => {
        menuMakananContainer.innerHTML += createCardHTML(item);
    });
}

function createCardHTML(item) {
    return `
        <div class="menu-card">
            <img src="${item.img}" alt="${item.name}" class="menu-img" onerror="this.src='https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500'">
            <div class="menu-info">
                <div>
                    <h4 class="menu-name">${item.name}</h4>
                    <p class="menu-price">${formatRupiah(item.price)}</p>
                </div>
                <button class="btn btn-primary" onclick="addToCart('${item.id}', '${item.name}', ${item.price})">Tambah</button>
            </div>
        </div>
    `;
}

// ==========================================
// METODE PEMBAYARAN INTERAKTIF
// ==========================================
function setupPaymentMethodListener() {
    paymentMethodSelect.addEventListener('change', () => {
        const value = paymentMethodSelect.value;
        if (!value) {
            paymentInstructionsDiv.style.display = 'none';
            paymentInstructionsDiv.innerHTML = '';
            return;
        }

        paymentInstructionsDiv.style.display = 'block';
        if (value === 'Tunai / Kasir') {
            paymentInstructionsDiv.innerHTML = `
                <strong>📍 Pembayaran Tunai:</strong><br>
                Silakan lakukan pembayaran langsung di kasir setelah mengirimkan pesanan ke WhatsApp. Sebutkan nama Anda kepada kasir.
            `;
        } else if (value === 'QRIS') {
            paymentInstructionsDiv.innerHTML = `
                <strong>📱 Pembayaran QRIS:</strong><br>
                Scan QRIS Nongki's Cafe di bawah ini menggunakan aplikasi pembayaran/e-wallet Anda:<br>
                <div style="text-align:center; margin:10px 0;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=NONGKIS_COFFEE_AND_CHILL" alt="QRIS Code" style="border: 2px solid #4A2C11; border-radius:5px;">
                </div>
                *Harap simpan bukti pembayaran dan kirimkan screenshot bukti transfer tersebut di chat WhatsApp.
            `;
        } else if (value === 'Transfer Bank') {
            paymentInstructionsDiv.innerHTML = `
                <strong>💳 Pembayaran Transfer Bank:</strong><br>
                Kirim pembayaran ke salah satu rekening resmi kami:<br>
                • <strong>Bank BCA:</strong> 8103316195 (a/n Nongki's Cafe)<br>
                *Kirimkan bukti transfer sah Anda melalui chat WhatsApp.
            `;
        }
    });
}

// ==========================================
// KERANJANG & CART LOGIC
// ==========================================
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ id, name, price, qty: 1 });
    }
    updateCartTable();
}

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            removeItem(id);
            return;
        }
    }
    updateCartTable();
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartTable();
}

function updateCartTable() {
    cartTableBody.innerHTML = '';

    if (cart.length === 0) {
        cartTableBody.innerHTML = `
            <tr id="emptyCartRow">
                <td colspan="6" style="text-align: center; color: #888;">Belum ada menu yang dipilih. Klik "Tambah" pada menu di atas.</td>
            </tr>
        `;
        summarySubtotal.textContent = 'Rp 0';
        summaryTax.textContent = 'Rp 0';
        summaryService.textContent = 'Rp 0';
        summaryGrandTotal.textContent = 'Rp 0';
        btnPrintReceipt.disabled = true;
        return;
    }

    let subtotal = 0;
    cart.forEach((item, index) => {
        const itemSubtotal = item.price * item.qty;
        subtotal += itemSubtotal;

        const row = `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${item.name}</strong></td>
                <td>${formatRupiah(item.price)}</td>
                <td>
                    <div class="qty-control">
                        <button class="btn-qty" type="button" onclick="changeQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="btn-qty" type="button" onclick="changeQty('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td>${formatRupiah(itemSubtotal)}</td>
                <td>
                    <button class="btn-del-item" type="button" onclick="removeItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `;
        cartTableBody.innerHTML += row;
    });

    const tax = subtotal * 0.10;
    const service = subtotal * 0.05;
    const grandTotal = subtotal + tax + service;

    summarySubtotal.textContent = formatRupiah(subtotal);
    summaryTax.textContent = formatRupiah(tax);
    summaryService.textContent = formatRupiah(service);
    summaryGrandTotal.textContent = formatRupiah(grandTotal);
}

// ==========================================
// SUBMIT PESANAN OTOMATIS KE WHATSAPP 08986464850
// ==========================================
btnSubmitOrder.addEventListener('click', () => {
    const customerName = document.getElementById('customerName').value.trim();
    const customerPhone = document.getElementById('customerPhone').value.trim();
    const tableNumber = tableNumberSelect.value;
    const paymentMethod = paymentMethodSelect.value;
    const orderDate = document.getElementById('orderDate').value;
    const orderTime = document.getElementById('orderTime').value;
    const orderNotes = document.getElementById('orderNotes').value.trim();

    if (customerName === "") {
        alert("Gagal: Nama Pelanggan wajib diisi!");
        return;
    }
    if (customerPhone === "") {
        alert("Gagal: Nomor HP wajib diisi!");
        return;
    }
    if (tableNumber === "") {
        alert("Gagal: Anda belum memilih Nomor Meja!");
        return;
    }
    if (paymentMethod === "") {
        alert("Gagal: Anda belum memilih Metode Pembayaran!");
        return;
    }
    if (cart.length === 0) {
        alert("Gagal: Keranjang belanja kosong! Silakan pilih makanan atau minuman terlebih dahulu.");
        return;
    }

    let subtotal = 0;
    let itemText = "";
    cart.forEach((item, index) => {
        const totalItemPrice = item.price * item.qty;
        subtotal += totalItemPrice;
        itemText += `${index + 1}. ${item.name} (x${item.qty}) - ${formatRupiah(totalItemPrice)}\n`;
    });

    const tax = subtotal * 0.10;
    const service = subtotal * 0.05;
    const grandTotal = subtotal + tax + service;

    // STRUKTUR PESAN WHATSAPP YANG DIKIRIM KE NO WA KAFE Anda
    const waMessage = 
`☕ *PESANAN BARU - NONGKI'S COFFEE AND CHILL* ☕
--------------------------------------------------
*Detail Pelanggan:*
• Nama: ${customerName}
• No HP: ${customerPhone}
• Meja: ${tableNumber}
• Waktu: ${orderDate} pukul ${orderTime}
• Metode Bayar: ${paymentMethod}

*Daftar Menu Yang Dipesan:*
${itemText}
*Rincian Pembayaran:*
• Subtotal: ${formatRupiah(subtotal)}
• Pajak (10%): ${formatRupiah(tax)}
• Layanan (5%): ${formatRupiah(service)}
--------------------------------------------------
*TOTAL HARUS DIBAYAR: ${formatRupiah(grandTotal)}*
--------------------------------------------------
*Catatan Tambahan:*
"${orderNotes ? orderNotes : '-'}"

_Mohon pesanan segera diproses, terima kasih!_`;

    const waLink = `https://api.whatsapp.com/send?phone=${CAFE_WA_NUMBER}&text=${encodeURIComponent(waMessage)}`;
    
    alert("Pesanan berhasil dibuat! Anda akan dialihkan ke WhatsApp untuk mengirimkan rincian pesanan langsung.");
    window.open(waLink, '_blank');

    btnPrintReceipt.disabled = false; 
    btnPrintReceipt.scrollIntoView({ behavior: 'smooth' });
});

// RESET FORM & KERANJANG
btnResetForm.addEventListener('click', () => {
    if (confirm("Apakah Anda yakin ingin mengosongkan seluruh form dan pesanan?")) {
        resetAll();
    }
});

function resetAll() {
    orderForm.reset();
    paymentInstructionsDiv.style.display = 'none';
    paymentInstructionsDiv.innerHTML = '';
    cart = [];
    updateCartTable();
    setTodayDate();
}

// ==========================================
// ENGINE WINDOW.PRINT() UNTUK CETAK STRUK
// ==========================================
btnPrintReceipt.addEventListener('click', () => {
    const customerName = document.getElementById('customerName').value;
    const customerPhone = document.getElementById('customerPhone').value || '-';
    const tableNumber = tableNumberSelect.value;
    const paymentMethod = paymentMethodSelect.value;
    const orderDate = document.getElementById('orderDate').value;
    const orderTime = document.getElementById('orderTime').value;
    const orderNotes = document.getElementById('orderNotes').value;

    let subtotal = 0;
    const printItemsContainer = document.getElementById('p-items');
    printItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const itemSubtotal = item.price * item.qty;
        subtotal += itemSubtotal;

        printItemsContainer.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>x${item.qty}</td>
                <td>${formatRupiah(itemSubtotal)}</td>
            </tr>
        `;
    });

    const tax = subtotal * 0.10;
    const service = subtotal * 0.05;
    const grandTotal = subtotal + tax + service;

    document.getElementById('p-name').textContent = `${customerName} (${customerPhone})`;
    document.getElementById('p-table').textContent = tableNumber;
    document.getElementById('p-payment').textContent = paymentMethod;
    document.getElementById('p-datetime').textContent = `${orderDate} / ${orderTime}`;
    document.getElementById('p-subtotal').textContent = formatRupiah(subtotal);
    document.getElementById('p-tax').textContent = formatRupiah(tax);
    document.getElementById('p-service').textContent = formatRupiah(service);
    document.getElementById('p-grand').textContent = formatRupiah(grandTotal);
    document.getElementById('p-notes').textContent = orderNotes ? `Catatan: "${orderNotes}"` : '';

    window.print();
});

// ==========================================
// SUBMIT KRITIK & SARAN KE WHATSAPP 08986464850
// ==========================================
document.getElementById('feedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fbName = document.getElementById('fbName').value.trim();
    const fbEmail = document.getElementById('fbEmail').value.trim();
    const fbMessage = document.getElementById('fbMessage').value.trim();

    const waFeedbackMessage = 
`📝 *KRITIK & SARAN PELANGGAN - NONGKI'S COFFEE* 📝
--------------------------------------------------
• Nama: ${fbName}
• Email: ${fbEmail}

*Pesan / Masukan:*
"${fbMessage}"
--------------------------------------------------
Terima kasih atas kepedulian Anda untuk kenyamanan kafe kami!`;

    const waFeedbackLink = `https://api.whatsapp.com/send?phone=${CAFE_WA_NUMBER}&text=${encodeURIComponent(waFeedbackMessage)}`;
    
    alert("Terima kasih atas masukannya! Klik OK untuk mengirimkan kritik dan saran Anda langsung ke WhatsApp Admin kami.");
    window.open(waFeedbackLink, '_blank');
    
    document.getElementById('feedbackForm').reset();
});

// ==========================================
// UI/UX EFFECTS & ANIMASI MENU MOBILE
// ==========================================
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenu');
    const navLinksList = document.getElementById('navLinks');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        navLinksList.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            navLinksList.classList.remove('active');
        });
    });
}

function setupScrollAnimation() {
    const animatedElements = document.querySelectorAll('.scroll-anim');
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}