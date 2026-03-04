import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Phone, Truck, Shield, Star } from "lucide-react";
import { products } from "@/components/ShopSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const product = products.find((p) => p.id === id);

  const [form, setForm] = useState({ name: "", phone: "", address: "", notes: "" });

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-foreground mb-4">Product not found</h2>
          <Link to="/" className="text-primary hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    const message = `🛒 New Order - P. Balaji Silks\n\n📦 Product: ${product.name}\n💰 Price: ₹${product.price.toLocaleString("en-IN")}\n\n👤 Name: ${form.name}\n📞 Phone: ${form.phone}\n📍 Address: ${form.address}\n📝 Notes: ${form.notes || "N/A"}`;
    const waUrl = `https://wa.me/919442808083?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    toast({ title: "Order sent via WhatsApp!", description: "We will contact you shortly to confirm." });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card/95 backdrop-blur-md shadow-sm gold-border border-t-0 border-x-0 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-foreground hover:text-primary transition-colors">
            <ArrowLeft size={24} />
          </button>
          <span className="font-display text-xl font-bold text-primary">
            P. Balaji <span className="text-gold">Silks</span>
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Product Image */}
          <div className="rounded-xl overflow-hidden gold-border">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[400px] md:h-[550px] object-cover"
            />
          </div>

          {/* Product Info & Order Form */}
          <div>
            <p className="text-gold font-body text-sm tracking-[0.2em] uppercase mb-2">P. Balaji Silks Collection</p>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">{product.name}</h1>
            <p className="text-gold font-display text-3xl md:text-4xl font-bold mb-4">₹{product.price.toLocaleString("en-IN")}</p>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { icon: Truck, label: "Free Delivery" },
                { icon: Shield, label: "Genuine Silk" },
                { icon: Star, label: "Premium Quality" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-lg bg-card gold-border text-center">
                  <Icon className="w-5 h-5 text-gold" />
                  <span className="text-xs font-medium text-foreground">{label}</span>
                </div>
              ))}
            </div>

            {/* Order Form */}
            <div className="bg-card rounded-xl p-6 gold-border">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Place Your Order</h3>
              <form onSubmit={handleOrder} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Full Name *</label>
                  <Input
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Phone Number *</label>
                  <Input
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Delivery Address *</label>
                  <Textarea
                    placeholder="Enter your full address"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="bg-background"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Notes (optional)</label>
                  <Input
                    placeholder="Any special instructions"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="bg-background"
                  />
                </div>
                <Button type="submit" className="w-full maroon-gradient text-primary-foreground font-semibold py-6 text-lg border-0 hover:opacity-90">
                  Order via WhatsApp
                </Button>
                <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                  <Phone className="w-3 h-3" /> Your order will be sent via WhatsApp for confirmation
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
