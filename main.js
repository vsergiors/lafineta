import anime from "animejs";

/* Mobile nav */
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('[data-nav]');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

/* Theme: persist + load */
const html = document.documentElement;
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
html.setAttribute('data-theme', currentTheme);
document.querySelectorAll('.theme-toggle').forEach(btn => {
  const setBtn = (t) => { btn.textContent = t === 'dark' ? '☀️' : '🌙'; btn.setAttribute('aria-pressed', String(t === 'dark')); };
  setBtn(currentTheme);
  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next); localStorage.setItem('theme', next); setBtn(next);
  });
});

/* Year */
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

/* Copy IP */
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const sel = btn.getAttribute('data-copy');
    const el = sel ? document.querySelector(sel) : null;
    if (!el) return;
    navigator.clipboard.writeText(el.textContent.trim()).then(() => {
      btn.textContent = 'Copiado';
      setTimeout(() => (btn.textContent = 'Copiar'), 1200);
    });
  });
});

/* MC Status (uses mcsrvstat.us) */
async function updateMcStatus(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;
  try {
    // Cambia host y puerto a tu IP real si procede
    const host = 'LaFinetaMC.aternos.me';
    const res = await fetch(`https://api.mcsrvstat.us/2/${host}`);
    const data = await res.json();
    if (data && data.online) {
      const players = data.players?.online ?? 0;
      el.textContent = `Online • Jugadores: ${players}` + (data.motd?.clean ? ` • ${data.motd.clean.join(' ')}` : '');
      el.style.borderStyle = 'solid';
    } else {
      el.textContent = 'Offline • Intentaremos reconectar pronto.';
    }
  } catch {
    el.textContent = 'No se pudo obtener el estado.';
  }
}
updateMcStatus('mc-status');
updateMcStatus('mc-status-detail');

/* Subtle intro animation */
anime({
  targets: '.hero-title, .hero-desc, .card, .product, .server-card',
  opacity: [0, 1],
  translateY: [8, 0],
  delay: anime.stagger(60, { start: 80 }),
  duration: 420,
  easing: 'easeOutQuad'
});