/* ══════════════════════════════════════════
   audio.js – Background Music Controller
   ══════════════════════════════════════════ */

'use strict';

const Audio = (() => {
  let audio, playBtn, iconPlay, iconPause, eq, collapsed = false;

  function init() {
    audio     = document.getElementById('bgAudio');
    playBtn   = document.getElementById('playPauseBtn');
    iconPlay  = document.getElementById('iconPlay');
    iconPause = document.getElementById('iconPause');
    eq        = document.getElementById('audioEq');

    if (!audio) return;

    audio.volume = 0.4;

    // Try autoplay after user interaction
    document.addEventListener('click', function tryPlay() {
      if (audio.paused) {
        audio.play().then(() => {
          setPlaying(true);
        }).catch(() => {});
      }
      document.removeEventListener('click', tryPlay);
    }, { once: true });

    audio.addEventListener('play',  () => setPlaying(true));
    audio.addEventListener('pause', () => setPlaying(false));
    audio.addEventListener('ended', () => setPlaying(false));
  }

  function setPlaying(isPlaying) {
    if (iconPlay)  iconPlay.style.display  = isPlaying ? 'none'  : 'block';
    if (iconPause) iconPause.style.display = isPlaying ? 'block' : 'none';
    if (eq) eq.classList.toggle('paused', !isPlaying);
  }

  function toggle() {
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }

  function setVolume(val) {
    if (audio) audio.volume = parseFloat(val);
  }

  function collapse() {
    const player = document.getElementById('audioPlayer');
    const toggleBtn = document.getElementById('audioToggleBtn');
    if (!player) return;
    collapsed = !collapsed;
    player.classList.toggle('collapsed', collapsed);
    if (toggleBtn) toggleBtn.textContent = collapsed ? '▶' : '◀';
    if (toggleBtn) toggleBtn.title = collapsed ? 'Tampilkan player' : 'Sembunyikan player';
  }

  return { init, toggle, setVolume, collapse };
})();

document.addEventListener('DOMContentLoaded', () => Audio.init());

// Expose globals used by inline HTML handlers
function toggleAudio()     { Audio.toggle(); }
function setVolume(v)      { Audio.setVolume(v); }
function collapseAudio()   { Audio.collapse(); }
