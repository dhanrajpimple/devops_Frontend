import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, ExternalLink } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import portfolio1 from '@/assets/portfolio-1.jpg';
import portfolio2 from '@/assets/portfolio-2.jpg';
import portfolio3 from '@/assets/portfolio-3.jpg';
import portfolio4 from '@/assets/portfolio-4.jpg';
import portfolio5 from '@/assets/portfolio-5.jpg';
import portfolio6 from '@/assets/portfolio-6.jpg';

const categories = ['All', 'Weddings', 'Engagements', 'Destinations'];

const portfolioItems = [
  { id: 1, src: portfolio1, category: 'Weddings', title: 'Grand Ballroom Elegance' },
  { id: 2, src: portfolio2, category: 'Engagements', title: 'Cliffside Romance' },
  { id: 3, src: portfolio3, category: 'Weddings', title: 'Garden Ceremony' },
  { id: 4, src: portfolio4, category: 'Weddings', title: 'First Dance Magic' },
  { id: 5, src: portfolio5, category: 'Destinations', title: 'Beach Paradise' },
  { id: 6, src: portfolio6, category: 'Weddings', title: 'Eternal Symbols' },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const headerReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <main className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.4em] text-primary uppercase mb-6 animate-fade-in">
            Our Work
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Moments Etched in Time
          </h1>
        </div>
      </section>

      {/* Cinematic Reel Placeholder */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div
            ref={headerReveal.ref}
            className={`relative aspect-video max-w-5xl mx-auto rounded-2xl overflow-hidden glass-card transition-all duration-1000 ${
              headerReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <img
              src={portfolio4}
              alt="Featured wedding moment"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
              <button className="w-20 h-20 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center hover:bg-primary/30 hover:scale-110 transition-all duration-300 hoverable">
                <Play size={32} className="text-primary ml-1" />
              </button>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-serif text-xl text-foreground">Witness the Magic We Create</p>
              <p className="text-sm text-foreground/60 mt-1">Our Cinematic Reel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 text-xs tracking-[0.15em] uppercase rounded-full border transition-all duration-300 hoverable ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-transparent text-foreground/70 border-border hover:border-primary/50 hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div
            ref={galleryReveal.ref}
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item.id)}
                className={`group relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer transition-all duration-700 ${
                  galleryReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100 + 200}ms` }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                  <p className="font-serif text-lg text-foreground">{item.title}</p>
                  <p className="text-xs text-primary tracking-wider uppercase mt-1">{item.category}</p>
                </div>
                {/* Border on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-xl transition-colors pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* View Full Gallery CTA */}
      <section className="py-16 md:py-24 text-center">
        <div className="container mx-auto px-6">
          <p className="text-muted-foreground mb-6">
            Explore our complete collection of magical moments
          </p>
          <Button variant="hero" size="lg" asChild>
            <a
              href="https://www.instagram.com/premabandha?igsh=MWc4ZHZnY2s3d2x5YQ=="
              target="_blank"
              rel="noopener noreferrer"
            >
              View Our Full Gallery
              <ExternalLink size={16} className="ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-foreground/60 hover:text-foreground text-2xl hoverable"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
          <img
            src={portfolioItems.find(p => p.id === selectedImage)?.src}
            alt="Full size"
            className="max-w-full max-h-[85vh] object-contain rounded-lg animate-scale-in"
          />
        </div>
      )}
    </main>
  );
};

export default Portfolio;
