import { applyTheme, copyText } from './site.js?v=mv47';

const designs = ['click-lock', 'vault-dial', 'vault-door', 'keyhole', 'cursor-lock', 'safe-wheel'];
const gallery = document.querySelector('.logo-grid');
const mark = document.querySelector('.site-head .wordmark .brand-icon');
const defaultMark = mark.dataset.mark;
const inlineIcon = mark.firstElementChild;
const icon = document.querySelector('link[rel="icon"]');
const url = new URL(location.href);
const library = document.querySelector('#logo-library');
const source = id => new URL('../marks/' + id + '.svg?v=mv47', import.meta.url).href;

function drawMark(element) {
  element.style.setProperty('--mark', 'url("' + source(element.dataset.mark) + '")');
}

function preview(id) {
  if (!designs.includes(id)) return;
  mark.dataset.mark = id;
  if (id === defaultMark) {
    mark.replaceChildren(inlineIcon);
    mark.style.removeProperty('--mark');
  } else {
    mark.replaceChildren();
    drawMark(mark);
  }
  icon.href = source(id);
  if (!gallery) return;
  for (const button of gallery.querySelectorAll('[data-option]')) {
    button.setAttribute('aria-pressed', String(button.dataset.option === id));
  }
  url.searchParams.set('mark', id);
  updateLinks();
}

function updateLinks() {
  const mode = document.documentElement.dataset.theme ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  for (const button of document.querySelectorAll('#preview-mode button')) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  }
  url.searchParams.set('theme', mode);
  library.href = 'index.html' + url.search;
  history.replaceState(history.state, '', url);
}

// Switching the preview doesn't change the visitor's saved theme or the public logo.
if (gallery) {
  gallery.querySelectorAll('.brand-icon').forEach(drawMark);
  for (const button of gallery.querySelectorAll('button')) {
    button.addEventListener('click', () => preview(button.dataset.option));
  }
  for (const button of document.querySelectorAll('#preview-mode button')) {
    button.addEventListener('click', () => applyTheme(button.dataset.mode, false));
  }
  document.addEventListener('themechange', updateLinks);
  document.querySelector('#logo-link').addEventListener('click', () => copyText(url.href, 'Preview Link Copied'));
}
const id = url.searchParams.get('mark');
if (gallery || designs.includes(id)) {
  preview(designs.includes(id) ? id : defaultMark);
}
