import type { Lang } from '@/lib/i18n';

/** Preguntas frecuentes: una sola fuente para la página, el JSON-LD (FAQPage) y llms.txt. */
export type Faq = { q: string; a: string };

const ES: Faq[] = [
  {
    q: '¿Qué es Mi yo es un yopará?',
    a: 'Es un ensayo audiovisual de 14:44 minutos dirigido por Josi Guaimas, que cruza animación e imagen real. Está basado en el poema homónimo del escritor paraguayo Cristino Bogado y fue hecho en Oberá, Misiones, Argentina, en 2026.',
  },
  {
    q: '¿Qué significa yopará?',
    a: 'Jopará quiere decir “mezcla” en guaraní y se pronuncia yopará. Así se llama al habla cotidiana que combina guaraní y español en Paraguay, y que muchos consideran su tercera lengua: nació del contacto entre ambos idiomas hace más de dos siglos. Paraguay tiene al guaraní y al español como lenguas oficiales, y según la Encuesta Permanente de Hogares 2022, alrededor de un tercio de la población mezcla los dos en casa. La mezcla cruza también a Misiones y a la Triple Frontera, donde se suma el portugués. En la película, el yopará es la metáfora de una identidad mestiza hecha de lenguas, objetos y memorias.',
  },
  {
    q: '¿De qué trata la película?',
    a: 'Donde las palabras se mezclan, las pieles se vuelven territorio. Sobre ellas circulan los apyká, criaturas de madera que reciben el lenguaje y lo transmiten. Es un viaje sensorial por una identidad mestiza. Entre animación e imagen real, en guaraní, español, portugués y otras voces, el yopará se hace visible.',
  },
  {
    q: '¿Quién es Cristino Bogado?',
    a: 'Es poeta, narrador y periodista cultural nacido en Asunción, Paraguay, también conocido como Paranaländer. Publicó, entre otros, Perro prole (2008), el ensayo La filosofía del pop (2009), Amor Karaiva (2012), la “no-vela” Pindó Kuñakaraí (2018) y Mandyju (2023). Su escritura juega con el jopará, el portuñol y el guarañol, en diálogo con la escena del portuñol salvaje de Douglas Diegues. Es autor del poema “Mi yo es un yopará”, en el que se basa la película, y pone la voz en off.',
  },
  {
    q: '¿Qué son los apyká?',
    a: 'Apyká es una palabra guaraní que nombra al asiento o banco ritual (de apy, sentarse): entre los mbya guaraní es un objeto ceremonial tallado en madera, un centro desde el cual se ordena el mundo. Muchos de estos bancos tienen forma de animales, y se conservan en colecciones como la del Museo del Barro de Asunción. En la película, estas criaturas de madera recorren una piel que se vuelve paisaje y dan origen al lenguaje.',
  },
  {
    q: '¿Qué es el Kurusú Jegua?',
    a: 'Kurusú jegua quiere decir “cruz adornada”. Es parte del Kurusu Ára, el Día de la Cruz que se celebra cada 3 de mayo en Paraguay y la región: la cruz se viste con chipas, rosarios de maní y caramelos, flores y hojas, y después del rezo se reparte entre quienes participan. La tradición llegó con las misiones jesuitas y franciscanas y sigue viva en muchas familias, como la familia Antar de Asunción, a quien la película agradece. En la película aparece como parte del paisaje de la región.',
  },
  {
    q: '¿Qué es el Museo del Barro?',
    a: 'Es el Centro de Artes Visuales / Museo del Barro de Asunción, Paraguay, fundado en 1979. Reúne arte indígena, arte popular y arte contemporáneo, y es una referencia para conocer la talla en madera y la imaginería de la región, incluidos los apyká que inspiran a las criaturas de la película.',
  },
  {
    q: '¿Cuándo se estrena?',
    a: 'El estreno es en mayo de 2027. Después la película recorre festivales internacionales durante 2027 y 2028.',
  },
  {
    q: '¿Dónde puedo ver el teaser?',
    a: 'El teaser oficial, de 30 segundos, está en la página principal de miyoesunyopara.com.',
  },
  {
    q: '¿En qué idiomas está?',
    a: 'En guaraní, español, portugués y otras lenguas, mezcladas como en el habla cotidiana de la región.',
  },
  {
    q: '¿Quién apoya el proyecto?',
    a: 'El Instituto de Artes Audiovisuales de Misiones (IAAviM) y el Gobierno de Misiones.',
  },
  {
    q: '¿Cómo puedo usar las imágenes en un medio?',
    a: 'En la página de prensa hay afiches y fotogramas en alta calidad para descargar, uno por uno o en un ZIP, libres para uso periodístico citando Mi yo es un yopará, de Josi Guaimas.',
  },
  {
    q: '¿Cómo puede mi marca ser sponsor?',
    a: 'Con un aporte único de USD 2.000, tu marca acompaña la película durante dos años: créditos, afiches, flyers, redes sociales, mercados audiovisuales y el sitio web. Escribí a jm.guaimas@gmail.com para recibir la propuesta formal.',
  },
];

const EN: Faq[] = [
  {
    q: 'What is Mi yo es un yopará?',
    a: 'It is a 14:44-minute audiovisual essay directed by Josi Guaimas that combines animation and live action. It is based on the poem of the same name by Paraguayan writer Cristino Bogado and was made in Oberá, Misiones, Argentina, in 2026.',
  },
  {
    q: 'What does yopará mean?',
    a: 'Jopará means “mixture” in Guaraní and is pronounced yopará. It names the everyday speech that blends Guaraní and Spanish in Paraguay, often called the country’s third language, which grew out of contact between the two over more than two centuries. Guaraní and Spanish are both official languages of Paraguay, and according to the 2022 Permanent Household Survey about a third of the population mixes them at home. The blend also reaches Misiones and the Triple Frontier, where Portuguese joins in. In the film, yopará is a metaphor for a mixed identity made of languages, objects and memories.',
  },
  {
    q: 'What is the film about?',
    a: 'Where words blend, skins become territory. Across them move the apyká, wooden creatures that receive language and pass it on. It is a sensory journey through a mestizo identity. Between animation and live action, in Guaraní, Spanish, Portuguese and other voices, yopará becomes visible.',
  },
  {
    q: 'Who is Cristino Bogado?',
    a: 'He is a poet, fiction writer and cultural journalist born in Asunción, Paraguay, also known as Paranaländer. His books include Perro prole (2008), the essay La filosofía del pop (2009), Amor Karaiva (2012), the “non-novel” Pindó Kuñakaraí (2018) and Mandyju (2023). His writing plays with jopará, Portuñol and Guarañol, in dialogue with Douglas Diegues and the portuñol salvaje scene. He wrote the poem “Mi yo es un yopará”, on which the film is based, and voices the narration.',
  },
  {
    q: 'What are apyká?',
    a: 'Apyká is a Guaraní word for a ritual seat or bench (from apy, to sit). Among the Mbya Guaraní it is a ceremonial object carved in wood, a centre from which the world is ordered. Many of these benches take the shape of animals, and they are kept in collections such as that of the Museo del Barro in Asunción. In the film, these wooden creatures travel across a skin that becomes landscape and give rise to language.',
  },
  {
    q: 'What is the Kurusú Jegua?',
    a: 'Kurusú jegua means “adorned cross”. It belongs to Kurusu Ára, the Day of the Cross celebrated every 3 May in Paraguay and the surrounding region: the cross is dressed with chipa bread, rosaries of peanuts and candies, flowers and leaves, which are shared among everyone after the prayers. The tradition arrived with the Jesuit and Franciscan missions and is still kept by many families, such as the Antar family of Asunción, whom the film thanks. In the film it appears as part of the landscape of the region.',
  },
  {
    q: 'What is the Museo del Barro?',
    a: 'The Centro de Artes Visuales / Museo del Barro in Asunción, Paraguay, was founded in 1979. It brings together Indigenous art, popular art and contemporary art, and is a key reference for the wood carving and imagery of the region, including the apyká that inspire the creatures in the film.',
  },
  {
    q: 'When does it premiere?',
    a: 'The film premieres in May 2027 and then tours international festivals through 2027 and 2028.',
  },
  {
    q: 'Where can I watch the teaser?',
    a: 'The official 30-second teaser is on the home page of miyoesunyopara.com.',
  },
  {
    q: 'What languages is it in?',
    a: 'Guaraní, Spanish, Portuguese and other languages, mixed the way people speak in the region every day.',
  },
  {
    q: 'Who supports the project?',
    a: 'The Instituto de Artes Audiovisuales de Misiones (IAAviM) and the Government of Misiones, Argentina.',
  },
  {
    q: 'Can I use the images in a publication?',
    a: 'The press page offers posters and high-resolution stills to download, one by one or as a ZIP, free for editorial use with credit to Mi yo es un yopará, by Josi Guaimas.',
  },
  {
    q: 'How can my brand become a sponsor?',
    a: 'With a one-time contribution of USD 2,000, your brand accompanies the film for two years: credits, posters, flyers, social media, film markets and the website. Write to jm.guaimas@gmail.com to receive the formal proposal.',
  },
];

export const FAQ: Record<Lang, Faq[]> = { es: ES, en: EN };
