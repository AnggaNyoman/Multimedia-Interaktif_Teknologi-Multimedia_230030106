/* ══════════════════════════════════════════
   simulasi.js – Loan Simulation Calculator
   ══════════════════════════════════════════ */

'use strict';

let _tenor = 6;
const BUNGA_RATE = 0.015; // 1.5% flat per bulan

document.addEventListener('DOMContentLoaded', () => {
  hitungSimulasi();
  updateSliderTrack();
});

function hitungSimulasi() {
  const jumlahEl  = document.getElementById('simJumlah');
  const slider    = document.getElementById('simSlider');
  const resAngEl  = document.getElementById('resAngsuran');
  const resTotEl  = document.getElementById('resTotal');
  const resBngEl  = document.getElementById('resBunga');
  const bungaDsp  = document.getElementById('bungaDisplay');

  if (!jumlahEl) return;

  const jumlah  = parseFloat(jumlahEl.value) || 0;
  const tenor   = _tenor;
  const bunga   = BUNGA_RATE;

  const angsuranPokok = jumlah / tenor;
  const bungaPerBulan = jumlah * bunga;
  const angsuranTotal = angsuranPokok + bungaPerBulan;
  const totalBayar    = angsuranTotal * tenor;
  const totalBunga    = totalBayar - jumlah;

  if (resAngEl)  resAngEl.textContent  = formatRp(angsuranTotal);
  if (resTotEl)  resTotEl.textContent  = formatRp(totalBayar);
  if (resBngEl)  resBngEl.textContent  = formatRp(totalBunga);
  if (bungaDsp)  bungaDsp.textContent  = (bunga * 100).toFixed(1) + '%';

  // Sync slider
  if (slider && slider.value !== String(jumlah)) slider.value = jumlah;
  updateSliderTrack();
}

function syncSimulasi(val) {
  const jumlahEl = document.getElementById('simJumlah');
  if (jumlahEl) jumlahEl.value = val;
  hitungSimulasi();
}

function selectTenor(t, btn) {
  _tenor = t;
  document.querySelectorAll('.tenor-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  hitungSimulasi();
}

function updateSliderTrack() {
  const slider = document.getElementById('simSlider');
  if (!slider) return;
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, var(--navy) ${pct}%, var(--gray-light) ${pct}%)`;
}

function formatRp(n) {
  if (!n || isNaN(n)) return 'Rp 0';
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}
