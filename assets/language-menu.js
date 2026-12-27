const languageMenu = document.querySelector('.language-menu');
const languageTrigger = languageMenu.querySelector('summary');

languageMenu.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    languageMenu.open = true;
  }
});

languageMenu.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !document.activeElement?.matches('.language-option')) {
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

const page = new URL(location.href);
const quenyaLink = languageMenu.querySelector('[hreflang="qya"]');
if (document.documentElement.lang === 'en-GB' && quenyaLink && page.searchParams.get('lang') === 'elfique') {
  const target = new URL(quenyaLink.href);
  page.searchParams.delete('lang');
  target.search = page.search;
  target.hash = page.hash;
  location.replace(target);
}

const scriptToggle = document.querySelector('.quenya-script-toggle');
if (scriptToggle) {
  const root = document.documentElement;
  const visualisation = document.querySelector('a[href*="visualisation-onde-de-choc.html"]');
  const showRoman = enabled => {
    root.classList.toggle('show-quenya-roman', enabled);
    scriptToggle.setAttribute('aria-pressed', String(!enabled));
    if (visualisation) {
      const url = new URL(visualisation.href);
      if (enabled) {
        url.searchParams.delete('script');
      } else {
        url.searchParams.set('script', 'tengwar');
      }
      visualisation.href = url.href;
    }
  };

  let roman = true;
  try {
    roman = localStorage.getItem('quenya-alphabet') !== 'tengwar';
  } catch {
    // The per-page toggle still works when storage is disabled.
  }
  showRoman(roman);
  scriptToggle.hidden = false;
  scriptToggle.addEventListener('click', () => {
    roman = !roman;
    showRoman(roman);
    try {
      localStorage.setItem('quenya-alphabet', roman ? 'latin' : 'tengwar');
    } catch {
      // The current page already reflects the selected script.
    }
  });
}
