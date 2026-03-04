const Footer = () => {
  return (
    <footer className="maroon-gradient text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-display text-xl font-bold mb-4">
              P. Balaji <span className="text-gold-light">Silks</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Crafting timeless silk sarees from the heart of Arni, Tamil Nadu since 2013.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">About Us</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#about" className="hover:text-gold-light transition-colors">Our Story</a></li>
              <li><a href="#how-it-works" className="hover:text-gold-light transition-colors">How It Works</a></li>
              <li><a href="#shop" className="hover:text-gold-light transition-colors">Collections</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Our Mission</h4>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              To preserve the art of traditional silk weaving while making it accessible to everyone across India.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>86/A Batcha Street, Kosapalayam</li>
              <li>Phone: 9442808083</li>
              <li>vasaand72@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2019 P. Balaji Silks. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
