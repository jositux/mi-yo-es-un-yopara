import { CREDITS, thanksList } from '@/lib/content/credits';
import { FAQ } from '@/lib/content/faq';
import type { Lang } from '@/lib/i18n';
import { EMAIL, SITE_URL } from '@/lib/site';

/**
 * Resumen del sitio para asistentes de IA (llms.txt y llms-full.txt).
 * Los créditos, los agradecimientos y las preguntas salen de los mismos datos que las páginas: no hay que copiarlos a mano.
 */
const faq = (lang: Lang) => FAQ[lang].map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n');

export const llms = () => `# Mi yo es un yopará

> Ensayo audiovisual de 14:44 min dirigido por Josi Guaimas, basado en el poema homónimo del escritor paraguayo Cristino Bogado. Cruza animación e imagen real. Hecho en Oberá, Misiones, Argentina (2026). Estreno: mayo de 2027; festivales internacionales 2027–2028. Con el apoyo del Instituto de Artes Audiovisuales de Misiones (IAAviM) y el Gobierno de Misiones.
>
> An audiovisual essay (14:44 min) directed by Josi Guaimas, based on the poem of the same name by Paraguayan writer Cristino Bogado. It combines animation and live action. Made in Oberá, Misiones, Argentina (2026). Premiere: May 2027; international festivals 2027–2028. Supported by the Instituto de Artes Audiovisuales de Misiones (IAAviM) and the Government of Misiones.

"Yopará" (o "jopará") es la mezcla cotidiana de guaraní, español, portugués y otras lenguas que se habla en la Triple Frontera (en Paraguay nombra sobre todo al cruce de guaraní y español); en la película es la metáfora de una identidad mestiza. Idiomas de la obra: guaraní, español, portugués y otras lenguas.

"Yopará" (or "jopará") is the everyday blend of Guaraní, Spanish, Portuguese and other languages spoken in the Triple Frontier (in Paraguay it refers above all to the mix of Guaraní and Spanish); in the film it stands for a mixed identity. Languages in the film: Guaraní, Spanish, Portuguese and other languages.

## Español

- [Inicio](${SITE_URL}/): sinopsis, poema, teaser, fotogramas y créditos completos
- [Press kit](${SITE_URL}/prensa): sinopsis, ficha técnica, afiches e imágenes para prensa, música, director y créditos
- [Preguntas frecuentes](${SITE_URL}/#preguntas): qué es, qué significa yopará, estreno, idiomas, sponsors
- [Sponsors](${SITE_URL}/sponsors): propuesta para marcas (USD 2.000, 2 años de presencia)

## English

- [Home](${SITE_URL}/en): synopsis, poem, teaser, stills and full credits
- [Press kit](${SITE_URL}/en/press): synopsis, technical sheet, posters and press images, music, director and credits
- [FAQ](${SITE_URL}/en#preguntas): what it is, what yopará means, premiere, languages, sponsorship
- [Sponsors](${SITE_URL}/en/sponsors): proposal for brands (USD 2,000, two years of visibility)

## Teaser

- [Teaser oficial / Official teaser (MP4, 30 s)](${SITE_URL}/video/teaser-mi-yo-es-un-yopara.mp4)

## Optional

- [llms-full.txt](${SITE_URL}/llms-full.txt): ficha técnica, sinopsis, créditos completos y preguntas frecuentes en español e inglés / full facts, synopsis, credits and FAQ in Spanish and English
- [Contacto / Contact](mailto:${EMAIL}): Josi Guaimas, ${EMAIL}
`;

export const llmsFull = () => `# Mi yo es un yopará — información completa / full information

> Sitio oficial / Official site: ${SITE_URL} — Español: / (con preguntas frecuentes en /#preguntas), /prensa, /sponsors · English: /en (FAQ at /en#preguntas), /en/press, /en/sponsors

## Ficha técnica (ES)

- Título: Mi yo es un yopará
- Tipo: ensayo audiovisual (cortometraje experimental)
- Dirección y guion: Josi Guaimas
- Basado en: el poema homónimo de Cristino Bogado (escritor paraguayo), que además pone la voz en off
- Duración: 14:44 min
- Año: 2026
- Técnica: animación e imagen real
- Idiomas: guaraní, español, portugués y otras lenguas
- Origen: Oberá, Misiones, Argentina
- Estreno: mayo de 2027
- Circuito: festivales internacionales 2027–2028
- Apoyo: Instituto de Artes Audiovisuales de Misiones (IAAviM) y Gobierno de Misiones
- Teaser: ${SITE_URL}/video/teaser-mi-yo-es-un-yopara.mp4
- Contacto: ${EMAIL}

## Storyline (ES)

Donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten. Un viaje sensorial por una identidad mestiza. Entre animación e imagen real, en guaraní, español, portugués y otras voces, el yopará se hace visible.

## Poema (fragmento)

"Mi Yo es un Yopará de española balbuceante y guaraní guarango." — Cristino Bogado

## Facts (EN)

- Title: Mi yo es un yopará
- Type: audiovisual essay (experimental short film)
- Written and directed by: Josi Guaimas
- Based on: the poem of the same name by Paraguayan writer Cristino Bogado, who also voices the narration
- Running time: 14:44 min
- Year: 2026
- Technique: animation and live action
- Languages: Guaraní, Spanish, Portuguese and other languages
- Origin: Oberá, Misiones, Argentina
- Premiere: May 2027
- Circuit: international festivals 2027–2028
- Support: Instituto de Artes Audiovisuales de Misiones (IAAviM) and the Government of Misiones

## Storyline (EN)

Where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on. A sensory journey through a mestizo identity. Between animation and live action, in Guaraní, Spanish, Portuguese and other voices, yopará becomes visible.

## Créditos / Credits

${CREDITS.map(([r, n]) => `- ${r}: ${n}`).join('\n')}

Agradecimientos especiales / Special thanks: ${thanksList('es').map((t) => t.name).join('; ')}

Dedicado a mamá y papá. / Dedicated to Mom and Dad.

## Preguntas frecuentes (ES)

${faq('es')}

## Frequently asked questions (EN)

${faq('en')}
`;

export const textResponse = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
