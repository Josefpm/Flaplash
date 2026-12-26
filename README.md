# FlapLash

🇬🇧 [Read in English](README.en.md)

Organizador visual de marcadores: tus accesos directos en tableros y subpestañas, con buscador, temas claro y oscuro, copias de seguridad y sincronización opcional con GitHub.

**Probarla:** https://josefpm.github.io/Flaplash/

Cada persona que la usa tiene sus propios tableros, guardados en su navegador. Nadie más los ve, tampoco el autor.

## Uso rápido

- **Añadir un enlace:** pulsa un hueco vacío.
- **Abrir enlaces:** se abren en la misma pestaña. Con el botón de la flecha (arriba a la derecha) se abren en una pestaña nueva; con la rueda del ratón, siempre en una nueva.
- **Renombrar una pestaña:** doble clic sobre ella.
- **Crear una subpestaña:** mantén Ctrl (Cmd en Mac), haz clic en varios bloques y suelta la tecla. Ponle nombre y color; con doble clic sobre ella se cambian o se deshace.
- **En el móvil:** mantén pulsado un bloque para editarlo, borrarlo o marcarlo para una subpestaña. Mantén pulsado y arrastra para moverlo.
- **Mover un bloque a otra subpestaña:** arrástralo encima de ella.
- **Candado:** protege un tablero con contraseña. Sus enlaces se guardan cifrados (AES-256), también en GitHub y en los respaldos. Si olvidas la contraseña, no se pueden recuperar.
- **Instalarla:** en el móvil, menú del navegador → «Añadir a pantalla de inicio». Funciona también sin conexión.

## Tener tu propia copia

No hace falta depender de esta web. Tienes dos opciones:

1. **Tu propio GitHub (recomendado):** pulsa **Fork** arriba a la derecha en esta página. En tu copia, ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)` y pulsa **Save**. En un minuto la tendrás en `https://TU-USUARIO.github.io/Flaplash/`.
2. **Solo el archivo:** descarga `index.html` y ábrelo con el navegador. Funciona todo, incluida la sincronización; lo único que necesita una web (GitHub Pages u otra) es instalarla y usarla sin conexión.

## Sincronizar entre dispositivos (opcional)

Los tableros se pueden guardar en un Gist secreto de **tu** cuenta de GitHub (`flaplash-data.json`):

1. Crea un token con solo el permiso `gist`: https://github.com/settings/tokens/new?scopes=gist&description=FlapLash
2. En la app, pulsa la nube, pega el token y pulsa «Conectar con GitHub». Hazlo en cada navegador o móvil.

La app lee el Gist al abrirse, al volver a ella y cada 5 minutos, y lo actualiza cuando cambias algo. Si dos dispositivos cambian cosas a la vez, combina los cambios; si chocan en el mismo tablero, guarda las dos versiones. El token solo se guarda en el navegador de cada dispositivo.

Aviso: el Gist secreto no aparece en tu perfil, pero quien tenga su enlace puede verlo. Los tableros con candado van cifrados; el resto, solo ligeramente ofuscados.

## Modificarla

Toda la app está en `index.html` (HTML, estilos y JavaScript). Los estilos de [Tailwind CSS](https://tailwindcss.com/) van ya compilados dentro del archivo. Si añades clases de Tailwind nuevas, regenera los estilos con [Node.js](https://nodejs.org/):

```
node actualizar-estilos.mjs
```

Si cambias archivos de la app, sube también el número de `CACHE` en `sw.js` para que los dispositivos instalados reciban la versión nueva.

## Licencia

[MIT con Commons Clause](LICENSE): puedes usarla (también en una empresa), copiarla, modificarla y compartirla gratis, manteniendo el aviso de origen (FlapLash, de [Josefpm](https://github.com/Josefpm/Flaplash)). Lo que no está permitido es **venderla** sin permiso del autor.
