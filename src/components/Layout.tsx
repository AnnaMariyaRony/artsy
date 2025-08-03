import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  
  const isActivePage = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <nav className="bg-white/80 backdrop-blur-md border-b border-gallery-silver sticky top-0 z-50 shadow-elegant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <div className="w-8 h-8 bg-gradient-accent rounded-full flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <span className="text-white font-bold text-sm">AG</span>
                </div>
                <span className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                  ArtGallery
                </span>
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:text-gallery-gold",
                  isActivePage("/") 
                    ? "text-gallery-gold border-b-2 border-gallery-gold" 
                    : "text-foreground hover:bg-gallery-cream"
                )}
              >
                Home
              </Link>
              <Link
                to="/gallery"
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 hover:text-gallery-gold",
                  isActivePage("/gallery") 
                    ? "text-gallery-gold border-b-2 border-gallery-gold" 
                    : "text-foreground hover:bg-gallery-cream"
                )}
              >
                Gallery
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost" className="hover:bg-gallery-cream hover:text-gallery-gold transition-all duration-300">
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-gradient-accent hover:shadow-glow transition-all duration-300 text-white">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-gallery-charcoal text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AG</span>
                </div>
                <span className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                  ArtGallery
                </span>
              </div>
              <p className="text-gallery-silver">
                Discover the world's finest art collection. From classical masterpieces to contemporary works.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gallery-gold">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gallery-silver hover:text-gallery-gold transition-colors duration-300">Home</Link></li>
                <li><Link to="/gallery" className="text-gallery-silver hover:text-gallery-gold transition-colors duration-300">Gallery</Link></li>
                <li><Link to="/login" className="text-gallery-silver hover:text-gallery-gold transition-colors duration-300">Login</Link></li>
                <li><Link to="/signup" className="text-gallery-silver hover:text-gallery-gold transition-colors duration-300">Sign Up</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gallery-gold">Contact</h3>
              <p className="text-gallery-silver">
                123 Art Street<br />
                Gallery District<br />
                New York, NY 10001
              </p>
            </div>
          </div>
          
          <div className="border-t border-gallery-silver/20 mt-8 pt-8 text-center">
            <p className="text-gallery-silver">
              © 2024 ArtGallery. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;