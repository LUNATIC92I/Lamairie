/**
 * Photothèque du portail : photographies réelles de N'Djamena sous licence libre
 * (Wikimedia Commons / Flickr). Chaque image conserve l'attribution exigée par sa licence,
 * reprise automatiquement sur la page « Crédits photographiques ».
 *
 * Pour remplacer une photo par une image officielle de la Mairie : déposer le fichier
 * dans /public/images puis modifier `src`, `credit` et `license` ci-dessous.
 */
export type Photo = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  source: string;
};

export const photos = {
  hero: {
    src: "/images/ndjamena-panorama.webp",
    alt: "Vue panoramique de N'Djamena sous un ciel d'orage, avec ses avenues arborées et ses bâtiments administratifs",
    caption: "N'Djamena à l'approche de la saison des pluies",
    credit: "Ken Doerr (Chester, Royaume-Uni)",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Storm_clouds_over_N%27Djamena_(15386229016).jpg",
  },
  cityscape: {
    src: "/images/ndjamena-vue-aerienne.webp",
    alt: "Vue aérienne du centre de N'Djamena depuis l'aéroport international",
    caption: "Le centre-ville vu des hauteurs",
    credit: "Goldsztajn",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:N%27Djamena_International_Airport,_Chad.jpg",
  },
  chari: {
    src: "/images/fleuve-chari.webp",
    alt: "Le fleuve Chari bordé de végétation à N'Djamena",
    caption: "Le Chari, fleuve nourricier de la capitale",
    credit: "D-Stanley",
    license: "CC BY 2.0",
    source: "https://www.flickr.com/photos/79721788@N00/23265844792",
  },
  nation: {
    src: "/images/place-de-la-nation.webp",
    alt: "Statue équestre monumentale sur la Place de la Nation à N'Djamena",
    caption: "Place de la Nation",
    credit: "Ismouz",
    license: "CC BY 2.0",
    source: "https://www.flickr.com/photos/53046532@N03/4951715331",
  },
  street: {
    src: "/images/avenue-alifa-zezerty.webp",
    alt: "Avenue Alifa Zezerty, rue ombragée de N'Djamena avec passants et véhicules",
    caption: "Avenue Alifa Zezerty",
    credit: "Korom10",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Avenue_Alifa_Zezerty.jpg",
  },
  avenue: {
    src: "/images/avenue-maldom-bada.webp",
    alt: "Avenue Maldom Bada (El Nimery), artère bitumée de N'Djamena",
    caption: "Avenue Maldom Bada (El Nimery)",
    credit: "Korom10",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Avenue_Maldom_bada_(El_nimery).jpg",
  },
  banks: {
    src: "/images/berges-du-chari.webp",
    alt: "Berges verdoyantes du fleuve Chari à N'Djamena",
    caption: "La verdure des berges du Chari",
    credit: "Makia Annaelle Hyacinthe",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:La_verdure_autour_du_fleuve_Chari_de_N%27Djamena.jpg",
  },
  sunset: {
    src: "/images/coucher-de-soleil-chari.webp",
    alt: "Coucher de soleil sur le fleuve à N'Djamena",
    caption: "Coucher de soleil sur le Chari",
    credit: "Makia Annaelle Hyacinthe",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Le_couch%C3%A9_du_soleil_%C3%A0_N%27Djamena.jpg",
  },
  mosque: {
    src: "/images/grande-mosquee-roi-faycal.webp",
    alt: "Façade de la Grande Mosquée Roi Fayçal de N'Djamena",
    caption: "Grande Mosquée Roi Fayçal",
    credit: "Mahmoud Sabir97",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Vue_du_Mosqu%C3%A9e_Roi_Faycal_de_N%27Djam%C3%A8na.jpg",
  },
  historic: {
    src: "/images/fort-lamy-1955.webp",
    alt: "Photographie d'archives de 1955 : prière devant la mosquée de Fort-Lamy",
    caption: "Fort-Lamy (aujourd'hui N'Djamena), 1955",
    credit: "Touring Club Italiano (archives)",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Photo_Prayer_time_in_front_of_the_Fort_Lamy_mosque,_now_N%27Djamena_1955_-_Touring_Club_Italiano_BBH_133.jpg",
  },
  hospital: {
    src: "/images/hopital-la-renaissance.webp",
    alt: "Entrée de l'hôpital La Renaissance à N'Djamena",
    caption: "Hôpital La Renaissance",
    credit: "Mahmood-td",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Vue_de_l%E2%80%99h%C3%B4pital_la_renaissance_de_N%E2%80%99Dja%C3%A9na.jpg",
  },
  market: {
    src: "/images/marche-gomme-arabique.webp",
    alt: "Paniers de gomme arabique sur un étal de marché à N'Djamena",
    caption: "Gomme arabique sur un étal",
    credit: "Legeekdunord",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Gomme_arabique_(25613).jpg",
  },
  crafts: {
    src: "/images/artisanat-festival-dary.webp",
    alt: "Objets d'artisanat traditionnel tchadien exposés lors du festival Dary",
    caption: "Artisanat au festival Dary",
    credit: "Legeekdunord",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Festival_dary_(80263).jpg",
  },
  logone: {
    src: "/images/fleuve-logone.webp",
    alt: "Paysage des rives du Logone à N'Djamena au crépuscule",
    caption: "Les rives du Logone",
    credit: "Dreoindji Ines Service",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Le_fleuve_Logone_de_N%E2%80%99Djamena_(44078).jpg",
  },
} satisfies Record<string, Photo>;

/** L'Hôtel de Ville n'ayant pas encore de photographie libre de droits, la Place de la Nation est utilisée. */
export const cityhallPhoto = photos.nation;

export const allPhotos: Photo[] = Object.values(photos);
