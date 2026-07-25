// ══════════════════════════════════════════
// AUTH GUARD + PROFILE NOTIF — Jozan Store
// ══════════════════════════════════════════

function isLoggedIn() {
  // Cukup cek isLoggedIn saja — userName bisa kosong untuk admin
  return localStorage.getItem('isLoggedIn') === 'true';
}

function getProfileStorageKey() {
  const userId = localStorage.getItem('userId');
  return userId ? `jozanProfile_${userId}` : 'jozanProfile_guest';
}

function isProfileComplete() {
  const p = getProfile();
  return !!(p.phone && p.address && p.birthdate);
}

function getProfile() {
  return JSON.parse(localStorage.getItem(getProfileStorageKey()) || '{}');
}

function saveProfile(data) {
  const current = getProfile();
  localStorage.setItem(getProfileStorageKey(), JSON.stringify({ ...current, ...data }));
}

function showProfileBanner() {
  if (!isLoggedIn()) return;
  if (isProfileComplete()) return;
  if (document.getElementById('profile-banner')) return;

  const p = getProfile();
  const missing = [];
  if (!p.phone)     missing.push('Nomor Telepon');
  if (!p.address)   missing.push('Alamat');
  if (!p.birthdate) missing.push('Tanggal Lahir');

  const banner = document.createElement('div');
  banner.id = 'profile-banner';
  banner.innerHTML = `
    <div style="
      position:fixed; bottom:20px; right:20px; z-index:9999;
      background:linear-gradient(135deg,#1e1b4b,#1e3a8a); color:white;
      border-radius:18px; padding:16px 20px;
      box-shadow:0 8px 32px rgba(37,99,235,.4);
      max-width:320px; font-family:'Plus Jakarta Sans',sans-serif;
      border:1px solid rgba(255,255,255,.15);
      animation: slideInBanner .4s cubic-bezier(.34,1.56,.64,1) both;
    ">
      <style>
        @keyframes slideInBanner {
          from { opacity:0; transform:translateY(20px) scale(.95); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
      </style>
      <div style="display:flex;align-items:flex-start;gap:12px;">
        <div style="font-size:1.4rem;flex-shrink:0;margin-top:1px;">👤</div>
        <div style="flex:1;">
          <div style="font-weight:800;font-size:0.88rem;margin-bottom:4px;">Lengkapi Profil Kamu!</div>
          <div style="font-size:0.75rem;opacity:.8;line-height:1.5;margin-bottom:12px;">
            <strong>${missing.join(', ')}</strong> belum diisi.
          </div>
          <div style="display:flex;gap:8px;">
            <a href="profile.html" style="
              background:white;color:#1e3a8a;border-radius:8px;
              padding:7px 14px;font-size:0.75rem;font-weight:800;
              text-decoration:none;
            ">Lengkapi →</a>
            <button onclick="document.getElementById('profile-banner').remove()" style="
              background:rgba(255,255,255,.15);color:white;border:none;
              border-radius:8px;padding:7px 12px;font-size:0.75rem;font-weight:700;
              cursor:pointer;font-family:inherit;
            ">Nanti</button>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(banner);
  setTimeout(() => { if (banner.parentNode) banner.remove(); }, 8000);
}

function requireLoginForCart(callback) {
  if (!isLoggedIn()) {
    localStorage.setItem('redirectAfterLogin', window.location.href);
    Swal.fire({
      background: 'linear-gradient(135deg,#0f172a,#1e1b4b)',
      color: '#e2e8f0',
      iconHtml: '<div style="font-size:2.2rem">🔐</div>',
      customClass: { icon: 'no-border-icon' },
      title: '<span style="font-size:1.1rem;font-weight:800;color:white;">Login Dulu Yuk!</span>',
      html: `<div style="font-size:.84rem;color:rgba(255,255,255,.6);line-height:1.7;">
        Kamu perlu login untuk menambahkan<br>produk ke keranjang 🛒
      </div>`,
      confirmButtonText: '🚀 Login Sekarang',
      confirmButtonColor: '#4f46e5',
      showCancelButton: true,
      cancelButtonText: 'Batal',
      cancelButtonColor: '#334155',
      showClass: { popup: 'animate__animated animate__fadeInDown animate__faster' },
    }).then(r => {
      if (r.isConfirmed) window.location.href = 'login.html';
    });
    return false;
  }
  if (typeof callback === 'function') callback();
  return true;
}

// Sinkronkan cache profil lokal dari server, lalu tampilkan banner
async function syncProfileThenBanner() {
  if (!isLoggedIn()) return;
  const token = localStorage.getItem('token');
  if (!token) { setTimeout(showProfileBanner, 1800); return; }

  try {
    const res = await fetch('http://localhost:3000/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      const u = data.user || {};
      // Tulis cache lokal sesuai data server
      saveProfile({
        phone:     u.phone     || '',
        address:   u.address   || '',
        birthdate: u.birthdate || '',
      });
    }
  } catch (e) {
    // Server offline → gunakan cache lokal apa adanya
  }

  showProfileBanner();
}

document.addEventListener('DOMContentLoaded', function() {
  setTimeout(syncProfileThenBanner, 1800);
});