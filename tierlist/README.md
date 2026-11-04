# Tier list de destinos (video vertical)

Pone un tier list (S, A, B, C) sobre `public/video-base.mp4`, hecho con [Remotion](https://www.remotion.dev/) (videos con React).
Cuando ella nombra un destino, la foto aparece en grande en el centro de la tabla con el nombre arriba.
Cuando dice el nivel, la foto vuela a su fila y se achica al alto del renglón.

Resultado: [`../videos/tierlist-destinos-amigos-1080x1920.mp4`](../videos/tierlist-destinos-amigos-1080x1920.mp4) (1080x1920, 72 s, con el audio original).

## Editar

Todo está en [`src/config.ts`](src/config.ts):

- `DESTINATIONS`: nombre, foto, nivel, `nameAt` (segundo en que aparece grande) y `tierAt` (segundo en que vuela a la fila).
- `BOARD`: posición y tamaño de la tabla. `BIG`: tamaño y posición de la foto grande.
- `TIERS`: letras y colores de cada fila.

Las fotos van en `public/destinos/`.

## Renderizar

```bash
npm install
npx remotion studio      # vista previa en el navegador
npm run render           # genera el MP4 en ../videos/
```

En el entorno de la nube se usó el Chromium preinstalado:
`npm run render -- --browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`
