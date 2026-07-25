const API = 'http://localhost:3000/api';

async function register() {
  const name     = document.getElementById('name').value.trim();
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!name || !email || !password) {
    Swal.fire({ icon: 'warning', title: 'Lengkapi semua data!' });
    return;
  }

  const res  = await fetch(`${API}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();

  if (res.ok) {
    Swal.fire({ icon: 'success', title: 'Berhasil Daftar!', text: 'Silakan login.' })
      .then(() => window.location.href = 'login.html');
  } else {
    Swal.fire({ icon: 'error', title: data.message });
  }
}

async function login() {
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  const res  = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('token',    data.token);
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', data.user.name);
    localStorage.setItem('role',     data.user.role);

    if (data.user.role === 'admin') {
      window.location.href = 'dashboard.html';
    } else {
      Swal.fire({ icon: 'success', title: `Halo, ${data.user.name}!`, timer: 1200, showConfirmButton: false })
        .then(() => window.location.href = '../index.html');
    }
  } else {
    Swal.fire({ icon: 'error', title: data.message });
  }
}

function logout() {
  Swal.fire({
    title: 'Keluar dari Jozan Store?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Ya, Logout',
    cancelButtonText: 'Batal',
    confirmButtonColor: '#ef4444',
  }).then(r => {
    if (r.isConfirmed) {
      localStorage.clear();
      window.location.href = '../index.html';
    }
  });
}

function requireLogin() {
  if (!localStorage.getItem('token')) {
    window.location.href = 'login.html';
  }
}

function requireAdmin() {
  if (localStorage.getItem('role') !== 'admin') {
    window.location.href = '../index.html';
  }
}