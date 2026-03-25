import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import SectionReveal from "@/components/SectionReveal";
import heroHome from "@/assets/hero-home.jpg";
import heroHeritage from "@/assets/hero-heritage.jpg";
import heroMenu from "@/assets/hero-menu.jpg";
import heroExperience from "@/assets/hero-experience.jpg";

const teasers = [
  {
    title: "Our Story",
    desc: "From Singkawang's storied streets to a new era of Peranakan luxury — discover the legacy.",
    image: heroHeritage,
    link: "/heritage",
  },
  {
    title: "Signature Dishes",
    desc: "Exquisite Hakka and Peranakan creations, plated with precision and served with soul.",
    image: heroMenu,
    link: "/menu",
  },
  {
    title: "The Experience",
    desc: "Private pavilions, candlelit ambiance, and moments crafted to become memories.",
    image: heroExperience,
    link: "/experience",
  },
];

const HomePage = () => {
  return (
    <div>
      {/* Hero */}
      <HeroSection
        image={heroHome}
        title="Pondok Connective"
        subtitle="Connecting Heritage, Timeless Flavors, Singkawang Legends"
        overlay="darker"
      >
        <Link
          to="/reserve"
          className="inline-block font-body text-xs tracking-[0.25em] uppercase px-10 py-4 border border-gold/50 text-gold hover:bg-gold hover:text-accent-foreground transition-all duration-500"
        >
          Reserve Your Table
        </Link>
      </HeroSection>

      {/* Marquee */}
      <Marquee />

      {/* Three Column Teaser */}
      <section className="py-24 px-6">
        <div className="container mx-auto">
          <SectionReveal>
            <div className="text-center mb-16">
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">
                Discover
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-light text-cream">
                A World of Flavor
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teasers.map((t, i) => (
              <SectionReveal key={t.title}>
                <Link to={t.link}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                    className="relative group overflow-hidden aspect-[3/4] cursor-pointer"
                  >
                    <img
                      src={t.image}
                      alt={t.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <h3 className="font-display text-2xl text-cream mb-2">{t.title}</h3>
                      <p className="font-body text-sm text-cream-dark leading-relaxed">{t.desc}</p>
                      <span className="inline-block mt-4 font-body text-xs tracking-[0.2em] uppercase text-gold">
                        Explore →
                      </span>
                    </div>
                  </motion.div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured In */}
      <section className="py-16 border-y border-gold/10">
        <div className="container mx-auto px-6 text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-8">
            Featured In
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 text-cream-dark/40">
            {["VOGUE Dining", "Tatler Asia", "Michelin Guide", "CNN Travel", "Condé Nast"].map((pub) => (
              <span key={pub} className="font-display text-xl md:text-2xl italic">{pub}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Placeholder */}
      <section className="py-24 px-6">
        <div className="container mx-auto text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3">
              @pondokconnective
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-12">
              Follow Our Journey
            </h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[heroHome, heroHeritage, heroMenu, heroExperience].map((img, i) => (
              <motion.a
                key={i}
                href="https://instagram.com/restoranpondokaliong"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                className="aspect-square overflow-hidden"
              >
                <img
                  src={img}
                  alt={`Instagram ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 animate-shimmer" />
        <div className="relative container mx-auto text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">
              The Legacy Awaits
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-light text-cream mb-8">
              Join the Legacy
            </h2>
            <p className="font-body text-sm text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Experience the finest Hakka and Peranakan cuisine, where every dish tells a story 
              of generations, and every evening becomes an unforgettable memory.
            </p>
            <Link
              to="/reserve"
              className="inline-block font-body text-xs tracking-[0.25em] uppercase px-10 py-4 bg-burgundy text-cream hover:bg-burgundy-light transition-all duration-500"
            >
              Reserve Your Experience
            </Link>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
