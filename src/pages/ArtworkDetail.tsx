import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getArtworkById, getSimilarArtworks } from "@/data/artworks";
import Layout from "@/components/Layout";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const artwork = id ? getArtworkById(id) : null;
  const similarArtworks = id ? getSimilarArtworks(id) : [];

  if (!artwork) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4 text-gallery-charcoal">Artwork Not Found</h1>
            <p className="text-muted-foreground mb-8">The artwork you're looking for doesn't exist.</p>
            <Link to="/gallery">
              <Button className="bg-gradient-accent text-white hover:shadow-glow transition-all duration-300">
                Back to Gallery
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link to="/gallery">
              <Button variant="ghost" className="hover:bg-gallery-cream transition-all duration-300">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Gallery
              </Button>
            </Link>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image */}
            <div className="animate-scale-in">
              <div className="relative group">
                <img
                  src={artwork.imageUrl}
                  alt={artwork.title}
                  className="w-full h-auto rounded-lg shadow-elegant transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6 animate-fade-in">
              <div>
                <Badge className="bg-gradient-accent text-white border-0 mb-4">
                  {artwork.category}
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-gallery-charcoal mb-4">
                  {artwork.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gallery-cream rounded-lg">
                  <User className="w-5 h-5 text-gallery-gold" />
                  <div>
                    <p className="text-sm text-muted-foreground">Artist</p>
                    <p className="font-semibold text-gallery-charcoal">{artwork.artist}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-gallery-cream rounded-lg">
                  <Calendar className="w-5 h-5 text-gallery-gold" />
                  <div>
                    <p className="text-sm text-muted-foreground">Year</p>
                    <p className="font-semibold text-gallery-charcoal">{artwork.year}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-6 bg-white rounded-lg shadow-elegant border-l-4 border-gallery-gold">
                <Tag className="w-5 h-5 text-gallery-gold mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-gallery-charcoal leading-relaxed">{artwork.description}</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-accent text-white hover:shadow-glow transition-all duration-300 flex-1">
                  Add to Favorites
                </Button>
                <Button variant="outline" className="border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-white transition-all duration-300 flex-1">
                  Share Artwork
                </Button>
              </div>
            </div>
          </div>

          {/* Similar Artworks */}
          {similarArtworks.length > 0 && (
            <section className="animate-slide-up">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gallery-charcoal mb-4">
                  Similar Artworks
                </h2>
                <p className="text-muted-foreground">
                  Discover more pieces from the same category or style
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {similarArtworks.map((similarArtwork, index) => (
                  <Card 
                    key={similarArtwork.id} 
                    className="group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-hover border-0 shadow-elegant animate-fade-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={similarArtwork.imageUrl}
                          alt={similarArtwork.title}
                          className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <Link 
                          to={`/artwork/${similarArtwork.id}`}
                          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          <Button className="bg-white/90 text-gallery-charcoal hover:bg-white transition-all duration-300">
                            View Details
                          </Button>
                        </Link>
                      </div>
                      <div className="p-4">
                        <h3 className="text-lg font-bold mb-2 text-gallery-charcoal group-hover:text-gallery-gold transition-colors duration-300">
                          {similarArtwork.title}
                        </h3>
                        <p className="text-muted-foreground mb-1 text-sm">{similarArtwork.artist}</p>
                        <p className="text-xs text-gallery-gold font-medium">{similarArtwork.year}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Link to="/gallery">
                  <Button variant="outline" className="border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-white transition-all duration-300">
                    Explore More Artworks
                  </Button>
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ArtworkDetail;