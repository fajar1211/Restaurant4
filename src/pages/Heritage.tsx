import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import heroHeritage from "@/assets/hero-heritage.jpg";

const timeline = [
  { year: "1965", title: "The Beginning", desc: "Pondok Aliong opens its doors in Singkawang, serving authentic Hakka cuisine to the local community." },
  { year: "1985", title: "A Growing Legend", desc: "Word spreads across West Kalimantan. The restaurant becomes a pilgrimage destination for food lovers." },
  { year: "2005", title: "Second Generation", desc: "The next generation takes the helm, preserving recipes while elevating the dining experience." },
  { year: "2020", title: "The Transformation", desc: "A vision to reimagine Peranakan heritage for the modern era takes shape." },
  { year: "2026", title: "Pondok Connective", desc: "A new chapter begins — connecting heritage with contemporary luxury, honoring the past while embracing the future." },
];

const HeritagePage = () => {
  return (
    <div>
      <HeroSection image={heroHeritage} title="Our Heritage" subtitle="A Legacy Written in Flavor" />

      {/* Story */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-6">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-8">
              From Singkawang's Heart to Your Table
            </h2>
            <div className="space-y-6 font-body text-sm text-muted-foreground leading-[1.8]">
              <p>
                Nestled in the vibrant streets of Singkawang — the City of a Thousand Temples — 
                Pondok Aliong began as a humble gathering place where Hakka families shared meals, 
                stories, and the warmth of community. For over half a century, our kitchen has been 
                a sanctuary of authentic flavors, where time-honored recipes are prepared with reverence 
                and served with love.
              </p>
              <p>
                Pondok Connective represents the evolution of this legacy. We are not merely a restaurant; 
                we are a bridge between generations, a celebration of the Peranakan spirit that blends 
                Chinese traditions with the rich tapestry of Indonesian culture. Every dish we create 
                honors the hands that came before us — the grandmothers who ground spices at dawn, 
                the fishermen who delivered their catch with pride, and the families who gathered around 
                our tables to create memories.
              </p>
              <p>
                Today, we invite you to become part of this living heritage. To taste not just a meal, 
                but a history. To experience not just dining, but connection.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-charcoal">
        <div className="container mx-auto max-w-3xl">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-6 text-center">
              Our Journey
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-cream mb-16 text-center">
              Milestones of a Legacy
            </h2>
          </SectionReveal>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/20" />
            {timeline.map((item, i) => (
              <SectionReveal key={item.year}>
                <div className={`relative flex items-start mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-gold rounded-full -translate-x-1/2 mt-1.5" />
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <span className="font-display text-3xl text-gold">{item.year}</span>
                    <h3 className="font-display text-xl text-cream mt-2 mb-2">{item.title}</h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-2xl text-center">
          <SectionReveal>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-6">Founder's Note</p>
            <blockquote className="font-display text-2xl md:text-3xl font-light text-cream italic leading-relaxed mb-8">
              "Every meal is a conversation between the past and the present. 
              At Pondok Connective, we don't just serve food — we serve memories, 
              heritage, and the promise of something beautiful shared together."
            </blockquote>
            <div className="w-16 h-px bg-gold mx-auto mb-4" />
            <p className="font-body text-sm text-gold">The Aliong Family</p>
            <p className="font-body text-xs text-muted-foreground">Three Generations of Culinary Excellence</p>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default HeritagePage;
