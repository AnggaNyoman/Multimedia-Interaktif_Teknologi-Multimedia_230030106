/* ══════════════════════════════════════════
   main.js – Koperasi Mandara Sedana Kuta
   Main JavaScript Controller
   ══════════════════════════════════════════ */

'use strict';

/* ─── STATE ─── */
let currentSection = 'hero';
let currentStep = 1;
let simTenor = 6;
let formData = {};
let scrollTimeout;

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initNavbar();
  initCursor();
  initFadeObserver();
  initCounterObserver();
  initHeroParticles();
  initAosObserver();
  initScrollTop();
  initFloatCta();
  buildRingkasan();
});

/* ─── LOADING SCREEN ─── */
function initLoading() {
  const loadBar = document.getElementById('loadBar');
  const loadPct = document.getElementById('loadPct');
  const screen  = document.getElementById('loadingScreen');
  if (!screen) return;

  let pct = 0;
  const steps = [
    { to: 30, delay: 200 },
    { to: 60, delay: 600 },
    { to: 85, delay: 400 },
    { to: 100, delay: 500 },
  ];

  let i = 0;
  function animate() {
    if (i >= steps.length) {
      setTimeout(() => {
        screen.classList.add('hidden');
        document.body.style.overflow = '';
        setTimeout(() => openVideoModal(), 800);
      }, 300);
      return;
    }
    const step = steps[i++];
    setTimeout(() => {
      pct = step.to;
      if (loadPct) loadPct.textContent = `Memuat... ${pct}%`;
      if (loadBar) loadBar.style.width = pct + '%';
      animate();
    }, step.delay);
  }
  document.body.style.overflow = 'hidden';
  animate();
}

/* ─── SECTION NAVIGATION ─── */
function showSection(name) {
  if (name === currentSection) return;

  const allSections = document.querySelectorAll('.section');
  allSections.forEach(s => {
    s.style.transition = 'opacity 0.25s ease';
    s.style.opacity = '0';
    s.style.pointerEvents = 'none';
  });

  setTimeout(() => {
    allSections.forEach(s => {
      s.classList.remove('active');
      s.style.opacity = '';
      s.style.pointerEvents = '';
    });

    const target = document.getElementById(name);
    if (target) {
      target.classList.add('active');
      target.style.transition = 'opacity 0.3s ease';
      target.style.opacity = '0';
      currentSection = name;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          target.style.opacity = '1';
        });
      });
    } else {
      // Fallback: jika section tidak ditemukan, kembali ke hero
      console.warn('Section tidak ditemukan:', name);
      currentSection = 'hero';
      const hero = document.getElementById('hero');
      if (hero) { hero.classList.add('active'); currentSection = 'hero'; }
    }

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.section === name);
    });

    // Re-trigger animations for new section
    setTimeout(() => {
      triggerFadeIns();
      triggerCounters();
      triggerAos();
    }, 100);
  }, 250);
}

/* ─── NAVBAR ─── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  const btn   = document.getElementById('hamburgerBtn');
  const isOpen = menu.classList.toggle('open');
  btn.classList.toggle('open', isOpen);
  btn.setAttribute('aria-expanded', isOpen);
  menu.setAttribute('aria-hidden', !isOpen);
}

function toggleSearch() {
  const bar = document.getElementById('searchBar');
  const input = document.getElementById('searchInput');
  const isOpen = bar.classList.toggle('open');
  if (isOpen) {
    setTimeout(() => input && input.focus(), 50);
  } else {
    if (input) input.value = '';
    document.getElementById('searchResults').innerHTML = '';
  }
}

function handleSearch(e) {
  const q = e.target.value.toLowerCase().trim();
  const container = document.getElementById('searchResults');
  if (!container) return;

  const index = [
    { label: 'Simpanan',            section: 'layanan' },
    { label: 'Pinjaman',            section: 'layanan' },
    { label: 'Simulasi Pinjaman',   section: 'layanan' },
    { label: 'Investasi',           section: 'layanan' },
    { label: 'Daftar Anggota',      section: 'daftar'  },
    { label: 'Tentang Kami',        section: 'tentang' },
    { label: 'Sejarah Koperasi',    section: 'tentang' },
    { label: 'Visi & Misi',         section: 'tentang' },
    { label: 'Kontak',              section: 'kontak'  },
    { label: 'WhatsApp',            section: 'kontak'  },
    { label: 'Lokasi Kantor',       section: 'kontak'  },
    { label: 'Syarat Keanggotaan',  section: 'daftar'  },
  ];

  container.innerHTML = '';
  if (q.length < 2) return;

  const results = index.filter(i => i.label.toLowerCase().includes(q));
  results.slice(0, 6).forEach(r => {
    const el = document.createElement('div');
    el.className = 'search-result-item';
    el.textContent = r.label;
    el.onclick = () => {
      showSection(r.section);
      toggleSearch();
    };
    container.appendChild(el);
  });

  if (results.length === 0) {
    container.innerHTML = '<div class="search-result-item" style="opacity:0.6">Tidak ditemukan...</div>';
  }
}

/* ─── CUSTOM CURSOR ─── */
function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.18;
    ry += (e.clientY - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
  }, { passive: true });

  document.querySelectorAll('button, a, [role="button"]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '48px'; ring.style.height = '48px';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '32px'; ring.style.height = '32px';
    });
  });
}

/* ─── HERO PARTICLES ─── */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 10 : 22;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'hero-particle';
    const size = Math.random() * 3 + 1.5;
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.6 + 0.2};
    `;
    container.appendChild(el);
  }
}

/* ─── FADE IN OBSERVER ─── */
function initFadeObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
  window._fadeObserver = observer;
}

function triggerFadeIns() {
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => {
    if (window._fadeObserver) window._fadeObserver.observe(el);
  });
}

/* ─── COUNTER ANIMATION ─── */
function initCounterObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
  window._counterObserver = observer;
}

function triggerCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    if (window._counterObserver) window._counterObserver.observe(el);
  });
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1800;
  const start = performance.now();
  const startVal = parseInt(el.textContent, 10) || 0;

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(startVal + (target - startVal) * ease).toLocaleString('id-ID');
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ─── AOS OBSERVER ─── */
function initAosObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('aos-animate');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
  window._aosObserver = observer;
}

function triggerAos() {
  document.querySelectorAll('[data-aos]').forEach(el => {
    if (window._aosObserver) window._aosObserver.observe(el);
  });
}

/* ─── SCROLL TO TOP ─── */
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    if (btn) btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── FLOAT CTA ─── */
function initFloatCta() {
  const cta = document.getElementById('floatCta');
  if (!cta) return;
  let shown = false;
  window.addEventListener('scroll', () => {
    if (!shown && window.scrollY > 500) {
      shown = true;
      cta.style.display = 'block';
      setTimeout(() => {
        if (cta.style.display !== 'none') {
          cta.style.display = 'none';
        }
      }, 6000);
    }
  }, { passive: true });
}

/* ─── VIDEO MODAL ─── */
/* ─── Google Drive Video ─── */
const DRIVE_SRC = 'https://drive.google.com/file/d/1Hwjz76XQeb6XlLXnSz9iL7iFYLjB4ex_/preview';

function openVideoModal() {
  const modal  = document.getElementById('videoModal');
  const iframe = document.getElementById('ytPlayer');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  if (iframe) iframe.src = DRIVE_SRC;

  // Tampilkan tombol aksi setelah 8 detik
  let shown = false;
  function showActions() {
    if (shown) return;
    shown = true;
    const actions = document.getElementById('videoActions');
    if (actions) actions.style.display = 'block';
  }
  window._driveActionTimer = setTimeout(showActions, 8000);
}

function closeVideoModal() {
  const modal  = document.getElementById('videoModal');
  const iframe = document.getElementById('ytPlayer');
  if (modal) modal.classList.remove('open');
  if (iframe) iframe.src = '';
  clearTimeout(window._driveActionTimer);
  document.body.style.overflow = '';
}

function goToDaftar() {
  closeVideoModal();
  showSection('daftar');
}

function closeAndExplore() {
  closeVideoModal();
  showSection('tentang');
}

/* ─── MULTI-STEP FORM ─── */
function nextStep(from) {
  if (!validateStep(from)) return;
  collectStep(from);

  const curr = document.getElementById('formStep' + from);
  const next = document.getElementById('formStep' + (from + 1));
  const ps_curr = document.getElementById('ps' + from);
  const pl_curr = document.getElementById('pl' + from);
  const ps_next = document.getElementById('ps' + (from + 1));

  if (curr) curr.classList.remove('active-step');
  if (next) next.classList.add('active-step');
  if (ps_curr) { ps_curr.classList.remove('active'); ps_curr.classList.add('done'); ps_curr.querySelector('.step-num').textContent = '✓'; }
  if (pl_curr) pl_curr.classList.add('done');
  if (ps_next) ps_next.classList.add('active');
  currentStep = from + 1;

  // Build ringkasan on step 3
  if (from + 1 === 3) buildRingkasan();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep(from) {
  const curr = document.getElementById('formStep' + from);
  const prev = document.getElementById('formStep' + (from - 1));
  const ps_curr = document.getElementById('ps' + from);
  const pl_prev = document.getElementById('pl' + (from - 1));
  const ps_prev = document.getElementById('ps' + (from - 1));

  if (curr) curr.classList.remove('active-step');
  if (prev) prev.classList.add('active-step');
  if (ps_curr) ps_curr.classList.remove('active');
  if (pl_prev) pl_prev.classList.remove('done');
  if (ps_prev) { ps_prev.classList.remove('done'); ps_prev.classList.add('active'); ps_prev.querySelector('.step-num').textContent = from - 1; }
  currentStep = from - 1;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateStep(step) {
  if (step === 1) {
    const nama = document.getElementById('namaLengkap');
    const nik  = document.getElementById('nik');
    const ktp  = document.getElementById('alamatKtp');
    const tgl  = document.getElementById('tglLahir');
    const jk   = document.getElementById('jenisKelamin');
    const tl   = document.getElementById('tempatLahir');

    const errors = [];
    if (!nama?.value.trim()) errors.push('Nama Lengkap');
    if (!tl?.value.trim()) errors.push('Tempat Lahir');
    if (!tgl?.value) errors.push('Tanggal Lahir');
    if (!jk?.value) errors.push('Jenis Kelamin');
    if (!nik?.value.trim() || nik.value.length !== 16) errors.push('NIK (harus 16 digit)');
    if (!ktp?.value.trim()) errors.push('Alamat KTP');

    if (errors.length) {
      showToast('⚠️ Harap isi: ' + errors.join(', '), 'error');
      return false;
    }
  }

  if (step === 2) {
    const hp  = document.getElementById('noHp');
    const job = document.getElementById('pekerjaan');
    const tujuan = document.querySelectorAll('input[name="tujuan"]:checked');

    const errors = [];
    if (!hp?.value.trim()) errors.push('No. HP / WhatsApp');
    if (!job?.value) errors.push('Pekerjaan');
    if (tujuan.length === 0) errors.push('Tujuan Bergabung');

    if (errors.length) {
      showToast('⚠️ Harap isi: ' + errors.join(', '), 'error');
      return false;
    }
  }
  return true;
}

function collectStep(step) {
  if (step === 1) {
    formData.nama = document.getElementById('namaLengkap')?.value;
    formData.tempatLahir = document.getElementById('tempatLahir')?.value;
    formData.tglLahir = document.getElementById('tglLahir')?.value;
    formData.jenisKelamin = document.getElementById('jenisKelamin')?.value;
    formData.agama = document.getElementById('agama')?.value;
    formData.statusNikah = document.getElementById('statusNikah')?.value;
    formData.nik = document.getElementById('nik')?.value;
    formData.alamatKtp = document.getElementById('alamatKtp')?.value;
    formData.alamatDom = document.getElementById('alamatDom')?.value;
  }
  if (step === 2) {
    formData.noHp = document.getElementById('noHp')?.value;
    formData.email = document.getElementById('email')?.value;
    formData.pekerjaan = document.getElementById('pekerjaan')?.value;
    formData.penghasilan = document.getElementById('penghasilan')?.value;
    formData.namaPerusahaan = document.getElementById('namaPerusahaan')?.value;
    const tujuan = [...document.querySelectorAll('input[name="tujuan"]:checked')].map(c => c.parentElement.textContent.trim());
    formData.tujuan = tujuan.join(', ');
  }
}

function buildRingkasan() {
  const container = document.getElementById('ringkasanContent');
  if (!container || !formData.nama) return;

  const rows = [
    ['Nama Lengkap', formData.nama],
    ['TTL', `${formData.tempatLahir || '-'}, ${formData.tglLahir ? new Date(formData.tglLahir).toLocaleDateString('id-ID', {day:'2-digit',month:'long',year:'numeric'}) : '-'}`],
    ['Jenis Kelamin', formData.jenisKelamin || '-'],
    ['NIK', formData.nik || '-'],
    ['No. HP / WA', formData.noHp || '-'],
    ['Pekerjaan', formData.pekerjaan || '-'],
    ['Tujuan', formData.tujuan || '-'],
  ];

  container.innerHTML = rows.map(([k, v]) =>
    `<div class="ringkasan-row"><span class="rk">${k}</span><span class="rv">${v}</span></div>`
  ).join('');
}

function toggleDomisili(el) {
  const domEl = document.getElementById('alamatDom');
  const ktpEl = document.getElementById('alamatKtp');
  if (el.checked) {
    domEl.value = ktpEl.value;
    domEl.disabled = true;
  } else {
    domEl.disabled = false;
  }
}

function submitForm() {
  const setuju = document.getElementById('setuju');
  if (!setuju?.checked) {
    showToast('⚠️ Silakan centang persetujuan syarat & ketentuan', 'error');
    return;
  }

  formData.referensi = document.getElementById('referensi')?.value;
  formData.pesan = document.getElementById('pesan')?.value;

  // Simulate submission
  const btn = document.querySelector('.btn-submit');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span>⏳ Mengirim...</span>';
  }

  setTimeout(() => {
    if (btn) { btn.disabled = false; btn.innerHTML = '<span class="submit-icon">✉</span> Kirim Pendaftaran'; }
    openSuccess('Terima Kasih, ' + (formData.nama ? formData.nama.split(' ')[0] : '') + '!',
      'Pendaftaran Anda telah kami terima. Tim kami akan menghubungi Anda di nomor <strong>' + (formData.noHp || '-') + '</strong> dalam 1×24 jam kerja.');
    // Reset form
    resetForm();
  }, 1500);
}

function resetForm() {
  ['namaLengkap','tempatLahir','tglLahir','nik','alamatKtp','alamatDom','noHp','email','namaPerusahaan','referensi','pesan']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  ['jenisKelamin','agama','statusNikah','pekerjaan','penghasilan']
    .forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  document.querySelectorAll('input[name="tujuan"]').forEach(c => c.checked = false);
  const setuju = document.getElementById('setuju');
  if (setuju) setuju.checked = false;

  // Reset steps
  ['formStep1','formStep2','formStep3'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active-step', i === 0);
  });
  ['ps1','ps2','ps3'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('active','done');
    if (i === 0) el.classList.add('active');
    const num = el.querySelector('.step-num');
    if (num) num.textContent = i + 1;
  });
  ['pl1','pl2'].forEach(id => document.getElementById(id)?.classList.remove('done'));
  formData = {};
  currentStep = 1;
}

/* ─── KONTAK FORM ─── */
function kirimPesan() {
  const nama   = document.getElementById('kNama')?.value.trim();
  const kontak = document.getElementById('kKontak')?.value.trim();
  const pesan  = document.getElementById('kPesan')?.value.trim();

  if (!nama || !kontak || !pesan) {
    showToast('⚠️ Harap isi Nama, Kontak, dan Pesan', 'error');
    return;
  }

  const subjek = document.getElementById('kSubjek')?.value || 'Pertanyaan Umum';
  const waMsg = encodeURIComponent(`*Pesan dari Website*\n\n*Nama:* ${nama}\n*Kontak:* ${kontak}\n*Subjek:* ${subjek}\n\n*Pesan:*\n${pesan}`);
  window.open('https://wa.me/6281394306999?text=' + waMsg, '_blank');
  openSuccess('Pesan Dikirim!', 'Anda akan diarahkan ke WhatsApp kami. Kami akan merespons segera!');

  // Clear form
  ['kNama','kKontak','kPesan'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
}

/* ─── SUCCESS MODAL ─── */
function openSuccess(title, msg) {
  document.getElementById('successTitle').textContent = title;
  document.getElementById('successMsg').innerHTML = msg;
  document.getElementById('successModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  spawnConfetti();
}

function closeSuccess() {
  document.getElementById('successModal').classList.remove('open');
  document.body.style.overflow = '';
}

function spawnConfetti() {
  const container = document.getElementById('successConfetti');
  if (!container) return;
  container.innerHTML = '';
  const colors = ['#ffd700','#0a193c','#10b981','#3b82f6','#ef4444','#f97316'];
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-particle';
    el.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 40}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-delay: ${Math.random() * 0.5}s;
    `;
    container.appendChild(el);
  }
}

/* ─── FAQ TOGGLE ─── */
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a.open').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q.open').forEach(b => b.classList.remove('open'));

  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

/* ─── TOAST NOTIFICATION ─── */
function showToast(msg, type = 'info', duration = 3500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = `show ${type}`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

/* ─── CLOSE MODALS ON OVERLAY CLICK ─── */
document.addEventListener('click', (e) => {
  if (e.target.id === 'videoModal') closeVideoModal();
  if (e.target.id === 'successModal') closeSuccess();
});

/* ─── KEYBOARD NAVIGATION ─── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeVideoModal();
    closeSuccess();
    if (document.getElementById('searchBar')?.classList.contains('open')) toggleSearch();
  }
});
