export interface Category {
  slug: string;
  name: string;
  short: string;
  number: string;
  description: string;
}

export const categories: Category[] = [
  {
    slug: "mode",
    name: "Mode",
    short: "Mode",
    number: "01",
    description:
      "Silhouettes, matières, garde-robe : le vêtement comme langage et la façon dont on l'habite au quotidien.",
  },
  {
    slug: "maison",
    name: "Maison & déco",
    short: "Maison",
    number: "02",
    description:
      "Intérieurs, objets, matières et lumière : habiter avec intention, sans accumuler.",
  },
  {
    slug: "technologie",
    name: "Technologie",
    short: "Tech",
    number: "03",
    description:
      "Outils, écrans et innovations utiles : la technique au service du quotidien, pas l'inverse.",
  },
  {
    slug: "voyage",
    name: "Voyage",
    short: "Voyage",
    number: "04",
    description:
      "Destinations, adresses et art de la lenteur : voir le monde sans courir après les cartes postales.",
  },
  {
    slug: "art-de-vivre",
    name: "Art de vivre",
    short: "Art de vivre",
    number: "05",
    description:
      "Tables, rituels, culture et gestes : l'art de faire du quotidien une matière à observer.",
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((category) => [category.slug, category])
);
