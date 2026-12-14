import { copyText } from './site.js?v=26d14';
import { url, $ } from './data.js';

const index = $('#report-index');
const button = $('#copy-index');
if (index && button) {
  index.textContent = url('agent/index.md');
  button.hidden = false;
  button.addEventListener('click', () => copyText(index.textContent, 'Index Link Copied'));
}
