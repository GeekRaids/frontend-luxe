export const categories = [
  { id: "actors", name: "Actors" },
  { id: "musicians", name: "Pop & Afrobeats" },
  { id: "metal-bands", name: "Metal Bands" },
  { id: "k-pop", name: "K-Pop" },
  { id: "comedians", name: "Comedians" },
];

export const celebrities = [
  // ACTORS
  {
    id: "leo-dicaprio",
    name: "Leonardo DiCaprio",
    category: "actors",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    reviews: 124,
    description: "Academy Award-winning actor known for complex and unconventional roles.",
    trending: true,
    tier: "Gold"
  },
  {
    id: "dwayne-johnson",
    name: "Dwayne Johnson",
    category: "actors",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    reviews: 310,
    description: "Charismatic action star and producer.",
    trending: true,
    tier: "Silver"
  },
  {
    id: "zendaya",
    name: "Zendaya",
    category: "actors",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    reviews: 205,
    description: "Emmy-winning actress and global fashion icon.",
    trending: false,
    tier: "Gold"
  },
  
  // POP & AFROBEATS
  {
    id: "taylor-swift",
    name: "Taylor Swift",
    category: "musicians",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
    rating: 5.0,
    reviews: 890,
    description: "Global pop superstar and prolific songwriter.",
    trending: true,
    tier: "Gold"
  },
  {
    id: "burna-boy",
    name: "Burna Boy",
    category: "musicians",
    image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    reviews: 156,
    description: "Grammy-winning Afrobeats giant.",
    trending: true,
    tier: "Silver"
  },
  {
    id: "wizkid",
    name: "Wizkid",
    category: "musicians",
    image: "https://images.unsplash.com/photo-1482855549413-2a669f50e50f?q=80&w=600&auto=format&fit=crop",
    rating: 4.7,
    reviews: 142,
    description: "Pioneering Afrobeats artist recognized globally.",
    trending: true,
    tier: "Silver"
  },

  // METAL BANDS (Requested specifically)
  {
    id: "metallica",
    name: "Metallica",
    category: "metal-bands",
    image: "https://images.unsplash.com/photo-1662990640498-7517e4add394?q=80&w=600&auto=format&fit=crop",
    rating: 5.0,
    reviews: 1100,
    description: "Pioneers of thrash metal and global heavy music icons.",
    trending: true,
    tier: "Gold"
  },
  {
    id: "slipknot",
    name: "Slipknot",
    category: "metal-bands",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    reviews: 840,
    description: "Grammy-winning heavy metal band known for chaotic, thrilling performances.",
    trending: false,
    tier: "Silver"
  },
  {
    id: "iron-maiden",
    name: "Iron Maiden",
    category: "metal-bands",
    image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    reviews: 950,
    description: "Legends of the New Wave of British Heavy Metal.",
    trending: false,
    tier: "Gold"
  },
  {
    id: "bmth",
    name: "Bring Me The Horizon",
    category: "metal-bands",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    reviews: 500,
    description: "Boundary-pushing rock and metalcore titans.",
    trending: true,
    tier: "Silver"
  },
  {
    id: "a7x",
    name: "Avenged Sevenfold",
    category: "metal-bands",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop",
    rating: 4.7,
    reviews: 420,
    description: "Progressive and hard rock visionaries.",
    trending: false,
    tier: "Silver"
  },

  // K-POP
  {
    id: "bts",
    name: "BTS",
    category: "k-pop",
    image: "https://images.unsplash.com/photo-1493225457224-ca2faefbedd6?q=80&w=600&auto=format&fit=crop",
    rating: 5.0,
    reviews: 1200,
    description: "Global K-pop phenomenon and record breakers.",
    trending: true,
    tier: "Gold"
  },

  // COMEDIANS
  {
    id: "kevin-hart",
    name: "Kevin Hart",
    category: "comedians",
    image: "https://images.unsplash.com/photo-1541278107931-e006523892df?q=80&w=600&auto=format&fit=crop",
    rating: 4.9,
    reviews: 580,
    description: "Energetic stand-up comedian and blockbuster actor.",
    trending: true,
    tier: "Silver"
  }
];
