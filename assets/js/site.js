// Small things every page shares: the navigation, theme preferences and toasts.
// Each page also carries one inline line in <head> that applies a saved theme before first paint.

const KEY = 'mv-theme';

function currentTheme() {
  // The head script resolves the saved preference and any preview before first paint.
  return document.documentElement.dataset.theme || 'auto';
}

export function applyTheme(theme, persist = true) {
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
  if (persist) {
    try {
      if (theme === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, theme);
    } catch { /* private mode: the choice lasts for this page only */ }
  }
  for (const button of document.querySelectorAll('.theme-switch button[data-theme]')) {
    button.setAttribute('aria-pressed', String(button.dataset.theme === theme));
  }
  // 3D views read their colours from CSS, so they need to hear about this
  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
}

for (const button of document.querySelectorAll('.theme-switch button[data-theme]')) {
  button.setAttribute('aria-pressed', String(button.dataset.theme === currentTheme()));
  button.addEventListener('click', () => applyTheme(button.dataset.theme));
}
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => {
  if (currentTheme() === 'auto') document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: 'auto' } }));
});

const menu = document.querySelector('.nav-toggle');
const theme = document.querySelector('.appearance');
if (menu && theme) {
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.hidden = false;
  menu.addEventListener('click', () => {
    theme.open = false;
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    if (open) document.querySelector('.site-nav a')?.focus({ preventScroll: true });
  });
  theme.addEventListener('toggle', () => { if (theme.open) closeMenu(); });
  document.addEventListener('click', (event) => {
    if (event.target.closest('button[data-theme]')) {
      theme.open = false;
      theme.querySelector('summary').focus();
    } else if (!theme.contains(event.target)) theme.open = false;
    if (!menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (theme.open) { theme.open = false; theme.querySelector('summary').focus(); }
    if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
  });
  window.matchMedia('(min-width: 50rem)').addEventListener('change', closeMenu);
  document.addEventListener('focusin', (event) => {
    if (!event.target.closest('.site-head')) { closeMenu(); theme.open = false; }
  });
}

// Logo comparisons are opt-in and only apply to the preview URL.
if (document.body.classList.contains('page-logos') ||
    (document.body.classList.contains('page-home') && new URLSearchParams(location.search).has('mark'))) {
  import('./logos.js?v=mv47');
}

let toastTimer = 0;
/** A short message at the bottom of the screen. */
export function toast(text) {
  let element = document.querySelector('.toast');
  if (!element) {
    element = document.createElement('div');
    element.className = 'toast';
    element.setAttribute('role', 'status');
    document.body.append(element);
  }
  element.textContent = text;
  // let the browser see the element before the class changes, so the fade runs
  requestAnimationFrame(() => element.classList.add('is-on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('is-on'), 2600);
}

/** Copy text; tells the person whether it worked. */
export async function copyText(text, what = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
    toast(what);
  } catch {
    toast('Copying is blocked here. Select the text and copy it by hand.');
  }
}

/** Save a Blob as a file. */
export function saveBlob(blob, name) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
}
