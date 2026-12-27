const languageMenu = document.querySelector('.language-menu');
const languageTrigger = languageMenu.querySelector('summary');

languageMenu.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    languageMenu.open = true;
  }
});

languageMenu.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && document.activeElement !== languageMenu.querySelector('.language-option')) {
    languageMenu.open = false;
  }
});

languageMenu.addEventListener('focusout', event => {
  if (!languageMenu.contains(event.relatedTarget) && !languageMenu.matches(':hover')) {
    languageMenu.open = false;
  }
});

document.addEventListener('pointerdown', event => {
  if (!languageMenu.contains(event.target)) {
    languageMenu.open = false;
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && languageMenu.open) {
    if (languageMenu.contains(document.activeElement)) {
      languageTrigger.focus();
    }
    languageMenu.open = false;
  }
});
