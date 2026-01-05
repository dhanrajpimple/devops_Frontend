import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Send, Check, MapPin, Phone, Mail } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';
import { toast } from 'sonner';

const eventTypes = ['Wedding', 'Engagement', 'Anniversary', 'Other'];

const testimonials = [
  {
    quote: "Prema Bandha made our dream wedding a reality. Every detail was perfect, and we couldn't have asked for a more magical day.",
    author: "Priya & Arjun",
    event: "Wedding, Mumbai 2024"
  },
  {
    quote: "The team's creativity and professionalism exceeded all our expectations. They truly understood our vision.",
    author: "Sarah & Michael",
    event: "Destination Wedding, Goa 2023"
  },
  {
    quote: "From planning to execution, Prema Bandha was with us every step of the way. Stress-free and absolutely beautiful!",
    author: "Ananya & Rahul",
    event: "Wedding, Delhi 2024"
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    guestCount: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const formReveal = useScrollReveal();
  const infoReveal = useScrollReveal();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast.success('Thank you! We\'ll be in touch soon.');
    
    // Reset form after delay
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        guestCount: '',
        message: ''
      });
    }, 3000);
  };

  // Auto-rotate testimonials
  useState(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  });

  return (
    <main className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.4em] text-primary uppercase mb-6 animate-fade-in">
            Contact Us
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Your Dream Wedding Awaits
          </h1>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
            {/* Form */}
            <div
              ref={formReveal.ref}
              className={`transition-all duration-1000 ${
                formReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="glass-card rounded-2xl p-8 md:p-10">
                <h2 className="font-serif text-2xl text-foreground mb-2">
                  Let's Begin Your Journey
                </h2>
                <p className="text-muted-foreground text-sm mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-rose"
                      placeholder="John & Jane"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-rose"
                        placeholder="hello@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-rose"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Event Type & Date */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventType" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Event Type
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        required
                        className="input-rose appearance-none"
                      >
                        <option value="">Select Event</option>
                        {eventTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eventDate" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Tentative Date
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="input-rose"
                      />
                    </div>
                  </div>

                  {/* Guest Count */}
                  <div>
                    <label htmlFor="guestCount" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                      Estimated Guest Count
                    </label>
                    <input
                      type="text"
                      id="guestCount"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      className="input-rose"
                      placeholder="e.g., 100-150"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider text-muted-foreground mb-2">
                      Tell Us About Your Vision
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="input-rose resize-none"
                      placeholder="Share your dream wedding ideas with us..."
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting || isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        <Check size={18} />
                        Message Sent!
                      </>
                    ) : isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Inquiry
                        <Send size={16} className="ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>

            {/* Contact Info & Testimonials */}
            <div
              ref={infoReveal.ref}
              className={`flex flex-col gap-8 transition-all duration-1000 delay-200 ${
                infoReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <p className="text-xs tracking-[0.3em] text-primary uppercase mb-4">
                    Get in Touch
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium">Location</p>
                        <p className="text-muted-foreground text-sm">Serving India & Worldwide</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium">Email</p>
                        <a href="mailto:hello@premabandha.com" className="text-muted-foreground text-sm hover:text-primary transition-colors hoverable">
                          hello@premabandha.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-foreground font-medium">Phone</p>
                        <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-primary transition-colors hoverable">
                          +91 98765 43210
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonials */}
              <div className="flex-1">
                <p className="text-xs tracking-[0.3em] text-primary uppercase mb-6">
                  What Couples Say
                </p>
                <div className="glass-card rounded-2xl p-8 min-h-[200px] flex flex-col justify-between">
                  <div className="relative overflow-hidden">
                    {testimonials.map((testimonial, index) => (
                      <div
                        key={index}
                        className={`transition-all duration-700 ${
                          index === currentTestimonial
                            ? 'opacity-100 translate-x-0'
                            : 'opacity-0 absolute top-0 left-0 translate-x-8'
                        }`}
                      >
                        <blockquote className="font-serif text-lg text-foreground/90 italic leading-relaxed mb-4">
                          "{testimonial.quote}"
                        </blockquote>
                        <footer>
                          <p className="text-foreground font-medium">{testimonial.author}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.event}</p>
                        </footer>
                      </div>
                    ))}
                  </div>
                  {/* Dots */}
                  <div className="flex justify-center gap-2 mt-6">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 hoverable ${
                          index === currentTestimonial ? 'bg-primary w-6' : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
