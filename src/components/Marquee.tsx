const text =
  "Legendary Hakka & Peranakan Flavors Since 1965 • Authentic Singkawang Heritage • Exclusive Private Dining • Signature Seafood • Now Serving Timeless Elegance in Pontianak & Beyond • Book Your Experience Today • ";

const Marquee = () => (
  <div className="w-full bg-charcoal border-y border-gold/10 py-3 overflow-hidden">
    <div className="animate-marquee whitespace-nowrap flex">
      <span className="font-body text-xs tracking-[0.3em] uppercase text-gold/70 mx-4">
        {text}{text}
      </span>
    </div>
  </div>
);

export default Marquee;
