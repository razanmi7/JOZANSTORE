// js/cart.js — Logika keranjang terpusat
// FIX: key keranjang sekarang per-user ("jozanCart_<userId>") supaya tidak
// kebawa-bawa ke akun lain saat ganti login di browser yang sama.
// Pengunjung yang belum login tetap pakai key umum "jozanCart_guest".

function getCartStorageKey() {
  const userId = localStorage.getItem('userId');
  return userId ? `jozanCart_${userId}` : 'jozanCart_guest';
}

// Migrasi satu kali: kalau masih ada data di key lama "jozanCart" (sebelum
// sistem per-user ini ada), pindahkan ke key user yang sedang login supaya
// tidak hilang, lalu hapus key lama.
(function migrateLegacyCart() {
  const legacy = localStorage.getItem('jozanCart');
  if (legacy === null) return;
  const newKey = getCartStorageKey();
  if (localStorage.getItem(newKey) === null) {
    localStorage.setItem(newKey, legacy);
  }
  localStorage.removeItem('jozanCart');
})();

function getCart() {
  return JSON.parse(localStorage.getItem(getCartStorageKey()) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(getCartStorageKey(), JSON.stringify(cart));
}

function addToCart(productId) {
  const products = window.products || [];
  if (products.length === 0) {
    // Data produk dari API belum siap (race condition saat halaman baru dibuka)
    if (typeof Swal !== 'undefined') {
      Swal.fire({ icon: 'info', title: 'Tunggu sebentar...', text: 'Data produk masih dimuat, coba lagi dalam beberapa detik.', timer: 1800, showConfirmButton: false });
    }
    return;
  }

  const item = products.find(p => p.id === productId);
  if (!item) return;

  const cart = getCart();
  const cartKey = `${productId}_nosize`;
  const existing = cart.find(c => c.cartKey === cartKey || c.id === productId);

  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({ ...item, qty: 1, cartKey });
  }

  saveCart(cart);
  updateCartBadge();

  // Pop notifikasi toast
  showCartToast(item.name);
}

function showCartToast(productName) {
  // Hapus toast lama kalau ada
  const existing = document.getElementById('cart-toast-popup');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'cart-toast-popup';
  toast.innerHTML = `
    <span style="font-size:1.2rem;">🛒</span>
    <div>
      <div style="font-weight:700;font-size:0.85rem;">Ditambahkan ke Keranjang!</div>
      <div style="font-size:0.75rem;opacity:0.85;margin-top:2px;">${productName}</div>
    </div>
    <button onclick="document.getElementById('cart-toast-popup').remove()" style="
      background:none;border:none;cursor:pointer;font-size:1rem;
      color:inherit;margin-left:auto;opacity:0.7;padding:0;
    ">✕</button>
  `;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: '99999',
    background: '#22c55e',
    color: '#fff',
    padding: '14px 18px',
    borderRadius: '14px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    maxWidth: '320px',
    animation: 'slideInToast 0.3s ease',
    fontFamily: 'inherit',
  });

  // Inject keyframe once
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes slideInToast {
        from { transform: translateY(20px); opacity: 0; }
        to   { transform: translateY(0);    opacity: 1; }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3000);
}

function removeFromCart(productId) {
  const cart = getCart().filter(c => c.id !== productId);
  saveCart(cart);
  if (typeof renderCartPage === 'function') renderCartPage();
}

function updateCartBadge() {
  const total = getCart().reduce((acc, item) => acc + (item.qty || 1), 0);
  document.querySelectorAll("#cart-count, #cart-count-idx, #cart-count-catalog").forEach(el => el.innerText = total);
}

function getCartTotal() {
  return getCart().reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
}

// ══════════════════════════════════════════════════════
// CHECKOUT — kirim order ke API
// ══════════════════════════════════════════════════════
async function submitOrder(orderData) {
    const token = localStorage.getItem('token');
    if (!token) {
        Swal.fire({ icon: 'warning', title: 'Login dulu!', text: 'Kamu harus login untuk checkout.' })
            .then(() => window.location.href = 'login.html');
        return null;
    }

    try {
        const res  = await fetch('http://localhost:3000/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });
        const data = await res.json();
        if (res.ok) return data.order;
        Swal.fire({ icon: 'error', title: 'Gagal buat order', text: data.message });
        return null;
    } catch (err) {
        console.error(err);
        return null;
    }
}

// ══════════════════════════════════════════════════════
// GET ORDERS — ambil riwayat pesanan dari API
// ══════════════════════════════════════════════════════
async function fetchOrders() {
    const token = localStorage.getItem('token');
    if (!token) return [];

    try {
        const res  = await fetch('http://localhost:3000/api/orders', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return await res.json();
    } catch (err) {
        console.error(err);
        return [];
    }
}