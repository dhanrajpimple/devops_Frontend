import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Calendar, MapPin } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import heroImage from '@/assets/hero-wedding.jpg';

const services = [
  {
    icon: Heart,
    title: 'Full Planning',
    description: 'From vision to reality, we handle every detail of your dream wedding.',
  },
  {
    icon: Calendar,
    title: 'Day-Of Coordination',
    description: 'Seamless execution on your special day, so you can simply enjoy.',
  },
  {
    icon: MapPin,
    title: 'Destination Weddings',
    description: 'Curating magical celebrations in the world\'s most beautiful locations.',
  },
];

const Home = () => {
  const heroReveal = useScrollReveal();
  const welcomeReveal = useScrollReveal();
  const servicesReveal = useScrollReveal();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Romantic wedding couple"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="absolute inset-0 bg-background/30" />
        </div>

        {/* Hero Content */}
        <div
          ref={heroReveal.ref}
          className={`relative z-10 text-center px-6 max-w-4xl mx-auto transition-all duration-1000 ${
            heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <p className="text-xs md:text-sm tracking-[0.4em] text-primary uppercase mb-6 font-light">
            Wedding Planning & Design
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
            Prema Bandha
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 font-light mb-4">
            Crafting Unforgettable Beginnings
          </p>
          <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto mb-10">
            Your Ultimate Wedding Planning Partner
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Begin Your Journey
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
            <Button variant="elegant" size="lg" asChild>
              <Link to="/portfolio">View Our Work</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border border-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div
            ref={welcomeReveal.ref}
            className={`max-w-3xl mx-auto text-center transition-all duration-1000 delay-200 ${
              welcomeReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
              Welcome
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 leading-tight">
              A Warm Welcome to Prema Bandha
            </h2>
            <p className="text-foreground/70 leading-relaxed text-base md:text-lg mb-6">
              We're thrilled to have you on board and can't wait to help you create unforgettable memories. 
              Our team is dedicated to providing you with exceptional service, attention to detail, 
              and a stress-free experience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              From intimate ceremonies to grand celebrations, we transform your vision into reality 
              with meticulous care and creative elegance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-6">
          <div
            ref={servicesReveal.ref}
            className={`mb-16 text-center transition-all duration-1000 ${
              servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">
              Our Services
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              How We Can Help
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`group relative p-8 rounded-2xl glass-card hover-lift transition-all duration-500 ${
                  servicesReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150 + 300}ms` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon size={24} className="text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Border */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-primary/30 transition-colors pointer-events-none" />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Button variant="elegant" size="lg" asChild>
              <Link to="/about">
                Discover Our Story
                <ArrowRight size={16} className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <blockquote className="max-w-3xl mx-auto text-center">
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground/90 leading-relaxed italic">
              "Where love writes its most beautiful chapter, we craft the perfect setting."
            </p>
            <footer className="mt-8">
              <div className="w-12 h-px bg-primary mx-auto mb-4" />
              <cite className="text-xs tracking-[0.3em] text-muted-foreground uppercase not-italic">
                Prema Bandha
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>
    </main>
  );
};

export default Home;
