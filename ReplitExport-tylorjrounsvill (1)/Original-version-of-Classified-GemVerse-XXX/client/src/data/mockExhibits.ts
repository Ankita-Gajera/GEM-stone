// This file contains mock data for the metaverse exhibits
// In a production environment, this would be fetched from the API

export interface MetaverseExhibit {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  type: 'trading' | 'auction' | 'museum';
}

export const metaverseExhibits: MetaverseExhibit[] = [
  {
    id: 1,
    title: "Virtual Trading Floor",
    description: "Negotiate and trade gemstones with other collectors in real-time",
    imageUrl: "https://images.unsplash.com/photo-1520333789090-1afc82db536a",
    type: "trading"
  },
  {
    id: 2,
    title: "Live Auction Events",
    description: "Participate in scheduled auctions for rare and exclusive gemstones",
    imageUrl: "https://images.unsplash.com/photo-1626908013351-800ddd734b8a",
    type: "auction"
  },
  {
    id: 3,
    title: "Interactive Museum",
    description: "Learn about gemstone history and properties in our educational exhibits",
    imageUrl: "https://images.unsplash.com/photo-1633537066008-1850c4841de1",
    type: "museum"
  }
];

export default metaverseExhibits;
