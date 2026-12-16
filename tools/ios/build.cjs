const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const out = path.join(root, 'www');
const assets = path.join(__dirname, 'privacy-assets');

const cloudFonts = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  '<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;800&display=swap" rel="stylesheet">',
].join('\n');
const settings = '<p class="help"><b>Mobile:</b>';
function replaceOne(source, target, replacement) {
  const pos = source.indexOf(target);
  if (pos === -1 || source.indexOf(target, pos + target.length) !== -1) {
    throw new Error('Expected exactly one iOS packaging marker: ' + target);
  }
  return source.slice(0, pos) + replacement + source.slice(pos + target.length);
}
let html = fs.readFileSync(path.join(root, 'game/index.html'), 'utf8');
html = replaceOne(html, cloudFonts, '<link rel="stylesheet" href="ios-support/fonts.css">');
html = replaceOne(html, settings, fs.readFileSync(path.join(assets, 'privacy-fragment.html'), 'utf8') + settings);
fs.mkdirSync(out, { recursive: true });
fs.cpSync(assets, path.join(out, 'ios-support'), { recursive: true, filter: source => !source.endsWith('privacy-fragment.html') });
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('Packaged Spring Trials with local fonts and an in-app privacy policy.');
