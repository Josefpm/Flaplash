// Configuración de Tailwind para FlapLash.
// Los estilos ya compilados van dentro de index.html; para regenerarlos tras cambiar clases:
//   node actualizar-estilos.mjs
const fs = require('fs');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8')
  .replace(/\/\* tailwind:inicio \*\/[\s\S]*?\/\* tailwind:fin \*\//, '');

module.exports = {
  darkMode: 'class',
  content: [{ raw: html, extension: 'html' }],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        tile: '0 4px 12px rgba(0, 0, 0, 0.15)',
        'tile-hover': '0 10px 25px rgba(0, 0, 0, 0.28)',
      },
    },
  },
};
