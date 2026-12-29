// Baut src/* zu einer einzigen, eigenständigen index.html zusammen.
// Aufruf: node build.js
const fs = require('fs');
const path = require('path');
const src = p => fs.readFileSync(path.join(__dirname, 'src', p), 'utf8')
  .replace(/\/\* @include (\S+) \*\//g, (_, f) => fs.readFileSync(path.join(__dirname, 'src', f), 'utf8'));

// <!-- @DATA --> wird zu allen Fragendateien aus src/data (ohne _loader.js und refs.js)
const list = (dir, skip = []) => fs.readdirSync(path.join(__dirname, 'src', dir))
  .filter(f => f.endsWith('.js') && !f.startsWith('_') && !skip.includes(f)).sort();
const dataFiles = list('data', ['refs.js']);
// <!-- @QUIZ --> wird zu allen Dateien aus src/quiz (Modus „Erraten“)
const quizFiles = list('quiz');
// <!-- @NUM --> wird zu allen Dateien aus src/num (Modus „Zahlen“)
const numFiles = list('num');
// <!-- @GEO --> wird zu den Street-View-Standorten aus src/geo
const geoFiles = list('geo');

const html = src('index.html')
  .replace('<!-- @DATA -->', dataFiles.map(f => `<!-- @inline-js data/${f} -->`).join('\n'))
  .replace('<!-- @NUM -->', numFiles.map(f => `<!-- @inline-js num/${f} -->`).join('\n'))
  .replace('<!-- @QUIZ -->', quizFiles.map(f => `<!-- @inline-js quiz/${f} -->`).join('\n'))
  .replace('<!-- @GEO -->', geoFiles.map(f => `<!-- @inline-js geo/${f} -->`).join('\n'))
  .replace(/<!-- @inline-css (\S+) -->/g, (_, f) => `<style>\n${src(f)}</style>`)
  .replace(/<!-- @inline-js (\S+) -->/g, (_, f) => `<script>\n${src(f).replace(/<\/script/gi, '<\\/script')}\n</script>`);

// Versionskennung aus dem Inhalt, damit Host und Gäste dieselbe Fassung spielen
const ver = require('crypto').createHash('sha1').update(html).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(__dirname, 'index.html'), html.replace("'@BUILD@'", `'${ver}'`));
console.log(`index.html gebaut (${(html.length / 1024).toFixed(0)} KB)`);
