// Runs after `npm run build` (the "postbuild" script). Writes one static HTML file per route
// with its own title, description, canonical URL and page text, so crawlers see content
// without running JavaScript. React still takes over in the browser.
process.env.NODE_ENV = 'production';
process.env.BABEL_ENV = 'production';

const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const root = path.resolve(__dirname, '..');
const src = path.join(root, 'src') + path.sep;
const build = path.join(root, 'build');
const assets = require(path.join(build, 'asset-manifest.json')).files;

// Let Node load the app's source: compile JSX/ESM, ignore CSS, map images to their built URLs.
const loadJs = require.extensions['.js'];
require.extensions['.js'] = (module, filename) => {
  if (!filename.startsWith(src)) return loadJs(module, filename);
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [
      [require.resolve('@babel/preset-env'), { targets: { node: 'current' }, modules: 'commonjs' }],
      [require.resolve('@babel/preset-react'), { runtime: 'automatic' }],
    ],
  });
  return module._compile(code, filename);
};
require.extensions['.css'] = () => {};
for (const ext of ['.png', '.svg']) {
  require.extensions[ext] = (module, filename) => {
    module.exports = assets[`static/media/${path.basename(filename)}`] || '';
  };
}

const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const { AppContent } = require('../src/App.js');
const { ROUTE_META, SITE_URL } = require('../src/routeMeta.js');

const template = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function replace(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, () => value);
}

function render(url, { title, description }, canonical) {
  const app = renderToString(
    React.createElement(StaticRouter, { location: url }, React.createElement(AppContent))
  );
  let html = replace(template, /<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
  html = replace(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escape(description)}"/>`);
  html = replace(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escape(title)}"/>`);
  html = replace(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escape(description)}"/>`);
  html = replace(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, canonical ? `<link rel="canonical" href="${canonical}"/>` : '<meta name="robots" content="noindex"/>');
  return replace(html, /<div id="root"><\/div>/, `<div id="root">${app}</div>`);
}

// "/" -> index.html, "/learn/z-scores" -> learn/z-scores.html (served at the URL without ".html")
for (const [url, meta] of Object.entries(ROUTE_META)) {
  const file = path.join(build, url === '/' ? 'index.html' : `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(url, meta, SITE_URL + url));
}

// Unknown addresses get a real 404 instead of a copy of the home page
fs.writeFileSync(
  path.join(build, '404.html'),
  render('/404', { title: 'Page not found | Multiple Normal Distributions Grapher', description: 'This page does not exist.' }, null)
);
console.log(`prerender: wrote ${Object.keys(ROUTE_META).length} pages and 404.html`);
