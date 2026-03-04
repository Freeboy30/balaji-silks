import aboutWeaving from "@/assets/about-weaving.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">Our Heritage</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            About <span className="text-primary">P. Balaji Silks</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="gold-border-strong rounded-lg overflow-hidden shadow-2xl">
              <img
                src={aboutWeaving}
                alt="Traditional silk weaving on handloom"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 gold-gradient rounded-lg flex items-center justify-center shadow-lg">
              <div className="text-center text-accent-foreground">
                <p className="font-display text-2xl font-bold">10+</p>
                <p className="text-xs font-body">Years</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-lg">
              Arni, a small town in Tamil Nadu, has been the heartbeat of silk saree weaving for centuries. At <strong className="text-foreground">P. Balaji Silks</strong>, we carry forward this legacy with pride and passion.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our sarees are known for their <span className="text-primary font-semibold">lightweight texture</span>, intricate <span className="text-gold font-semibold">zari work</span>, and vibrant colors that reflect the rich cultural heritage of South India.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Since <strong className="text-foreground">2013</strong>, we have been committed to creating timeless traditional silk products — from classic Kanchipuram-style sarees to elegant vestis — each piece handcrafted with meticulous attention to detail.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Handwoven", value: "100%" },
                { label: "Pure Silk", value: "Premium" },
                { label: "Zari Work", value: "Gold" },
                { label: "Delivery", value: "All India" },
              ].map((item) => (
                <div key={item.label} className="bg-secondary/50 rounded-lg p-4 text-center gold-border">
                  <p className="font-display text-lg font-bold text-primary">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
