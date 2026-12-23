import fs from 'node:fs';
import path from 'node:path';
import esbuild from 'esbuild';

const root = 'C:/Users/camer/.gemini/antigravity/scratch/salad-square-app';
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');

// 1. Grab compiled CSS from dist/assets
const cssFile = fs.readdirSync(path.join(distDir, 'assets')).find((f) => f.endsWith('.css'));
const css = fs.readFileSync(path.join(distDir, 'assets', cssFile), 'utf8');

// 2. Bundle JS as classic IIFE (works cleanly from file:// on Android Chrome!)
const outJsPath = path.join(root, 'offline-bundle.js');
await esbuild.build({
  entryPoints: [path.join(root, 'src', 'main.jsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  loader: { '.js': 'jsx', '.css': 'empty' },
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: outJsPath,
});

let js = fs.readFileSync(outJsPath, 'utf8');

// 3. Inline logo & square-bowl photos as base64 data URIs
const inlineAssets = [
  ['./logo.png', path.join(publicDir, 'logo.png'), 'image/jpeg'],
  ['./images/keto-berry-zest.jpg', path.join(publicDir, 'images', 'keto-berry-zest.jpg'), 'image/jpeg'],
  ['./images/power-pesto-grain.jpg', path.join(publicDir, 'images', 'power-pesto-grain.jpg'), 'image/jpeg'],
  ['./images/southwest-spicy-chicken.jpg', path.join(publicDir, 'images', 'southwest-spicy-chicken.jpg'), 'image/jpeg'],
  ['./images/square-special.jpg', path.join(publicDir, 'images', 'square-special.jpg'), 'image/jpeg'],
  ['./images/caesar-salad.jpg', path.join(publicDir, 'images', 'caesar-salad.jpg'), 'image/jpeg'],
  ['./images/cobb-salad.jpg', path.join(publicDir, 'images', 'cobb-salad.jpg'), 'image/jpeg'],
  ['./images/greek-salad.jpg', path.join(publicDir, 'images', 'greek-salad.jpg'), 'image/jpeg'],
  ['./images/chef-salad.jpg', path.join(publicDir, 'images', 'chef-salad.jpg'), 'image/jpeg'],
  ['./images/caprese-salad.jpg', path.join(publicDir, 'images', 'caprese-salad.jpg'), 'image/jpeg'],
];

for (const [needle, filePath, mime] of inlineAssets) {
  if (fs.existsSync(filePath)) {
    const b64 = fs.readFileSync(filePath).toString('base64');
    const dataUri = `data:${mime};base64,${b64}`;
    js = js.split(needle).join(dataUri);
  }
}

// Skip service worker registration when opened from file://
js = js.replace('if("serviceWorker"in navigator)', 'if(false&&"serviceWorker"in navigator)');

const logoDataUri = `data:image/jpeg;base64,${fs.readFileSync(path.join(publicDir, 'logo.png')).toString('base64')}`;

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#1B5E3A" />
  <link rel="icon" type="image/png" href="${logoDataUri}" />
  <title>Salad Square — Fast Food, Finally Fresh</title>
  <style>${css}</style>
</head>
<body class="bg-[#EFEAD9] text-[#1E2B22] antialiased">
  <div id="root"></div>
  <script>${js.replace(/<\/script>/gi, '<\\/script>')}</script>
</body>
</html>`;

const outHtml = path.join(root, 'SaladSquare.html');
fs.writeFileSync(outHtml, html, 'utf8');
fs.unlinkSync(outJsPath);
console.log(`WROTE ${outHtml} (${Math.round(html.length / 1024)} KB)`);
