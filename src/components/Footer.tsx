import { Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl tracking-[0.15em] text-foreground mb-2">
              PREMA BANDHA
            </h3>
            <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase">
              Crafting Unforgettable Beginnings
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/premabandha?igsh=MWc4ZHZnY2s3d2x5YQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border/50 hover:border-primary hover:text-primary transition-all duration-300 hoverable group"
              aria-label="Instagram"
            >
              <Instagram size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:hello@premabandha.com"
              className="p-3 rounded-full border border-border/50 hover:border-primary hover:text-primary transition-all duration-300 hoverable group"
              aria-label="Email"
            >
              <Mail size={18} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors duration-300 uppercase hoverable group"
          >
            Back to Top
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border/20 text-center">
          <p className="text-xs text-muted-foreground/60 tracking-wider">
            © {new Date().getFullYear()} Prema Bandha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
