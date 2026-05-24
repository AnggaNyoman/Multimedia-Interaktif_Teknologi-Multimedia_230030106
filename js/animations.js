/* ══════════════════════════════════════════
   animations.js – Scroll & UI Animations
   ══════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initTickerPause();
  initNoticeBanner();
});

/* Pause ticker on hover */
function initTickerPause() {
  const ticker = document.querySelector('.ticker-inner');
  if (!ticker) return;
  ticker.addEventListener('mouseenter', () => ticker.style.animationPlayState = 'paused');
  ticker.addEventListener('mouseleave', () => ticker.style.animationPlayState = 'running');
}

/* Notice banner */
function initNoticeBanner() {
  const KEY = 'madata_notice_dismissed';
  if (sessionStorage.getItem(KEY)) return;

  const banner = document.createElement('div');
  banner.id = 'noticeBanner';
  banner.innerHTML = `
    <p>🏦 <strong>Koperasi Mandara Sedana Kuta</strong> – Terdaftar resmi di Dinas Koperasi Kabupaten Badung. Kami <strong>tidak</strong> memungut biaya pendaftaran di luar ketentuan resmi. Waspadai penipuan.</p>
    <button onclick="dismissNotice()">Mengerti</button>
  `;

  // Style sebagai bottom-center bar, tidak mengganggu elemen lain
  Object.assign(banner.style, {
    position:        'fixed',
    bottom:          '0',
    left:            '0',
    right:           '0',
    zIndex:          '10000',
    display:         'flex',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             '16px',
    flexWrap:        'wrap',
    background:      'rgba(8, 18, 45, 0.97)',
    borderTop:       '1px solid rgba(245, 200, 66, 0.35)',
    padding:         '12px 24px',
    fontFamily:      "'DM Sans', sans-serif",
    fontSize:        '13px',
    color:           'rgba(255,255,255,0.85)',
    backdropFilter:  'blur(12px)',
    transform:       'translateY(100%)',
    transition:      'transform 0.4s cubic-bezier(0.4,0,0.2,1)',
    boxShadow:       '0 -4px 24px rgba(0,0,0,0.3)',
  });

  // Style untuk <p> di dalamnya
  const p = banner.querySelector('p');
  if (p) Object.assign(p.style, {
    margin:     '0',
    lineHeight: '1.5',
    flex:       '1',
    minWidth:   '200px',
    textAlign:  'center',
  });

  // Style untuk tombol Mengerti
  const btn = banner.querySelector('button');
  if (btn) Object.assign(btn.style, {
    background:   '#f5c842',
    color:        '#0a193c',
    border:       'none',
    borderRadius: '50px',
    padding:      '8px 20px',
    fontWeight:   '700',
    fontSize:     '13px',
    cursor:       'pointer',
    flexShrink:   '0',
    whiteSpace:   'nowrap',
    fontFamily:   "'DM Sans', sans-serif",
  });

  // Geser audio player ke atas agar tidak tertutup banner
  const audioWrap = document.getElementById('audioPlayerWrap');
  const BANNER_H = 54; // perkiraan tinggi banner
  if (audioWrap) audioWrap.style.bottom = (24 + BANNER_H) + 'px';

  document.body.appendChild(banner);

  // Slide up dari bawah
  setTimeout(() => {
    if (banner) banner.style.transform = 'translateY(0)';
  }, 800);
}

function dismissNotice() {
  const banner = document.getElementById('noticeBanner');
  if (banner) {
    banner.style.transform = 'translateY(100%)';
    setTimeout(() => banner.remove(), 400);
  }
  // Kembalikan audio player ke posisi semula
  const audioWrap = document.getElementById('audioPlayerWrap');
  if (audioWrap) audioWrap.style.bottom = '24px';
  sessionStorage.setItem('madata_notice_dismissed', '1');
}
