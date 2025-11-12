#!/usr/bin/env node
/**
 * Script simples de minificação (HTML, CSS, JS) sem dependências externas.
 * Executa leitura dos arquivos fonte, remove comentários/espacos redundantes
 * e escreve versões prontas para deploy em /dist.
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const files = [
    { src: 'html/index.html', dest: 'dist/index.html', type: 'html' },
    { src: 'css/base.css', dest: 'dist/css/base.min.css', type: 'css' },
    { src: 'css/layout.css', dest: 'dist/css/layout.min.css', type: 'css' },
    { src: 'css/components.css', dest: 'dist/css/components.min.css', type: 'css' },
    { src: 'css/utilities.css', dest: 'dist/css/utilities.min.css', type: 'css' },
    { src: 'js/app.js', dest: 'dist/js/app.min.js', type: 'js' },
    { src: 'js/router.js', dest: 'dist/js/router.min.js', type: 'js' },
    { src: 'js/routes.js', dest: 'dist/js/routes.min.js', type: 'js' },
    { src: 'js/state.js', dest: 'dist/js/state.min.js', type: 'js' },
    { src: 'js/modules/navigation.js', dest: 'dist/js/modules/navigation.min.js', type: 'js' },
    { src: 'js/modules/feedback.js', dest: 'dist/js/modules/feedback.min.js', type: 'js' },
    { src: 'js/modules/theme.js', dest: 'dist/js/modules/theme.min.js', type: 'js' },
    { src: 'js/modules/filters.js', dest: 'dist/js/modules/filters.min.js', type: 'js' },
    { src: 'js/modules/donations.js', dest: 'dist/js/modules/donations.min.js', type: 'js' },
    { src: 'js/modules/formValidation.js', dest: 'dist/js/modules/formValidation.min.js', type: 'js' },
    { src: 'js/modules/modals.js', dest: 'dist/js/modules/modals.min.js', type: 'js' },
    { src: 'js/modules/registerForm.js', dest: 'dist/js/modules/registerForm.min.js', type: 'js' },
    { src: 'js/data/homeData.js', dest: 'dist/js/data/homeData.min.js', type: 'js' },
    { src: 'js/data/projectsData.js', dest: 'dist/js/data/projectsData.min.js', type: 'js' },
    { src: 'js/data/registerData.js', dest: 'dist/js/data/registerData.min.js', type: 'js' },
    { src: 'js/templates/homeTemplate.js', dest: 'dist/js/templates/homeTemplate.min.js', type: 'js' },
    { src: 'js/templates/projectsTemplate.js', dest: 'dist/js/templates/projectsTemplate.min.js', type: 'js' },
    { src: 'js/templates/registerTemplate.js', dest: 'dist/js/templates/registerTemplate.min.js', type: 'js' }
];

function ensureDir(filePath) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
}

function minifyCSS(content) {
    return content
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{};:,])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim();
}

function minifyHTML(content) {
    return content
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/\s{2,}/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
}

function minifyJS(content) {
    const withoutBlockComments = content.replace(/\/\*[\s\S]*?\*\//g, '');
    const withoutLineComments = withoutBlockComments.replace(/(^|\s)\/\/.*$/gm, '$1');
    return withoutLineComments
        .replace(/\s*\n+\s*/g, ' ')
        .replace(/\s{2,}/g, ' ')
        .trim();
}

const minifiers = {
    css: minifyCSS,
    html: minifyHTML,
    js: minifyJS
};

fs.rmSync(distDir, { recursive: true, force: true });

files.forEach(({ src, dest, type }) => {
    const absoluteSrc = path.join(rootDir, src);
    if (!fs.existsSync(absoluteSrc)) {
        console.warn(`Arquivo "${src}" não encontrado, ignorando.`);
        return;
    }

    const content = fs.readFileSync(absoluteSrc, 'utf8');
    const minified = minifiers[type](content);
    const outputPath = path.join(rootDir, dest);
    ensureDir(outputPath);
    fs.writeFileSync(outputPath, minified, 'utf8');
    console.log(`✔ Minificado: ${src} -> ${dest}`);
});

console.log('\nArquivos minificados gerados em /dist.');

