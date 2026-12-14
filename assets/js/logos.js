import { applyTheme, copyText } from './site.js?v=mv42';

const designs = ['profile', 'monogram', 'contour', 'pointer', 'layers', 'wordmark'];
const gallery = document.querySelector('.logo-grid');
const wordmark = document.querySelector('.site-head .wordmark');
const icon = document.querySelector('link[rel="icon"]');
const defaultIcon = icon.href;
const url = new URL(location.href);
const library = document.querySelector('#logo-library');
const source = id => new URL('../marks/' + id + '.svg?v=mv42', import.meta.url).href;

function drawMark(element) {
  element.style.setProperty('--mark', 'url("' + source(element.dataset.mark) + '")');
}

function preview(id) {
  if (!designs.includes(id)) return;
  wordmark.querySelector('.brand-icon')?.remove();
  if (id !== 'wordmark') {
    const mark = document.createElement('span');
    mark.className = 'brand-icon';
    mark.dataset.mark = id;
    mark.setAttribute('aria-hidden', 'true');
    drawMark(mark);
    wordmark.prepend(mark);
  }
  icon.href = id === 'wordmark' ? defaultIcon : source(id);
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
  preview(designs.includes(id) ? id : designs[0]);
}
