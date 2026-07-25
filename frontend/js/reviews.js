// ══════════════════════════════════════════════════════
// REVIEWS.JS — Sistem Ulasan & Rating Jozan Store
// ══════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════
// REVIEWS.JS — Sistem Ulasan & Rating Jozan Store
// (terhubung ke database via API, bukan localStorage lagi)
// ══════════════════════════════════════════════════════

const REVIEW_API = (typeof API !== 'undefined') ? API : 'http://localhost:3000/api';

/* ──────────────────────────────────────
   API HELPERS
────────────────────────────────────── */
async function fetchProductReviews(productId) {
  try {
    const res = await fetch(`${REVIEW_API}/reviews/${productId}`);
    if (!res.ok) return { reviews: [], stats: { avg: 0, total: 0, dist: [0,0,0,0,0] } };
    return await res.json();
  } catch (err) {
    console.warn('Gagal memuat ulasan:', err.message);
    return { reviews: [], stats: { avg: 0, total: 0, dist: [0,0,0,0,0] } };
  }
}

async function checkCanReview(productId) {
  const token = localStorage.getItem('token');
  if (!token) return { canReview: false, reason: 'not_logged_in' };
  try {
    const res = await fetch(`${REVIEW_API}/reviews/${productId}/can-review`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) return { canReview: false, reason: 'error' };
    return await res.json();
  } catch (err) {
    console.warn('Gagal cek status ulasan:', err.message);
    return { canReview: false, reason: 'error' };
  }
}

/* ──────────────────────────────────────
   STAR RENDERER
────────────────────────────────────── */
function renderStars(rating, size = 'md') {
  const full  = Math.floor(rating);
  const half  = rating - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  const px = size === 'sm' ? '14px' : size === 'lg' ? '22px' : '18px';
  let html = `<span style="display:inline-flex;align-items:center;gap:1px;font-size:${px};">`;
  for (let i = 0; i < full;  i++) html += '⭐';
  if (half) html += '✨';
  for (let i = 0; i < empty; i++) html += `<span style="opacity:0.25;filter:grayscale(1)">⭐</span>`;
  html += '</span>';
  return html;
}

function renderInteractiveStars(currentVal = 0) {
  let html = '<div class="star-input" id="star-input">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star-btn" data-val="${i}"
      onmouseover="hoverStars(${i})"
      onmouseout="resetStarHover()"
      onclick="selectStar(${i})"
    >${i <= currentVal ? '⭐' : '☆'}</span>`;
  }
  html += '</div>';
  return html;
}

/* ──────────────────────────────────────
   SECTION HTML BUILDER (async — fetch dari API)
────────────────────────────────────── */
async function buildReviewSection(productId) {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userName   = localStorage.getItem('userName') || '';

  const { reviews, stats } = await fetchProductReviews(productId);

  let reviewState = { canReview: false, reason: 'not_logged_in' };
  if (isLoggedIn) {
    reviewState = await checkCanReview(productId);
  }

  /* ── Summary bar ── */
  let summaryHTML = '';
  if (stats.total > 0) {
    summaryHTML = `
      <div class="review-summary">
        <div class="review-score-big">
          <span class="score-number">${stats.avg.toFixed(1)}</span>
          <div>${renderStars(stats.avg, 'lg')}</div>
          <div class="score-count">${stats.total} ulasan</div>
        </div>
        <div class="review-dist">
          ${[5,4,3,2,1].map(s => `
            <div class="dist-row">
              <span class="dist-label">${s}★</span>
              <div class="dist-bar-wrap">
                <div class="dist-bar-fill" style="width:${stats.total ? Math.round((stats.dist[s-1]/stats.total)*100) : 0}%"></div>
              </div>
              <span class="dist-count">${stats.dist[s-1]}</span>
            </div>
          `).join('')}
        </div>
      </div>`;
  } else {
    summaryHTML = `
      <div class="review-empty-state">
        <div style="font-size:2.2rem;margin-bottom:8px;">💬</div>
        <div style="font-weight:700;color:var(--text);margin-bottom:4px;">Belum ada ulasan</div>
        <div style="font-size:0.8rem;color:var(--text-muted);">Jadilah yang pertama memberikan ulasan!</div>
      </div>`;
  }

  /* ── Form ulasan ── */
  let formHTML = '';
  if (!isLoggedIn) {
    formHTML = `
      <div class="review-login-prompt">
        <span>🔐</span>
        <div>
          <strong>Login untuk memberikan ulasan</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Hanya pembeli yang sudah login yang dapat mengulas produk</div>
        </div>
        <a href="login.html" class="btn-login-review">Login</a>
      </div>`;
  } else if (reviewState.reason === 'already_reviewed') {
    formHTML = `
      <div class="review-login-prompt" style="background:rgba(16,185,129,0.08);border-color:#10b981;">
        <span>✅</span>
        <div>
          <strong style="color:#10b981;">Ulasanmu sudah terkirim!</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Terima kasih sudah memberikan ulasan untuk produk ini</div>
        </div>
      </div>`;
  } else if (!reviewState.canReview) {
    formHTML = `
      <div class="review-login-prompt review-not-bought">
        <span>🛍️</span>
        <div>
          <strong>Ulasan khusus pembeli</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">Kamu perlu membeli produk ini (dan pesanan berstatus selesai) untuk memberi ulasan</div>
        </div>
      </div>`;
  } else {
    formHTML = `
      <div class="review-form" id="review-form">
        <div class="review-form-title">✍️ Tulis Ulasanmu</div>
        <div class="review-form-user">Halo, <strong>${userName}</strong> — bagikan pengalamanmu dengan produk ini</div>
        <div class="star-rating-wrap">
          <div class="star-rating-label">Rating</div>
          ${renderInteractiveStars(0)}
          <span class="star-hint" id="star-hint">Pilih bintang</span>
        </div>
        <div class="review-textarea-wrap">
          <textarea id="review-text" class="review-textarea" placeholder="Ceritakan pengalamanmu... (min. 10 karakter)" maxlength="500"></textarea>
          <div class="textarea-count"><span id="char-count">0</span>/500</div>
        </div>
        <button class="btn-submit-review" onclick="submitReview(${productId})">
          Kirim Ulasan ✨
        </button>
      </div>`;
  }

  /* ── List ulasan ── */
  let listHTML = '';
  if (reviews.length > 0) {
    listHTML = `
      <div class="reviews-list">
        <div class="reviews-list-title">Semua Ulasan</div>
        ${reviews.map(r => `
          <div class="review-card">
            <div class="review-card-header">
              <div class="reviewer-avatar">${r.userName.charAt(0).toUpperCase()}</div>
              <div class="reviewer-meta">
                <div class="reviewer-name">${escapeHtml(r.userName)} <span class="verified-badge">✔ Pembeli Terverifikasi</span></div>
                <div class="reviewer-date">${formatReviewDate(r.date)}</div>
              </div>
              <div class="review-stars-right">${renderStars(r.rating, 'sm')}</div>
            </div>
            <div class="review-text">${escapeHtml(r.comment)}</div>
          </div>
        `).join('')}
      </div>`;
  }

  return `
    <div class="reviews-section" id="reviews-section">
      <div class="reviews-section-header">
        <h2 class="reviews-title">⭐ Ulasan Produk</h2>
        ${stats.total > 0 ? `<div class="reviews-badge">${stats.total} ulasan</div>` : ''}
      </div>
      ${summaryHTML}
      ${formHTML}
      ${listHTML}
    </div>`;
}

/* ──────────────────────────────────────
   INTERACTIVE STAR LOGIC
────────────────────────────────────── */
let selectedStarVal = 0;
const starLabels = ['', 'Sangat Buruk', 'Buruk', 'Cukup', 'Bagus', 'Sangat Bagus'];

function hoverStars(val) {
  document.querySelectorAll('.star-btn').forEach((s, i) => {
    s.textContent = i < val ? '⭐' : '☆';
  });
  const hint = document.getElementById('star-hint');
  if (hint) hint.textContent = starLabels[val];
}

function resetStarHover() {
  document.querySelectorAll('.star-btn').forEach((s, i) => {
    s.textContent = i < selectedStarVal ? '⭐' : '☆';
  });
  const hint = document.getElementById('star-hint');
  if (hint) hint.textContent = selectedStarVal ? starLabels[selectedStarVal] : 'Pilih bintang';
}

function selectStar(val) {
  selectedStarVal = val;
  resetStarHover();
  const hint = document.getElementById('star-hint');
  if (hint) { hint.textContent = starLabels[val]; hint.style.color = '#f59e0b'; }
}

/* ──────────────────────────────────────
   SUBMIT (kirim ke API, bukan localStorage)
────────────────────────────────────── */
async function submitReview(productId) {
  if (!selectedStarVal) {
    Swal.fire({ icon: 'warning', title: 'Pilih bintang dulu!', text: 'Berikan rating 1-5 bintang untuk produk ini.', confirmButtonColor: '#2563eb' });
    return;
  }
  const text = (document.getElementById('review-text')?.value || '').trim();
  if (text.length < 10) {
    Swal.fire({ icon: 'warning', title: 'Ulasan terlalu singkat!', text: 'Tulis minimal 10 karakter ya.', confirmButtonColor: '#2563eb' });
    return;
  }

  const btn = document.querySelector('.btn-submit-review');
  if (btn) { btn.disabled = true; btn.textContent = 'Mengirim...'; }

  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`${REVIEW_API}/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ productId, rating: selectedStarVal, comment: text }),
    });
    const data = await res.json();

    if (!res.ok) {
      Swal.fire({ icon: 'error', title: 'Gagal mengirim ulasan', text: data.message || 'Coba lagi.', confirmButtonColor: '#2563eb' });
      if (btn) { btn.disabled = false; btn.textContent = 'Kirim Ulasan ✨'; }
      return;
    }

    Swal.fire({ icon: 'success', title: 'Ulasan terkirim! 🎉', text: 'Terima kasih atas ulasanmu.', timer: 1600, showConfirmButton: false })
      .then(async () => {
        selectedStarVal = 0;
        const section = document.getElementById('reviews-section');
        if (section) section.outerHTML = await buildReviewSection(productId);
      });
  } catch (err) {
    Swal.fire({ icon: 'error', title: 'Server Error', text: 'Pastikan server backend sedang berjalan.', confirmButtonColor: '#2563eb' });
    if (btn) { btn.disabled = false; btn.textContent = 'Kirim Ulasan ✨'; }
  }
}

/* ──────────────────────────────────────
   UTILS
────────────────────────────────────── */
function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatReviewDate(isoDate) {
  try {
    return new Date(isoDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return '';
  }
}

/* ──────────────────────────────────────
   INLINE CSS (injected once)
────────────────────────────────────── */
(function injectReviewCSS() {
  if (document.getElementById('review-styles')) return;
  const style = document.createElement('style');
  style.id = 'review-styles';
  style.textContent = `
    /* ══ SECTION WRAPPER ══ */
    .reviews-section {
      background: var(--surface);
      border-radius: 32px;
      border: 1px solid var(--border);
      box-shadow: var(--card-shadow);
      padding: 40px 44px;
      margin-bottom: 40px;
      transition: background 0.3s, border-color 0.3s;
    }
    @media(max-width:768px){ .reviews-section { padding: 28px 20px; } }

    .reviews-section-header {
      display: flex; align-items: center; gap: 12px; margin-bottom: 28px;
    }
    .reviews-title {
      font-weight: 800; font-size: 1.4rem; letter-spacing: -0.5px;
      color: var(--text); margin: 0;
    }
    .reviews-badge {
      background: var(--badge-bg); color: var(--primary);
      font-size: 0.72rem; font-weight: 700; padding: 4px 12px;
      border-radius: 50px; border: 1px solid rgba(37,99,235,0.15);
    }

    /* ══ SUMMARY ══ */
    .review-summary {
      display: flex; gap: 32px; align-items: flex-start;
      background: var(--surface-2); border-radius: 20px;
      padding: 24px 28px; margin-bottom: 28px;
      border: 1px solid var(--border);
      flex-wrap: wrap;
    }
    .review-score-big {
      display: flex; flex-direction: column; align-items: center;
      min-width: 90px; gap: 4px;
    }
    .score-number {
      font-size: 3rem; font-weight: 800; letter-spacing: -2px;
      color: var(--text); line-height: 1;
    }
    .score-count { font-size: 0.72rem; color: var(--text-muted); font-weight: 600; margin-top: 2px; }

    .review-dist { flex: 1; min-width: 200px; display: flex; flex-direction: column; gap: 6px; }
    .dist-row { display: flex; align-items: center; gap: 8px; }
    .dist-label { font-size: 0.75rem; font-weight: 700; color: var(--text-sub); width: 24px; flex-shrink: 0; }
    .dist-bar-wrap {
      flex: 1; height: 8px; background: var(--border); border-radius: 99px; overflow: hidden;
    }
    .dist-bar-fill {
      height: 100%; background: linear-gradient(90deg, #f59e0b, #f97316);
      border-radius: 99px; transition: width 0.5s ease;
    }
    .dist-count { font-size: 0.7rem; color: var(--text-muted); font-weight: 600; width: 16px; text-align: right; flex-shrink: 0; }

    /* ══ EMPTY STATE ══ */
    .review-empty-state {
      text-align: center; padding: 32px; background: var(--surface-2);
      border-radius: 20px; margin-bottom: 28px; border: 1px dashed var(--border);
    }

    /* ══ PROMPT (login / not bought / already reviewed) ══ */
    .review-login-prompt {
      display: flex; align-items: center; gap: 14px;
      background: var(--surface-2); border: 1.5px solid var(--border);
      border-radius: 18px; padding: 18px 22px; margin-bottom: 28px; flex-wrap: wrap;
    }
    .review-login-prompt > span { font-size: 1.6rem; flex-shrink: 0; }
    .review-login-prompt strong { font-size: 0.9rem; color: var(--text); }
    .review-not-bought { border-color: #f59e0b; background: rgba(245,158,11,0.06); }
    .btn-login-review {
      margin-left: auto; background: var(--primary); color: white;
      padding: 8px 20px; border-radius: 50px; font-size: 0.8rem; font-weight: 700;
      text-decoration: none; transition: all 0.2s; white-space: nowrap;
    }
    .btn-login-review:hover { filter: brightness(1.1); }

    /* ══ FORM ══ */
    .review-form {
      background: var(--surface-2); border: 1.5px solid var(--border);
      border-radius: 22px; padding: 28px; margin-bottom: 28px;
    }
    .review-form-title { font-weight: 800; font-size: 1rem; color: var(--text); margin-bottom: 4px; }
    .review-form-user { font-size: 0.78rem; color: var(--text-muted); margin-bottom: 18px; }

    .star-rating-wrap { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
    .star-rating-label { font-size: 0.75rem; font-weight: 700; color: var(--text-sub); text-transform: uppercase; letter-spacing: 0.8px; }
    .star-input { display: flex; gap: 4px; }
    .star-btn {
      font-size: 1.7rem; cursor: pointer; transition: transform 0.15s;
      user-select: none; line-height: 1;
    }
    .star-btn:hover { transform: scale(1.2); }
    .star-hint { font-size: 0.78rem; font-weight: 600; color: var(--text-muted); }

    .review-textarea-wrap { position: relative; margin-bottom: 16px; }
    .review-textarea {
      width: 100%; min-height: 100px; padding: 14px 16px;
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: 14px; color: var(--text); font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.88rem; resize: vertical; outline: none; transition: border-color 0.2s;
    }
    .review-textarea:focus { border-color: var(--primary); }
    .review-textarea::placeholder { color: var(--text-muted); }
    .textarea-count { text-align: right; font-size: 0.68rem; color: var(--text-muted); margin-top: 4px; }

    .btn-submit-review {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white; border: none; border-radius: 14px;
      padding: 13px 28px; font-weight: 800; font-size: 0.9rem;
      cursor: pointer; transition: all 0.25s; font-family: 'Plus Jakarta Sans', sans-serif;
    }
    .btn-submit-review:hover { filter: brightness(1.1); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(37,99,235,0.3); }

    /* ══ LIST ══ */
    .reviews-list-title {
      font-weight: 800; font-size: 0.95rem; color: var(--text);
      margin-bottom: 16px; padding-top: 8px;
    }
    .review-card {
      background: var(--surface-2); border-radius: 18px;
      border: 1px solid var(--border); padding: 20px 22px;
      margin-bottom: 12px; transition: border-color 0.2s;
    }
    .review-card:hover { border-color: rgba(37,99,235,0.3); }
    .review-card-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
    .reviewer-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white; font-weight: 800; font-size: 1rem;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    .reviewer-meta { flex: 1; }
    .reviewer-name { font-size: 0.85rem; font-weight: 700; color: var(--text); }
    .verified-badge {
      font-size: 0.62rem; font-weight: 700; color: #10b981;
      background: rgba(16,185,129,0.1); padding: 2px 8px;
      border-radius: 50px; margin-left: 6px; vertical-align: middle;
    }
    .reviewer-date { font-size: 0.7rem; color: var(--text-muted); margin-top: 2px; }
    .review-stars-right { flex-shrink: 0; }
    .review-text { font-size: 0.85rem; color: var(--text-sub); line-height: 1.6; }
  `;
  document.head.appendChild(style);
})();