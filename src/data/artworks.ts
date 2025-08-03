// Import artwork images (5 masterpieces)
import starryNightImg from "@/assets/starry-night.jpg";
import monaLisaImg from "@/assets/mona-lisa.jpg";
import greatWaveImg from "@/assets/great-wave.jpg";
import persistenceMemoryImg from "@/assets/persistence-memory.jpg";
import girlPearlEarringImg from "@/assets/girl-pearl-earring.jpg";

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  description: string;
  imageUrl: string;
  category: string;
  featured?: boolean;
  similarArtworks?: string[]; // IDs of similar artworks
}

export const artworks: Artwork[] = [
  {
    id: "starry-night",
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    year: 1889,
    description: "One of the most recognized paintings in the history of Western culture. Van Gogh painted this masterpiece while he was a patient in the asylum of Saint-Paul-de-Mausole near Saint-Rémy-de-Provence, France.",
    imageUrl: starryNightImg,
    category: "Post-Impressionism",
    featured: true,
    similarArtworks: ["mona-lisa", "great-wave", "persistence-memory"]
  },
  {
    id: "mona-lisa",
    title: "Mona Lisa",
    artist: "Leonardo da Vinci",
    year: 1503,
    description: "A half-length portrait painting by the Italian Renaissance artist Leonardo da Vinci. The painting is thought to be a portrait of Lisa Gherardini, the wife of a Florentine merchant.",
    imageUrl: monaLisaImg,
    category: "Renaissance",
    featured: true,
    similarArtworks: ["starry-night", "girl-pearl-earring", "great-wave"]
  },
  {
    id: "great-wave",
    title: "The Great Wave off Kanagawa",
    artist: "Hokusai",
    year: 1831,
    description: "A woodblock print by the Japanese ukiyo-e artist Hokusai. It was published sometime between 1829 and 1833 in the late Edo period as the first print in Hokusai's series Thirty-six Views of Mount Fuji.",
    imageUrl: greatWaveImg,
    category: "Japanese Art",
    featured: true,
    similarArtworks: ["starry-night", "mona-lisa", "persistence-memory"]
  },
  {
    id: "persistence-memory",
    title: "The Persistence of Memory",
    artist: "Salvador Dalí",
    year: 1931,
    description: "A surrealist painting by artist Salvador Dalí. The well-known surrealist piece introduced the image of the soft melting pocket watch, and epitomizes Dalí's theory of 'softness' and 'hardness'.",
    imageUrl: persistenceMemoryImg,
    category: "Surrealism",
    featured: true,
    similarArtworks: ["starry-night", "great-wave", "girl-pearl-earring"]
  },
  {
    id: "girl-pearl-earring",
    title: "Girl with a Pearl Earring",
    artist: "Johannes Vermeer",
    year: 1665,
    description: "An oil painting by Dutch Golden Age painter Johannes Vermeer. It is a tronie of a girl wearing an exotic dress, an unusual turban, and what was thought to be a very large pearl as an earring.",
    imageUrl: girlPearlEarringImg,
    category: "Baroque",
    featured: true,
    similarArtworks: ["mona-lisa", "persistence-memory", "starry-night"]
  }
];

export const getArtworkById = (id: string): Artwork | undefined => {
  return artworks.find(artwork => artwork.id === id);
};

export const getArtworksByCategory = (category: string): Artwork[] => {
  return artworks.filter(artwork => artwork.category === category);
};

export const getFeaturedArtworks = (): Artwork[] => {
  return artworks.filter(artwork => artwork.featured);
};

export const getSimilarArtworks = (artworkId: string): Artwork[] => {
  const artwork = getArtworkById(artworkId);
  if (!artwork || !artwork.similarArtworks) return [];
  
  return artwork.similarArtworks
    .map(id => getArtworkById(id))
    .filter((artwork): artwork is Artwork => artwork !== undefined);
};