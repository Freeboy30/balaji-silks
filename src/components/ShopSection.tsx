import { Link } from "react-router-dom";
import sareeTraditionalPallu from "@/assets/saree-traditional-pallu.jpg";
import sareeOdisaPalli from "@/assets/saree-odisa-palli.jpg";
import sareeThoppaki from "@/assets/saree-thoppaki.jpg";
import sareeAirIndia from "@/assets/saree-air-india.jpg";
import sareeVesti from "@/assets/saree-vesti.jpg";
import sareeSilk from "@/assets/saree-silk.jpg";

export const products = [
  { id: "traditional-pallu", name: "Traditional Pallu", price: 24000, image: sareeTraditionalPallu, description: "A classic traditional pallu silk saree with intricate zari work, perfect for weddings and festive occasions." },
  { id: "odisa-palli", name: "Odisa Palli", price: 31500, image: sareeOdisaPalli, description: "Beautiful Odisa Palli design saree featuring rich silk weaving with traditional motifs and vibrant colors." },
  { id: "thoppaki-rek", name: "Thoppaki Rek", price: 14900, image: sareeThoppaki, description: "Elegant Thoppaki Rek saree with lightweight texture and stunning zari borders for everyday grace." },
  { id: "air-india-saree", name: "Air India Saree", price: 14000, image: sareeAirIndia, description: "Iconic Air India inspired silk saree with signature patterns and premium silk fabric." },
  { id: "vesti", name: "Vesti", price: 10800, image: sareeVesti, description: "Traditional vesti crafted with pure silk and gold zari, ideal for ceremonies and cultural events." },
  { id: "silk-saree", name: "Silk Saree", price: 12400, image: sareeSilk, description: "Pure silk saree with elegant design, soft drape, and beautiful color combinations." },
];

const ShopSection = () => {
  return (
    <section id="shop" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">Our Collection</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Shop <span className="text-primary">Silk Sarees</span>
          </h2>
          <div className="w-20 h-0.5 bg-gold mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className="bg-background rounded-xl overflow-hidden card-hover gold-border group"
            >
              <div className="relative overflow-hidden h-72">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-gold font-display text-2xl font-bold mb-4">₹{product.price.toLocaleString("en-IN")}</p>
                <Link to={`/product/${product.id}`}>
                  <button className="w-full maroon-gradient text-primary-foreground font-semibold py-3 rounded-md hover:opacity-90 transition-opacity duration-200">
                    Buy Now
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
