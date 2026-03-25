import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import heroMenu from "@/assets/hero-menu.jpg";
import dishBabi from "@/assets/dish-babi-panggang.jpg";
import dishIga from "@/assets/dish-iga-asam-manis.jpg";
import dishKwetiau from "@/assets/dish-kwetiau.jpg";
import dishLobster from "@/assets/dish-lobster.jpg";
import dishFuyung from "@/assets/dish-fuyunghai.jpg";
import dishBakso from "@/assets/dish-bakso.jpg";

type Category = "seafood" | "hakka" | "peranakan" | "vegetarian" | "desserts";

const categories: { key: Category; label: string }[] = [
  { key: "seafood", label: "Seafood Treasures" },
  { key: "hakka", label: "Hakka Classics" },
  { key: "peranakan", label: "Peranakan Specialties" },
  { key: "vegetarian", label: "Vegetarian Elegance" },
  { key: "desserts", label: "Desserts & Tea" },
];

const menuItems: Record<Category, { name: string; desc: string; price: string; image: string }[]> = {
  seafood: [
    { name: "Lobster Asap", desc: "Smoked lobster with heritage spice butter, charred scallion oil", price: "IDR 450,000", image: dishLobster },
    { name: "Steamed Garoupa", desc: "Whole steamed garoupa with ginger, scallion, and premium soy", price: "IDR 380,000", image: heroMenu },
    { name: "Udang Bakar Tamarind", desc: "Grilled tiger prawns in tamarind glaze with sambal matah", price: "IDR 285,000", image: dishLobster },
  ],
  hakka: [
    { name: "Babi Panggang", desc: "Signature roasted pork belly with sweet soy glaze, caramelized edges", price: "IDR 165,000", image: dishBabi },
    { name: "Kwetiau Goreng Singkawang", desc: "Wok-fired flat noodles with prawns, pork, and bean sprouts", price: "IDR 95,000", image: dishKwetiau },
    { name: "Bakso Premium", desc: "Handmade beef meatball soup with bone broth and fried shallots", price: "IDR 85,000", image: dishBakso },
  ],
  peranakan: [
    { name: "Iga Asam Manis", desc: "Sweet and sour braised short ribs, slow-cooked for 8 hours", price: "IDR 195,000", image: dishIga },
    { name: "Fu Yung Hai", desc: "Classic egg foo young with crab meat and sweet tomato sauce", price: "IDR 120,000", image: dishFuyung },
    { name: "Ayam Buah Keluak", desc: "Heritage chicken braised with black nut, tamarind, and galangal", price: "IDR 175,000", image: dishBabi },
  ],
  vegetarian: [
    { name: "Tahu Telur Surabaya", desc: "Crispy tofu omelette with peanut sauce and pickled vegetables", price: "IDR 75,000", image: dishFuyung },
    { name: "Sayur Lodeh", desc: "Coconut vegetable stew with tempeh, chayote, and long beans", price: "IDR 65,000", image: dishBakso },
  ],
  desserts: [
    { name: "Kue Lapis Legit", desc: "Traditional thousand-layer cake, served with vanilla crème anglaise", price: "IDR 85,000", image: dishFuyung },
    { name: "Chinese Tea Ceremony", desc: "Premium aged Pu-erh, Tieguanyin, or Jasmine Dragon Phoenix Pearl", price: "IDR 120,000", image: dishBakso },
  ],
};

const MenuPage = () => {
  const [active, setActive] = useState<Category>("seafood");

  return (
    <div>
      <HeroSection image={heroMenu} title="Signature Menu" subtitle="Crafted with Heritage, Served with Soul" />

      <section className="py-24 px-6">
        <div className="container mx-auto">
          {/* Category Tabs */}
          <SectionReveal>
            <div className="flex flex-wrap justify-center gap-3 mb-16">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActive(cat.key)}
                  className={`font-body text-xs tracking-[0.15em] uppercase px-5 py-2.5 border transition-all duration-300 ${
                    active === cat.key
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-gold/20 text-muted-foreground hover:text-gold hover:border-gold/40"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Menu Items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {menuItems[active].map((item) => (
                <motion.div
                  key={item.name}
                  whileHover={{ y: -4 }}
                  className="group bg-card border border-gold/10 overflow-hidden hover:border-gold/30 transition-colors duration-500"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-display text-xl text-cream">{item.name}</h3>
                      <span className="font-body text-xs text-gold tracking-wide whitespace-nowrap ml-4">{item.price}</span>
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Chef's Tasting Menu */}
      <section className="py-24 px-6 bg-charcoal">
        <div className="container mx-auto max-w-2xl text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Exclusive Offering</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-6">
              Chef's Tasting Menu
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
              A curated seven-course journey through the finest Hakka and Peranakan flavors, 
              paired with premium Chinese teas and wines selected by our sommelier. 
              Available by reservation only.
            </p>
            <div className="border border-gold/20 inline-block px-8 py-4">
              <span className="font-display text-3xl text-gold">IDR 1,500,000</span>
              <p className="font-body text-xs text-muted-foreground mt-1">per person · minimum 2 guests</p>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
