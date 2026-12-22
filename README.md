# miyoesunyopara.com

Sitio del ensayo audiovisual *Mi yo es un yopará* (Next.js, App Router).

| Página | Español | English |
| --- | --- | --- |
| Home (teaser, fotogramas, créditos, preguntas) | `/` | `/en` |
| Press kit | `/prensa` | `/en/press` |
| Sponsors | `/sponsors` | `/en/sponsors` |

## Qué editar y dónde

| Quiero cambiar… | Archivo |
| --- | --- |
| Créditos y agradecimientos | `lib/content/credits.ts` |
| Preguntas frecuentes | `lib/content/faq.ts` |
| Fotogramas: títulos y orden | `lib/content/stills.ts` |
| Textos de la home | `lib/content/home.tsx` |
| Textos de Prensa | `lib/content/press.tsx` |
| Textos de Sponsors | `lib/content/sponsors.ts` |
| Título y descripción en Google | `lib/seo/metadata.ts` |
| Mail, teléfono, teaser | `lib/site.ts` |

Los créditos, los agradecimientos y las preguntas se escriben una sola vez: de ahí salen las páginas, los datos
estructurados y `llms-full.txt`. Al cambiar textos, actualizar la fecha `UPDATED` en `app/sitemap.ts`.

## Estructura

```
app/(es), app/(en)   rutas; un layout raíz por idioma, para que <html lang> salga bien desde el servidor
app/llms*.txt        resumen del sitio para asistentes de IA (generado)
components/
  layout/            documento base, menú, pie, armazón de páginas internas, 404
  home/              una sección por archivo; effects/ tiene el movimiento de cada una
  press/ sponsors/   páginas internas
  ui/                piezas reutilizables (afiche, galería, visor, listas, íconos)
  effects/           scroll suave, apariciones, partículas
  seo/ analytics/    datos estructurados y Google Analytics
lib/
  content/           textos y datos en español e inglés
  seo/               metadatos, schema.org y llms.txt
styles/              CSS global, de la home y de la 404
```

## Probar en tu Mac

```
npm install
npm run dev
```

y abrir http://localhost:3000

## Publicar

Un push a `main` publica solo en Vercel. Google Analytics se activa con la variable `NEXT_PUBLIC_GA_ID` (solo Production).
