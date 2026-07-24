const button = document.getElementById('toggleButton');
const panel = document.getElementById('detailPanel');

if (button && panel) {
  button.addEventListener('click', () => {
    panel.classList.toggle('hidden');
    button.textContent = panel.classList.contains('hidden')
      ? 'Reveal the deployment flow'
      : 'Hide the deployment flow';
  });
}
