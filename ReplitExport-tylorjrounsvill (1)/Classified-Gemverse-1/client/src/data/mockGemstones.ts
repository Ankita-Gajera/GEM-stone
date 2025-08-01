// This file contains mock data for the gemstone marketplace
// In a production environment, this would be fetched from the API

export interface GemstoneItem {
  id: number;
  name: string;
  type: string;
  caratWeight: number;
  certification: string;
  gradeColor: string;
  clarity: string;
  imageUrl: string;
  modelUrl?: string;
  price: number;
  tokenId: string;
  description: string;
  ownerId: number;
  listed: boolean;
  inLoan?: boolean;
}

export const gemstones: GemstoneItem[] = [
  {
    id: 1,
    name: "Ceylon Blue Sapphire",
    type: "Sapphire",
    caratWeight: 3.2,
    certification: "GIA Certified",
    gradeColor: "AAA",
    clarity: "VS1",
    imageUrl: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375",
    price: 4.55,
    tokenId: "1254",
    description: "Exceptional blue sapphire from Ceylon (Sri Lanka) with excellent clarity and a vivid blue color.",
    ownerId: 2,
    listed: true
  },
  {
    id: 2,
    name: "Argyle Pink Diamond",
    type: "Diamond",
    caratWeight: 1.75,
    certification: "GIA Certified",
    gradeColor: "AAA+",
    clarity: "VVS2",
    imageUrl: "https://images.unsplash.com/photo-1579041673833-a0bf34a41c63",
    price: 12.5,
    tokenId: "0892",
    description: "Rare pink diamond from the Argyle mine in Australia, known for its unique vivid pink color.",
    ownerId: 3,
    listed: true
  },
  {
    id: 3,
    name: "Colombian Emerald",
    type: "Emerald",
    caratWeight: 2.4,
    certification: "GIA Certified",
    gradeColor: "AA",
    clarity: "VS2",
    imageUrl: "https://images.unsplash.com/photo-1581975353408-360c697a155c",
    price: 6.8,
    tokenId: "3421",
    description: "Superior emerald from Colombia displaying the classic rich green color that emeralds are prized for.",
    ownerId: 4,
    listed: true
  },
  {
    id: 4,
    name: "Burmese Ruby",
    type: "Ruby",
    caratWeight: 1.8,
    certification: "GIA Certified",
    gradeColor: "AAA",
    clarity: "VS1",
    imageUrl: "https://images.unsplash.com/photo-1583937443566-6fe1a1c6e400",
    price: 7.2,
    tokenId: "5677",
    description: "Magnificent Burmese ruby with the classic 'pigeon blood' color that commands top prices.",
    ownerId: 1,
    listed: true
  },
  {
    id: 5,
    name: "Paraiba Tourmaline",
    type: "Tourmaline",
    caratWeight: 1.2,
    certification: "GIA Certified",
    gradeColor: "AAA",
    clarity: "VS2",
    imageUrl: "https://images.unsplash.com/photo-1459267809427-7d10578772cf",
    price: 4.2,
    tokenId: "7823",
    description: "Rare neon blue-green tourmaline from Brazil's Paraiba region, highly sought after by collectors.",
    ownerId: 2,
    listed: true
  },
  {
    id: 6,
    name: "Tanzanite",
    type: "Tanzanite",
    caratWeight: 3.5,
    certification: "GIA Certified",
    gradeColor: "AA+",
    clarity: "VVS1",
    imageUrl: "https://images.unsplash.com/photo-1608042314453-ae338d80c427",
    price: 3.8,
    tokenId: "4290",
    description: "Beautiful blue-violet tanzanite gemstone from the foothills of Mount Kilimanjaro, the only place in the world where it's found.",
    ownerId: 3,
    listed: true
  },
  {
    id: 7,
    name: "Star Sapphire",
    type: "Sapphire",
    caratWeight: 4.1,
    certification: "GIA Certified",
    gradeColor: "AA",
    clarity: "SI1",
    imageUrl: "https://images.unsplash.com/photo-1581975353408-360c697a155c",
    price: 5.6,
    tokenId: "6721",
    description: "Mesmerizing star sapphire displaying a distinct six-ray star pattern when viewed under direct light.",
    ownerId: 4,
    listed: true
  },
  {
    id: 8,
    name: "Alexandrite",
    type: "Alexandrite",
    caratWeight: 1.5,
    certification: "GIA Certified",
    gradeColor: "AAA",
    clarity: "VS1",
    imageUrl: "https://images.unsplash.com/photo-1609951651359-c3d0a7a6d637",
    price: 8.3,
    tokenId: "3945",
    description: "Rare alexandrite with remarkable color-changing properties, appearing green in daylight and red in incandescent light.",
    ownerId: 1,
    listed: true
  }
];

export default gemstones;
