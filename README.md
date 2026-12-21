# FlapLash

Organizador visual de marcadores: tus accesos directos en tableros, con buscador, temas claro y oscuro y copias de seguridad en JSON.

**Abrir la app:** https://josefpm.github.io/Flaplash/

Toda la app está en `index.html`. Los tableros se guardan en el navegador de cada persona, no en este repositorio.

## Sincronizar entre dispositivos (opcional)

Los tableros se pueden guardar en un Gist secreto de GitHub (`flaplash-data.json`):

1. Crea un token en GitHub con solo el permiso `gist`: https://github.com/settings/tokens/new?scopes=gist&description=FlapLash
2. En la app, pulsa la nube, pega el token y pulsa «Conectar con GitHub». Hazlo en cada navegador o móvil.

La app lee el Gist al abrirse, al volver a ella y cada 5 minutos, y lo actualiza cada vez que cambias algo. El token solo se guarda en el navegador de cada dispositivo.
