import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { artworks } from "@/data/artworks";
import Layout from "@/components/Layout";

const Gallery = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(artworks.map(artwork => artwork.category)))];

  const filteredArtworks = artworks.filter(artwork => {
    const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || artwork.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gallery-charcoal">
              Art Collection
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our extensive collection of masterpieces from renowned artists across different eras and styles
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-12 animate-slide-up">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
              <div className="w-full md:w-96">
                <Input
                  type="text"
                  placeholder="Search artworks or artists..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full transition-all duration-300 focus:ring-gallery-gold focus:border-gallery-gold"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className={`transition-all duration-300 ${
                      selectedCategory === category
                        ? "bg-gradient-accent text-white shadow-glow"
                        : "border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-white"
                    }`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Results count */}
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing {filteredArtworks.length} of {artworks.length} artworks
            </p>
          </div>

          {/* Artworks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredArtworks.map((artwork, index) => (
              <Card 
                key={artwork.id} 
                className="group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-hover animate-fade-in border-0 shadow-elegant"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Link 
                      to={`/artwork/${artwork.id}`}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Button className="bg-white/90 text-gallery-charcoal hover:bg-white transition-all duration-300 shadow-elegant">
                        View Details
                      </Button>
                    </Link>
                    
                    {artwork.featured && (
                      <Badge className="absolute top-3 right-3 bg-gradient-accent text-white border-0">
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold mb-2 text-gallery-charcoal group-hover:text-gallery-gold transition-colors duration-300 line-clamp-1">
                      {artwork.title}
                    </h3>
                    <p className="text-muted-foreground mb-1 text-sm">{artwork.artist}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-xs text-gallery-gold font-medium">{artwork.year}</p>
                      <Badge variant="outline" className="text-xs border-gallery-silver text-muted-foreground">
                        {artwork.category}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* No results */}
          {filteredArtworks.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gallery-cream rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gallery-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gallery-charcoal mb-2">
                No artworks found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or category filter
              </p>
              <Button 
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                variant="outline"
                className="border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-white transition-all duration-300"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Gallery;