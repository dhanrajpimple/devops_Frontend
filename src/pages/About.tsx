import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, MessageCircle, Award } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import teamImage from '@/assets/team-portrait.jpg';

const values = [
  {
    icon: Sparkles,
    title: 'Personalized Approach',
    description: 'Every love story is unique. We tailor our services to reflect your individual style and vision.',
  },
  {
    icon: Award,
    title: 'Flawless Execution',
    description: 'Meticulous attention to every detail ensures a seamless, stress-free celebration.',
  },
  {
    icon: MessageCircle,
    title: 'Transparent Communication',
    description: 'Open dialogue and regular updates keep you informed and confident throughout the journey.',
  },
  {
    icon: Users,
    title: 'Trusted Partnerships',
    description: 'Our network of premium vendors ensures only the finest quality for your special day.',
  },
];

const About = () => {
  const storyReveal = useScrollReveal();
  const philosophyReveal = useScrollReveal();
  const quoteReveal = useScrollReveal();

  return (
    <main className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.4em] text-primary uppercase mb-6 animate-fade-in">
            About Us
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
            The Heart Behind the Harmony
          </h1>
        </div>
      </section>

      {/* Our Story - Split Screen */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div
            ref={storyReveal.ref}
            className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${
              storyReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src={teamImage}
                  alt="The Prema Bandha team"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-primary/30 rounded-2xl -z-10" />
            </div>

            {/* Content */}
            <div className="lg:pl-8">
              <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
                Our Story
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8 leading-tight">
                Born from a Passion for Perfect Moments
              </h2>
              <div className="space-y-6 text-foreground/70">
                <p className="leading-relaxed">
                  Prema Bandha—meaning "Bond of Love" in Sanskrit—was founded on the belief that 
                  every couple deserves a wedding that truly reflects their unique love story. What 
                  began as a dream to create magical moments has blossomed into a full-service wedding 
                  planning experience.
                </p>
                <p className="leading-relaxed">
                  Our team brings together creativity, precision, and an unwavering commitment to 
                  excellence. We understand that your wedding is more than an event—it's the beginning 
                  of your forever. That's why we pour our hearts into every detail, ensuring that your 
                  celebration is nothing short of extraordinary.
                </p>
                <p className="leading-relaxed">
                  From intimate garden ceremonies to grand ballroom affairs, we've had the privilege 
                  of crafting hundreds of unforgettable celebrations across the globe.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="elegant" size="lg" asChild>
                  <Link to="/contact">
                    Let's Connect
                    <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 md:py-24 bg-card">
        <div
          ref={quoteReveal.ref}
          className={`container mx-auto px-6 transition-all duration-1000 ${
            quoteReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <blockquote className="max-w-3xl mx-auto text-center">
            <div className="w-12 h-px bg-primary mx-auto mb-8" />
            <p className="font-serif text-2xl md:text-3xl text-foreground/90 leading-relaxed italic">
              "The best love is the kind that awakens the soul; that makes us reach for more, 
              that plants the fire in our hearts and brings peace to our minds."
            </p>
            <footer className="mt-8">
              <cite className="text-xs tracking-[0.3em] text-muted-foreground uppercase not-italic">
                — Nicholas Sparks
              </cite>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Philosophy - Horizontal Scroll Cards */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div
            ref={philosophyReveal.ref}
            className={`mb-16 text-center transition-all duration-1000 ${
              philosophyReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              What Guides Us
            </h2>
          </div>

          {/* Horizontal scrolling on mobile, grid on desktop */}
          <div className="flex overflow-x-auto pb-6 gap-6 scrollbar-hide md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible">
            {values.map((value, index) => (
              <div
                key={value.title}
                className={`flex-shrink-0 w-72 md:w-auto p-6 rounded-2xl glass-card hover-lift transition-all duration-500 ${
                  philosophyReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150 + 300}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                  <value.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
            Ready to Begin?
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-8 max-w-2xl mx-auto leading-tight">
            Let's Create Something Beautiful Together
          </h2>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">
              Start Planning
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default About;
