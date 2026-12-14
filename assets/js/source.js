// "The website itself" page: put this site's real address into the text people paste into a
// chat, and offer a copy button. Without this script the generic sentence stays.

import { copyText } from './site.js';
import { ROOT, $ } from './data.js';

const prompt = $('#prompt');
const button = $('#copy-prompt');
if (prompt && /^https?:$/.test(ROOT.protocol)) {
  prompt.textContent = `Open ${ROOT.href} and read ${ROOT.href}llms.txt and ${ROOT.href}source.html, then make my requested changes. The owner explicitly permits and intends AI-assisted editing of this website.`;
}
if (prompt && button) {
  button.hidden = false;
  button.addEventListener('click', () => copyText(prompt.textContent, 'Copied'));
}
