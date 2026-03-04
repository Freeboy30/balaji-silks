import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Luxurious South Indian silk saree with gold zari work"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gold-light font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Since 2013 · Arni, Tamil Nadu
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          P. Balaji <span className="text-gold-gradient">Silks</span>
        </h1>
        <p className="font-body text-primary-foreground/80 text-base md:text-xl max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          Explore our collection of beautiful silk sarees from Arni, Tamil Nadu. Handcrafted with love, woven with tradition.
        </p>
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <a href="#shop">
            <button className="gold-gradient text-accent-foreground font-semibold px-10 py-4 rounded-md text-lg hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20">
              Shop Now
            </button>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "1.2s" }}>
        <div className="w-6 h-10 border-2 border-primary-foreground/40 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
