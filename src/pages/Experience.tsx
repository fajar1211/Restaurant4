import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import heroExperience from "@/assets/hero-experience.jpg";
import heroHome from "@/assets/hero-home.jpg";
import heroHeritage from "@/assets/hero-heritage.jpg";
import heroMenu from "@/assets/hero-menu.jpg";
import heroEvents from "@/assets/hero-events.jpg";
import heroReserve from "@/assets/hero-reserve.jpg";
import dishBabi from "@/assets/dish-babi-panggang.jpg";
import dishLobster from "@/assets/dish-lobster.jpg";
import dishKwetiau from "@/assets/dish-kwetiau.jpg";
import dishIga from "@/assets/dish-iga-asam-manis.jpg";
import dishFuyung from "@/assets/dish-fuyunghai.jpg";
import dishBakso from "@/assets/dish-bakso.jpg";

const galleryImages = [
  heroHome, heroHeritage, heroMenu, heroExperience, heroEvents, heroReserve,
  dishBabi, dishLobster, dishKwetiau, dishIga, dishFuyung, dishBakso,
];

const rooms = [
  { name: "The Jade Pavilion", capacity: "Up to 12 guests", desc: "Intimate private dining with Peranakan murals and crystal chandelier." },
  { name: "The Crimson Room", capacity: "Up to 24 guests", desc: "Perfect for celebrations with banquet seating and dedicated service team." },
  { name: "The Dragon Terrace", capacity: "Up to 60 guests", desc: "Open-air elegance for grand events, wedding receptions, and galas." },
];

const ExperiencePage = () => (
  <div>
    <HeroSection image={heroExperience} title="The Experience" subtitle="Where Every Detail Tells a Story" />

    {/* Gallery */}
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <SectionReveal>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3 text-center">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-16 text-center">
            Moments of Elegance
          </h2>
        </SectionReveal>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {galleryImages.map((img, i) => (
            <SectionReveal key={i}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="overflow-hidden break-inside-avoid"
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  className="w-full object-cover opacity-85 hover:opacity-100 transition-opacity duration-500"
                  style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "1/1" : "4/3" }}
                />
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Private Rooms */}
    <section className="py-24 px-6 bg-charcoal">
      <div className="container mx-auto">
        <SectionReveal>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3 text-center">
            Exclusive Spaces
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-16 text-center">
            Private Pavilions & VIP Rooms
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {rooms.map((room) => (
            <SectionReveal key={room.name}>
              <div className="border border-gold/15 p-8 hover:border-gold/30 transition-colors duration-500 h-full">
                <h3 className="font-display text-2xl text-cream mb-2">{room.name}</h3>
                <p className="font-body text-xs tracking-[0.15em] uppercase text-gold mb-4">{room.capacity}</p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{room.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default ExperiencePage;
