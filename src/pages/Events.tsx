import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import heroEvents from "@/assets/hero-events.jpg";

const packages = [
  {
    title: "Intimate Celebrations",
    subtitle: "Birthdays & Anniversaries",
    guests: "10 – 30 guests",
    features: ["Dedicated private room", "Custom menu curation", "Floral arrangements", "Personalized service team"],
    price: "From IDR 5,000,000",
  },
  {
    title: "Grand Weddings",
    subtitle: "Chinese & Peranakan Traditions",
    guests: "50 – 200 guests",
    features: ["Full venue decoration", "Traditional tea ceremony setup", "8-course banquet menu", "Lion dance coordination", "Live music arrangement"],
    price: "From IDR 35,000,000",
  },
  {
    title: "Corporate Events",
    subtitle: "Business Dinners & Galas",
    guests: "20 – 100 guests",
    features: ["AV equipment", "Customized branding", "Premium buffet or set menu", "Dedicated event coordinator"],
    price: "From IDR 15,000,000",
  },
  {
    title: "Imlek & Cap Go Meh",
    subtitle: "Seasonal Celebrations",
    guests: "Varies",
    features: ["Traditional decorations", "Prosperity menus", "Lion & dragon dance", "Lantern displays", "Fireworks coordination"],
    price: "Custom pricing",
  },
];

const testimonials = [
  {
    quote: "Our wedding at Pondok Connective was beyond magical. The attention to detail, the food, the ambiance — everything was perfect.",
    name: "Linda & James Chen",
    event: "Wedding Reception, 2025",
  },
  {
    quote: "The best Chinese dining experience in all of Kalimantan. A true five-star experience that honors its heritage.",
    name: "Dr. Robert Tan",
    event: "Corporate Dinner, 2025",
  },
  {
    quote: "Every Cap Go Meh celebration here feels like coming home. The flavors transport me back to my grandmother's kitchen.",
    name: "Mama Siu Ling",
    event: "Loyal Guest Since 1990",
  },
];

const EventsPage = () => (
  <div>
    <HeroSection image={heroEvents} title="Events & Celebrations" subtitle="Create Moments That Last Forever" />

    {/* Packages */}
    <section className="py-24 px-6">
      <div className="container mx-auto">
        <SectionReveal>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3 text-center">Our Packages</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-16 text-center">
            Tailored to Perfection
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {packages.map((pkg) => (
            <SectionReveal key={pkg.title}>
              <div className="border border-gold/15 p-8 hover:border-gold/30 transition-colors duration-500 h-full flex flex-col">
                <h3 className="font-display text-2xl text-cream mb-1">{pkg.title}</h3>
                <p className="font-body text-xs tracking-[0.15em] uppercase text-gold mb-1">{pkg.subtitle}</p>
                <p className="font-body text-xs text-muted-foreground mb-4">{pkg.guests}</p>
                <ul className="flex-1 space-y-2 mb-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="font-body text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-gold mt-1">◆</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-gold/10 pt-4">
                  <span className="font-display text-xl text-gold">{pkg.price}</span>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 px-6 bg-charcoal">
      <div className="container mx-auto max-w-4xl">
        <SectionReveal>
          <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-3 text-center">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-16 text-center">
            Words from Our Guests
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <SectionReveal key={t.name}>
              <div className="text-center">
                <p className="font-display text-lg text-cream italic leading-relaxed mb-6">"{t.quote}"</p>
                <div className="w-8 h-px bg-gold mx-auto mb-4" />
                <p className="font-body text-sm text-gold">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.event}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 px-6 text-center">
      <SectionReveal>
        <h2 className="font-display text-3xl md:text-4xl font-light text-cream mb-6">
          Plan Your Celebration
        </h2>
        <Link
          to="/reserve"
          className="inline-block font-body text-xs tracking-[0.25em] uppercase px-10 py-4 border border-gold/50 text-gold hover:bg-gold hover:text-accent-foreground transition-all duration-500"
        >
          Get in Touch
        </Link>
      </SectionReveal>
    </section>
  </div>
);

export default EventsPage;
