document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
  const mode = button.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('.segment').forEach(segment => segment.classList.toggle('dim', mode !== 'all' && !segment.classList.contains(mode)));
}));
