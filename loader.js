'use strict';

const STEPS = [
  { pct: 15, msg: 'Cargando recursos...' },
  { pct: 35, msg: 'Preparando servicios...' },
  { pct: 55, msg: 'Configurando turnos...' },
  { pct: 75, msg: 'Conectando con la clínica...' },
  { pct: 90, msg: 'Casi listo...' },
  { pct: 100, msg: '¡Bienvenido!' },
];

const bar     = document.getElementById('progressBar');
const label   = document.getElementById('progressLabel');
const status  = document.getElementById('statusMsg');
const loader  = document.getElementById('loader');
const main    = document.getElementById('mainContent');
const pgRole  = document.querySelector('[role="progressbar"]');

function setProgress(pct) {
  bar.style.width = pct + '%';
  label.textContent = pct + '%';
  if (pgRole) pgRole.setAttribute('aria-valuenow', pct);
}

function setStatus(msg) {
  status.classList.add('changing');
  setTimeout(() => {
    status.textContent = msg;
    status.classList.remove('changing');
  }, 150);
}

function runStep(index) {
  if (index >= STEPS.length) return;
  const { pct, msg } = STEPS[index];

  setProgress(pct);
  setStatus(msg);

  const isLast = index === STEPS.length - 1;
  const delay  = isLast ? 600 : Math.random() * 400 + 350;

  setTimeout(() => {
    if (isLast) {
      finish();
    } else {
      runStep(index + 1);
    }
  }, delay);
}

function finish() {
  loader.classList.add('fade-out');

  loader.addEventListener('transitionend', () => {
    loader.hidden = true;
    main.hidden = false;
  }, { once: true });
}

// Arrancar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  setProgress(0);
  setTimeout(() => runStep(0), 400);
});
