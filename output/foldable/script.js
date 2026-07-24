const toggleButton = document.getElementById('toggleButton');
const panelContent = document.getElementById('panelContent');

if (toggleButton && panelContent) {
  toggleButton.addEventListener('click', () => {
    const expanded = toggleButton.getAttribute('aria-expanded') === 'true';
    toggleButton.setAttribute('aria-expanded', String(!expanded));
    panelContent.hidden = expanded;
  });
}
