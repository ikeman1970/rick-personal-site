document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('[data-section]');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-section');
      const sections = document.querySelectorAll('.section-panel');

      sections.forEach((panel) => {
        panel.style.display = panel.id === target ? 'block' : 'none';
      });
    });
  });
});
