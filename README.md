# miyoesunyopara.com

Sitio del cortometraje *Mi yo es un yopará* (Next.js).

- `/` — home cinematográfica (video de fondo, teaser, fotogramas)
- `/prensa` — press kit
- `/sponsors` — sponsors (español)
- `/en/sponsors` — sponsors (English)

Contenido editable en `lib/data.ts` (imágenes, créditos) y en `components/PressPage.tsx` / `components/SponsorsPage.tsx`.
Imágenes en `public/img`, audio en `public/audio`.

## Probar en tu Mac

```
npm install
npm run dev
```

y abrir http://localhost:3000

## Publicar en Vercel

```
npx vercel login
npx vercel --prod --scope josituxs-projects
npx vercel domains add miyoesunyopara.com --scope josituxs-projects
```
