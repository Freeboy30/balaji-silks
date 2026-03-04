import { ShoppingBag, CreditCard, Truck } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Purchase",
    description: "Choose your favorite saree from our curated collection of premium silk products.",
    step: "01",
  },
  {
    icon: CreditCard,
    title: "Online Pay",
    description: "Simple and secure online payment process for a hassle-free shopping experience.",
    step: "02",
  },
  {
    icon: Truck,
    title: "Deliver",
    description: "Fast delivery within 3 days after order confirmation, right to your doorstep.",
    step: "03",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">Simple Process</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            How It <span className="text-primary">Works</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative bg-card rounded-xl p-8 text-center card-hover gold-border group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                <span className="text-accent-foreground text-xs font-bold">{step.step}</span>
              </div>
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <step.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
