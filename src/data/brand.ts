export const BRAND = {
  name: 'ROBSON ALVES',
  subtitle: 'Cocktails & Drinks',
  fullName: 'Robson Alves – Cocktails & Drinks',
  logoUrl: 'https://i.postimg.cc/3JQd92mh/robson-alves-logo.png',
  instagramHandle: '@robsonalvesdrinks',
  links: {
    instagram: 'https://www.instagram.com/robsonalvesdrinks/',
    maps: 'https://maps.app.goo.gl/xEZcYR4DiQ26YQbw6?g_st=ac',
    googleReview: 'https://search.google.com/local/writereview?placeid=ChIJn7pUxGPhqgcRzGi_17QtGKc',
  },
  heroImage: '/src/assets/images/hero_cocktail_bar_1795907127194.jpg',
  aboutImage: '/src/assets/images/about_lounge_experience_1795907126719.jpg',
} as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  themeLabel: string;
  aspectClass: string;
}

/**
 * Editorial gallery visuals inspired by @robsonalvesdrinks.
 * Neutral visual themes only — no invented drink names, ingredients, or prices.
 */
export const GALLERY_ITEMS: readonly GalleryItem[] = [
  {
    id: 'taças-especiais',
    src: '/src/assets/images/gallery_ruby_coupe_1795907127862.jpg',
    alt: 'Coquetel colorido em taça especial com apresentação delicada e iluminação quente',
    themeLabel: 'Taças especiais',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'drinks-com-frutas',
    src: '/src/assets/images/gallery_citrus_balloon_1795907131825.jpg',
    alt: 'Drink refrescante com frutas frescas e acabamento aromático servido em taça ampla',
    themeLabel: 'Drinks com frutas',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'apresentacoes-criativas',
    src: '/src/assets/images/gallery_smoked_amber_1795907130641.jpg',
    alt: 'Apresentação criativa de coquetel especial com fumaça aromática em copo de cristal',
    themeLabel: 'Apresentações criativas',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'momentos-especiais',
    src: '/src/assets/images/gallery_tropical_toast_1795907131076.jpg',
    alt: 'Brinde com drinks coloridos em clima acolhedor e luz ambiente dourada',
    themeLabel: 'Momentos especiais',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ambiente-acolhedor',
    src: '/src/assets/images/about_lounge_experience_1795907126719.jpg',
    alt: 'Ambiente acolhedor e sofisticado do espaço para aproveitar com amigos',
    themeLabel: 'Nosso ambiente',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'coquetelaria-no-balcao',
    src: '/src/assets/images/hero_cocktail_bar_1795907127194.jpg',
    alt: 'Coquetéis especiais preparados no balcão com iluminação em tons dourados',
    themeLabel: 'Coquetéis especiais',
    aspectClass: 'aspect-[16/10]',
  },
] as const;
