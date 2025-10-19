const fs = require('fs');
const postcss = require('postcss');
const tailwind = require('@tailwindcss/postcss');
const autoprefixer = require('autoprefixer');
const path = require('path');

const root = process.cwd();
const inputPath = path.join(root, 'app', 'globals.css');
const outPath = path.join(root, 'app', 'tailwind.css');

async function build() {
  const css = fs.readFileSync(inputPath, 'utf8');
  const processor = postcss([tailwind(), autoprefixer()]);
  try {
    const result = await processor.process(css, { from: inputPath, to: outPath });
    fs.writeFileSync(outPath, result.css);
    if (result.map) fs.writeFileSync(outPath + '.map', result.map.toString());
    console.log('Tailwind build complete:', outPath);
  } catch (err) {
    console.error('Tailwind build failed');
    console.error(err);
    process.exit(1);
  }
}

build();
