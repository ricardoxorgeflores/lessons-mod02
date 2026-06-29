# Inglés Para Todos Instituto - GitHub Pages

Proyecto listo para subir a GitHub Pages.

## Archivos principales

- `index.html`
- `styles.css`
- `app.js`
- `.nojekyll`
- `materials/ppt/`

## Audio

Los botones de audio usan la voz del navegador con `SpeechSynthesisUtterance` configurado en inglés americano:

```js
speech.lang = 'en-US';
```

El audio reproduce **solo el texto en inglés**. Las traducciones en español se muestran en pantalla, pero no se leen.

## PowerPoints

Los botones de descarga apuntan a los archivos PPTX dentro de:

- `materials/ppt/grammar/`
- `materials/ppt/vocabulary/`
- `materials/ppt/extra/`

Para que los botones funcionen, descomprime los ZIP de PowerPoint dentro de la misma carpeta del proyecto, respetando la estructura `materials/ppt/...`.

## GitHub Pages

Sube todos los archivos a la raíz del repositorio y activa:

Settings → Pages → Deploy from a branch → main → /root
