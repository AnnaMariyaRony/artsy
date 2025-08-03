import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getFeaturedArtworks } from "@/data/artworks";
import Layout from "@/components/Layout";

const Home = () => {
  const featuredArtworks = getFeaturedArtworks().slice(0, 3);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Discover Art That
            <span className="block bg-gradient-accent bg-clip-text text-transparent">
              Moves You
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-slide-up">
            Explore the world's most magnificent art collection. From classical masterpieces to contemporary marvels.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-scale-in">
            <Link to="/gallery">
              <Button size="lg" className="bg-gradient-accent hover:shadow-glow transition-all duration-300 text-white px-8 py-3">
                Explore Gallery
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gallery-charcoal transition-all duration-300 px-8 py-3">
                Join Now
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-gallery-gold/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gallery-gold/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      </section>

      {/* Featured Artworks Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gallery-charcoal">
              Featured Masterpieces
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our carefully curated selection of the world's most celebrated artworks
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArtworks.map((artwork, index) => (
              <Card 
                key={artwork.id} 
                className="group cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-hover animate-fade-in border-0 shadow-elegant"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={artwork.imageUrl}
                      alt={artwork.title}
                      className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Link 
                      to={`/artwork/${artwork.id}`}
                      className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Button className="mb-4 bg-white/90 text-gallery-charcoal hover:bg-white transition-all duration-300">
                        View Details
                      </Button>
                    </Link>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 text-gallery-charcoal group-hover:text-gallery-gold transition-colors duration-300">
                      {artwork.title}
                    </h3>
                    <p className="text-muted-foreground mb-1">{artwork.artist}</p>
                    <p className="text-sm text-gallery-gold font-medium">{artwork.year}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/gallery">
              <Button size="lg" variant="outline" className="border-gallery-gold text-gallery-gold hover:bg-gallery-gold hover:text-white transition-all duration-300">
                View All Artworks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gallery-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gallery-charcoal">
                Where Art Meets
                <span className="block text-gallery-gold">Innovation</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our gallery showcases the finest collection of artworks from around the world. 
                From Renaissance masterpieces to contemporary innovations, we bring you closer 
                to the stories, techniques, and emotions behind each creation.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gallery-gold mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Artworks</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gallery-gold mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Artists</div>
                </div>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
                alt="Gallery Interior"
                className="rounded-lg shadow-elegant w-full"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-accent rounded-full opacity-80 animate-float"></div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;