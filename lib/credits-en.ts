/** Créditos y agradecimientos en inglés (los nombres de personas no cambian). */
export const ROLE_EN: Record<string, string> = {
  'Guion y dirección': 'Written and directed by',
  'Producción general': 'Producer',
  'Poema y voz en off': 'Poem and voice-over',
  'Actriz niña': 'Child actress',
  'Storyboard, montaje y edición': 'Storyboard and editing',
  'Concept art, animación, VFX y SFX': 'Concept art, animation, VFX and SFX',
  'Modelado 3D y texturizado': '3D modeling and texturing',
  'Dirección de fotografía': 'Director of photography',
  Filmación: 'Camera',
  'Diseño de altar': 'Altar design',
  'Dirección de arte altar': 'Altar art direction',
  'Esculturas apyká y máscara': 'Apyká sculptures and mask',
  'Música apykás': 'Music, apykás',
  Música: 'Music',
  'Música banderas': 'Music, flags',
  'Música altar': 'Music, altar',
  'Sonido de campo y foley': 'Field sound and foley',
  'Producción de campo': 'Field producer',
  'Asistente de producción': 'Production assistant',
  'Técnicos altar': 'Altar crew',
  Iluminación: 'Lighting',
  'Foto fija': 'Stills photographer',
  'Foto de archivo': 'Archival photography',
  Maquillaje: 'Makeup',
  'Diseño gráfico': 'Graphic design',
  'Vestuario muñeca': 'Doll costume',
};

export const NAME_EN: Record<string, string> = {
  'Tonolec – Fonoteca INAMU. “Toke mitã”, álbum Cantos de la Tierra sin Mal. Coro de Niños de la comunidad mbya guaraní Yryapu y Pindo Poty de Misiones':
    'Tonolec – Fonoteca INAMU. “Toke mitã”, from the album Cantos de la Tierra sin Mal. Children’s choir of the Mbya Guaraní communities Yryapu and Pindo Poty, Misiones',
  'Ambient Space Texture – Andrewkn · freesound.org, licencia CC0': 'Ambient Space Texture – Andrewkn · freesound.org, CC0 license',
};

export const thanksEn = (thanks: string) =>
  thanks
    .replace('Familia Antar por el Kurusú Jegua', 'Antar family, for the Kurusú Jegua')
    .replace('Asunción PY', 'Asunción, Paraguay');
