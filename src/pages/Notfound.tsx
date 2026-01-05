import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-6">
        <p className="text-8xl md:text-9xl font-serif text-primary/30 mb-4">404</p>
        <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          The page you're looking for seems to have wandered off. Let's get you back on track.
        </p>
        <Button variant="hero" size="lg" asChild>
          <Link to="/">
            <Home size={18} className="mr-2" />
            Return Home
          </Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFound;
