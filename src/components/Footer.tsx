import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal border-t border-gold/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl font-semibold text-gold mb-2">
              Pondok
            </h3>
            <p className="font-display text-sm tracking-[0.3em] uppercase text-cream-dark mb-4">
              Connective
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed">
              Connecting Heritage, Timeless Flavors, Singkawang Legends
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display text-lg text-cream mb-4">Explore</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Our Heritage", path: "/heritage" },
                { label: "Signature Menu", path: "/menu" },
                { label: "The Experience", path: "/experience" },
                { label: "Events & Celebrations", path: "/events" },
                { label: "Reserve Your Table", path: "/reserve" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="font-body text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-cream mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="tel:+6281234567890" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                <Phone size={14} /> +62 812 3456 7890
              </a>
              <a href="mailto:info@pondokconnective.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors">
                <Mail size={14} /> info@pondokconnective.com
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>Jl. Tani, Depan PMG, Singkawang, West Kalimantan, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display text-lg text-cream mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://instagram.com/restoranpondokaliong"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/60 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/pondokconnective"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/60 transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com/@pondokconnective"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/60 transition-all"
              >
                <Youtube size={18} />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              Open Daily: 10:00 AM – 10:00 PM
            </p>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12 border border-gold/10 overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5!2d108.98!3d0.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTQnMzYuMCJOIDEwOMKwNTgnNDguMCJF!5e0!3m2!1sen!2sid!4v1700000000000"
            width="100%"
            height="250"
            style={{ border: 0, filter: "grayscale(80%) invert(92%) contrast(83%)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Pondok Connective Location"
          />
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 Pondok Connective. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            A Legacy of Flavor, Reimagined.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
