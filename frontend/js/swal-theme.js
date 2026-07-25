/* ═══════════════════════════════════════════════════
   JOZAN STORE — Global SweetAlert2 Theme Helper v2
   Premium glassmorphism dialogs, theme-aware
   ═══════════════════════════════════════════════════ */

const JozanAlert = {

  /* ── Detect current theme ── */
  _isDark() {
    return (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
  },

  /* ── Base config per type ── */
  _base(type) {
    const dark = this._isDark();
    const themes = {
      success: {
        gradient:    dark ? 'linear-gradient(135deg,#052e16 0%,#14532d 100%)' : 'linear-gradient(135deg,#f0fdf4 0%,#dcfce7 100%)',
        glassBg:     dark ? 'rgba(6,78,59,0.45)'   : 'rgba(220,252,231,0.7)',
        border:      dark ? 'rgba(16,185,129,0.35)' : 'rgba(16,185,129,0.4)',
        accent:      '#10b981',
        accentLight: '#34d399',
        iconGrad:    'linear-gradient(135deg,#059669,#10b981)',
        iconShadow:  'rgba(16,185,129,0.5)',
        iconEmoji:   '✓',
        textColor:   dark ? '#f0fdf4' : '#052e16',
        subColor:    dark ? 'rgba(240,253,244,0.7)' : 'rgba(5,46,22,0.65)',
        confirmBtn:  'linear-gradient(135deg,#059669,#10b981)',
      },
      error: {
        gradient:    dark ? 'linear-gradient(135deg,#1c0505 0%,#450a0a 100%)' : 'linear-gradient(135deg,#fff1f2 0%,#ffe4e6 100%)',
        glassBg:     dark ? 'rgba(127,29,29,0.45)'  : 'rgba(254,226,226,0.7)',
        border:      dark ? 'rgba(248,113,113,0.35)' : 'rgba(239,68,68,0.4)',
        accent:      '#ef4444',
        accentLight: '#f87171',
        iconGrad:    'linear-gradient(135deg,#dc2626,#f87171)',
        iconShadow:  'rgba(239,68,68,0.5)',
        iconEmoji:   '✕',
        textColor:   dark ? '#fff1f2' : '#450a0a',
        subColor:    dark ? 'rgba(255,241,242,0.7)' : 'rgba(69,10,10,0.65)',
        confirmBtn:  'linear-gradient(135deg,#dc2626,#ef4444)',
      },
      warning: {
        gradient:    dark ? 'linear-gradient(135deg,#1c0a00 0%,#451a03 100%)' : 'linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%)',
        glassBg:     dark ? 'rgba(124,45,18,0.45)'  : 'rgba(254,243,199,0.7)',
        border:      dark ? 'rgba(251,146,60,0.35)' : 'rgba(245,158,11,0.4)',
        accent:      '#f59e0b',
        accentLight: '#fbbf24',
        iconGrad:    'linear-gradient(135deg,#d97706,#f59e0b)',
        iconShadow:  'rgba(245,158,11,0.5)',
        iconEmoji:   '!',
        textColor:   dark ? '#fffbeb' : '#451a03',
        subColor:    dark ? 'rgba(255,251,235,0.7)' : 'rgba(69,26,3,0.65)',
        confirmBtn:  'linear-gradient(135deg,#d97706,#f59e0b)',
      },
      info: {
        gradient:    dark ? 'linear-gradient(135deg,#020817 0%,#0c1a4a 100%)' : 'linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)',
        glassBg:     dark ? 'rgba(30,58,138,0.45)'  : 'rgba(219,234,254,0.7)',
        border:      dark ? 'rgba(96,165,250,0.35)' : 'rgba(59,130,246,0.4)',
        accent:      '#3b82f6',
        accentLight: '#60a5fa',
        iconGrad:    'linear-gradient(135deg,#2563eb,#3b82f6)',
        iconShadow:  'rgba(59,130,246,0.5)',
        iconEmoji:   'i',
        textColor:   dark ? '#eff6ff' : '#0c1a4a',
        subColor:    dark ? 'rgba(239,246,255,0.7)' : 'rgba(12,26,74,0.65)',
        confirmBtn:  'linear-gradient(135deg,#2563eb,#3b82f6)',
      },
      question: {
        gradient:    dark ? 'linear-gradient(135deg,#0d0d1f 0%,#1e1b4b 100%)' : 'linear-gradient(135deg,#f5f3ff 0%,#ede9fe 100%)',
        glassBg:     dark ? 'rgba(55,48,163,0.45)'  : 'rgba(237,233,254,0.7)',
        border:      dark ? 'rgba(167,139,250,0.35)' : 'rgba(124,58,237,0.4)',
        accent:      '#7c3aed',
        accentLight: '#a78bfa',
        iconGrad:    'linear-gradient(135deg,#6d28d9,#7c3aed)',
        iconShadow:  'rgba(124,58,237,0.5)',
        iconEmoji:   '?',
        textColor:   dark ? '#f5f3ff' : '#1e1b4b',
        subColor:    dark ? 'rgba(245,243,255,0.7)' : 'rgba(30,27,75,0.65)',
        confirmBtn:  'linear-gradient(135deg,#6d28d9,#7c3aed)',
      },
      delete: {
        gradient:    dark ? 'linear-gradient(135deg,#1c0505 0%,#450a0a 100%)' : 'linear-gradient(135deg,#fff1f2 0%,#ffe4e6 100%)',
        glassBg:     dark ? 'rgba(127,29,29,0.45)'  : 'rgba(254,226,226,0.7)',
        border:      dark ? 'rgba(248,113,113,0.35)' : 'rgba(239,68,68,0.4)',
        accent:      '#ef4444',
        accentLight: '#f87171',
        iconGrad:    'linear-gradient(135deg,#dc2626,#ef4444)',
        iconShadow:  'rgba(239,68,68,0.5)',
        iconEmoji:   '🗑',
        textColor:   dark ? '#fff1f2' : '#450a0a',
        subColor:    dark ? 'rgba(255,241,242,0.7)' : 'rgba(69,10,10,0.65)',
        confirmBtn:  'linear-gradient(135deg,#dc2626,#ef4444)',
      },
    };
    return themes[type] || themes.info;
  },

  /* ── Icon bubble ── */
  _iconHtml(t) {
    return `
      <div style="
        width:64px;height:64px;border-radius:20px;
        background:${t.iconGrad};
        display:flex;align-items:center;justify-content:center;
        font-size:1.6rem;font-style:normal;font-weight:900;color:white;
        box-shadow:0 12px 32px ${t.iconShadow},0 0 0 6px ${t.border};
        margin:0 auto 20px;
        flex-shrink:0;
      ">${t.iconEmoji}</div>`;
  },

  /* ── Global popup styles injected once ── */
  _injectBaseStyles() {
    if (document.getElementById('jozan-swal-base')) return;
    const s = document.createElement('style');
    s.id = 'jozan-swal-base';
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

      .jozan-popup {
        border-radius: 24px !important;
        padding: 0 !important;
        overflow: hidden !important;
        border: none !important;
        box-shadow: 0 32px 80px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06) !important;
      }
      .jozan-popup .swal2-html-container { margin:0 !important; padding:0 !important; }
      .jozan-popup .swal2-icon { display:none !important; }
      .jozan-popup .swal2-actions {
        margin: 0 !important;
        padding: 0 28px 28px !important;
        gap: 10px !important;
        background: transparent !important;
      }
      .jozan-popup .swal2-confirm, .jozan-popup .swal2-cancel {
        border-radius: 14px !important;
        font-weight: 700 !important;
        padding: 12px 26px !important;
        font-size: 0.875rem !important;
        font-family: 'Plus Jakarta Sans', sans-serif !important;
        border: none !important;
        transition: all 0.2s ease !important;
        letter-spacing: 0.01em !important;
        flex: 1 !important;
      }
      .jozan-popup .swal2-confirm:hover { filter: brightness(1.1) !important; transform: translateY(-1px) !important; box-shadow: 0 8px 20px rgba(0,0,0,0.25) !important; }
      .jozan-popup .swal2-cancel:hover  { filter: brightness(1.08) !important; transform: translateY(-1px) !important; }
      .jozan-popup .swal2-timer-progress-bar { background: rgba(255,255,255,0.3) !important; height: 3px !important; }
    `;
    document.head.appendChild(s);
  },

  /* ── Main content wrapper ── */
  _wrap(t, title, text) {
    const isDark = this._isDark();
    return `
      <div style="
        background: ${t.gradient};
        padding: 32px 28px 24px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        text-align: center;
        position: relative;
        overflow: hidden;
      ">
        <!-- Subtle shine overlay -->
        <div style="
          position:absolute;inset:0;pointer-events:none;
          background: radial-gradient(ellipse at 50% 0%, ${t.border} 0%, transparent 65%);
        "></div>

        ${this._iconHtml(t)}

        <div style="
          font-size: 1.15rem; font-weight: 800; letter-spacing: -0.3px;
          color: ${t.textColor}; margin-bottom: 8px; position: relative;
        ">${title}</div>

        ${text ? `<div style="
          font-size: 0.82rem; color: ${t.subColor};
          line-height: 1.7; position: relative; max-width: 280px; margin: 0 auto;
        ">${text}</div>` : ''}

        <!-- Divider -->
        <div style="height:1px;background:${t.border};margin:20px -28px 0;"></div>
      </div>`;
  },

  /* ── Cancel button style per theme ── */
  _cancelStyle(t) {
    const isDark = this._isDark();
    return isDark
      ? `background: rgba(30,41,59,0.9) !important; color: rgba(255,255,255,0.75) !important; border: 1.5px solid rgba(255,255,255,0.1) !important;`
      : `background: rgba(241,245,249,0.95) !important; color: rgba(15,23,42,0.7) !important; border: 1.5px solid rgba(0,0,0,0.08) !important;`;
  },

  /* ══════════════════════════════
     PUBLIC API
     ══════════════════════════════ */

  /** Toast ringkas */
  toast(type, title, timer = 2200) {
    this._injectBaseStyles();
    const t = this._base(type);
    return Swal.fire({
      html: `
        <div style="
          background:${t.gradient};
          padding:18px 22px;
          font-family:'Plus Jakarta Sans',sans-serif;
          display:flex;align-items:center;gap:14px;
        ">
          <div style="
            width:40px;height:40px;border-radius:12px;flex-shrink:0;
            background:${t.iconGrad};
            display:flex;align-items:center;justify-content:center;
            font-size:1.1rem;color:white;font-weight:900;
            box-shadow:0 6px 16px ${t.iconShadow};
          ">${t.iconEmoji}</div>
          <div style="text-align:left;">
            <div style="font-size:.88rem;font-weight:700;color:${t.textColor}">${title}</div>
          </div>
        </div>`,
      timer,
      timerProgressBar: true,
      showConfirmButton: false,
      background: 'transparent',
      customClass: { popup: 'jozan-popup' },
      position: 'top-end',
      showClass: { popup: 'animate__animated animate__fadeInDown animate__faster' },
      hideClass: { popup: 'animate__animated animate__fadeOut animate__faster' },
    });
  },

  /** Alert satu tombol OK */
  alert(type, title, text = '') {
    this._injectBaseStyles();
    const t = this._base(type);
    return Swal.fire({
      html: this._wrap(t, title, text),
      confirmButtonText: 'Oke, Mengerti',
      confirmButtonColor: t.accent,
      background: t.gradient,
      customClass: { popup: 'jozan-popup' },
      showClass: { popup: 'animate__animated animate__zoomIn animate__faster' },
      didOpen: (popup) => {
        const btn = popup.querySelector('.swal2-confirm');
        if (btn) btn.style.cssText += `background: ${t.confirmBtn} !important; box-shadow: 0 8px 24px ${t.iconShadow} !important;`;
      },
    });
  },

  /** Konfirmasi dua tombol */
  confirm(type = 'warning', title, text = '', confirmText = 'Ya', cancelText = 'Batal') {
    this._injectBaseStyles();
    const t = this._base(type);
    const cancelStyle = this._cancelStyle(t);
    return Swal.fire({
      html: this._wrap(t, title, text),
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      confirmButtonColor: t.accent,
      background: t.gradient,
      reverseButtons: false,
      customClass: { popup: 'jozan-popup' },
      showClass: { popup: 'animate__animated animate__zoomIn animate__faster' },
      didOpen: (popup) => {
        const confirm = popup.querySelector('.swal2-confirm');
        const cancel  = popup.querySelector('.swal2-cancel');
        if (confirm) confirm.style.cssText += `background: ${t.confirmBtn} !important; box-shadow: 0 8px 24px ${t.iconShadow} !important;`;
        if (cancel)  cancel.style.cssText  += cancelStyle;
      },
    });
  },

  /** Input teks */
  input(type = 'warning', title, placeholder = '', confirmText = 'OK', cancelText = 'Batal') {
    this._injectBaseStyles();
    const t = this._base(type);
    const isDark = this._isDark();
    const cancelStyle = this._cancelStyle(t);
    return Swal.fire({
      html: this._wrap(t, title, ''),
      input: 'text',
      inputPlaceholder: placeholder,
      inputAttributes: {
        style: `
          border-radius:12px;
          border:1.5px solid ${t.border};
          background:${isDark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.8)'};
          color:${t.textColor};
          padding:11px 16px;font-size:.85rem;
          width:100%;font-family:inherit;
          margin-top:8px;
          outline:none;
        `,
      },
      showCancelButton: true,
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      confirmButtonColor: t.accent,
      background: t.gradient,
      customClass: { popup: 'jozan-popup' },
      inputValidator: v => !v && 'Wajib diisi ya!',
      showClass: { popup: 'animate__animated animate__zoomIn animate__faster' },
      didOpen: (popup) => {
        const confirm = popup.querySelector('.swal2-confirm');
        const cancel  = popup.querySelector('.swal2-cancel');
        if (confirm) confirm.style.cssText += `background: ${t.confirmBtn} !important; box-shadow: 0 8px 24px ${t.iconShadow} !important;`;
        if (cancel)  cancel.style.cssText  += cancelStyle;
      },
    });
  },
};
