import { copyText } from './site.js?v=mv49';
import { url, $ } from './data.js';

const index = $('#report-index');
const button = $('#copy-index');
if (index && button) {
  index.textContent = url('agent/index.md');
  button.hidden = false;
  button.addEventListener('click', () => copyText(index.textContent, 'Index Link Copied'));
}
