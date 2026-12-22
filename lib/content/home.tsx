/** Textos de la home en español e inglés. */

/** Miniatura decorativa dentro de la frase del storyline (fotogramas ya publicados). */
const Thumb = ({ src }: { src: string }) => (
  <span className="thumb" aria-hidden="true">
    <img src={src} alt="" loading="lazy" decoding="async" width={960} height={540} />
  </span>
);
const TH = {
  ordem: '/img/t/mi-yo-es-un-yopara-prensa-14-ordem-e-progresso.jpg',
  animales: '/img/t/animales-sobre-la-piel.jpg',
  manada: '/img/t/mi-yo-es-un-yopara-prensa-05-apyka-en-manada.jpg',
  tatu: '/img/t/mi-yo-es-un-yopara-prensa-11-tatu-de-madera.jpg',
};

export const HOME = {
  es: {
    credit: 'Un ensayo audiovisual de Josi Guaimas',
    based: 'Basado en el poema homónimo de Cristino Bogado',
    creditMob: 'Dirigido por Josi Guaimas',
    basedMob: 'Basado en el poema de Cristino Bogado',
    teaser: 'Ver teaser',
    down: 'Bajar',
    sound: 'Sonido del teaser',
    enlarge: 'Agrandar',
    lines: ['Mi Yo es un Yopará de española balbuceante y guaraní guarango.', 'Es una comida verbal, una oración gastronómica.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontera'],
    story: (
      <>
        Donde las palabras <Thumb src={TH.ordem} /> se mezclan, <Thumb src={TH.animales} /> <em>las pieles se vuelven territorio.</em> Sobre ellas circulan{' '}
        <em>los apyká,</em> <Thumb src={TH.manada} /> criaturas de madera que reciben el lenguaje <Thumb src={TH.tatu} /> y lo transmiten.
      </>
    ),
    storyP:
      'Un viaje sensorial por una identidad mestiza. Entre animación e imagen real, en guaraní, español, portugués y otras voces, el yopará se hace visible.',
    dividerAlt: 'Yaguareté Apyká sobre la piel',
    creditsLabel: 'Créditos',
    thanks: 'Agradecimientos especiales',
    dedic: 'Dedicado a mamá y papá.',
    ficha: [
      ['Duración', '14:44 min'],
      ['Técnica', 'Animación e imagen real'],
      ['Idiomas', 'Guaraní, español, portugués y otros idiomas'],
      ['Origen', 'Oberá, Misiones, Argentina'],
      ['Estreno', 'Mayo 2027'],
      ['Circuito', 'Festivales internacionales 2027–2028'],
    ],
    faq: {
      title: 'Preguntas frecuentes',
      lead: 'Lo esencial sobre Mi yo es un yopará: qué es, de qué trata, cuándo se estrena y cómo acompañarlo.',
      more: 'Para más información, imágenes y créditos completos, visitá',
    },
  },
  en: {
    credit: 'An audiovisual essay by Josi Guaimas',
    based: 'Based on the poem of the same name by Cristino Bogado',
    creditMob: 'Directed by Josi Guaimas',
    basedMob: 'Based on the poem by Cristino Bogado',
    teaser: 'Watch teaser',
    down: 'Scroll down',
    sound: 'Teaser sound',
    enlarge: 'Enlarge',
    lines: ['My Self is a Yopará of stammering Spanish and rough Guaraní.', 'It is a verbal meal, a gastronomic prayer.'],
    aside: ['Oberá, Misiones, AR', 'Triple Frontier'],
    story: (
      <>
        Where words <Thumb src={TH.ordem} /> blend, <Thumb src={TH.animales} /> <em>skins become territory.</em> Across them move <em>the apyká,</em>{' '}
        <Thumb src={TH.manada} /> wooden creatures that receive language <Thumb src={TH.tatu} /> and pass it on.
      </>
    ),
    storyP:
      'A sensory journey through a mestizo identity. Between animation and live action, in Guaraní, Spanish, Portuguese and other voices, yopará becomes visible.',
    dividerAlt: 'Apyká jaguar on the skin',
    creditsLabel: 'Credits',
    thanks: 'Special thanks',
    dedic: 'Dedicated to Mom and Dad.',
    ficha: [
      ['Running time', '14:44 min'],
      ['Technique', 'Animation and live action'],
      ['Languages', 'Guaraní, Spanish, Portuguese and other languages'],
      ['Origin', 'Oberá, Misiones, Argentina'],
      ['Premiere', 'May 2027'],
      ['Circuit', 'International festivals 2027–2028'],
    ],
    faq: {
      title: 'Frequently asked questions',
      lead: 'The essentials about Mi yo es un yopará: what it is, what it is about, when it premieres and how to support it.',
      more: 'For more information, images and full credits, see',
    },
  },
};
