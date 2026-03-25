import { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SectionReveal from "@/components/SectionReveal";
import heroReserve from "@/assets/hero-reserve.jpg";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

const ReservePage = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", date: "", time: "", guests: "2", occasion: "", requests: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hello, I'd like to reserve a table.\nName: ${form.name}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}\nOccasion: ${form.occasion}\nRequests: ${form.requests}`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const inputClass = "w-full bg-charcoal border border-gold/20 px-4 py-3 font-body text-sm text-cream placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors";

  return (
    <div>
      <HeroSection image={heroReserve} title="Reserve Your Table" subtitle="Become Part of the Legacy" />

      <section className="py-24 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <SectionReveal>
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Reservation</p>
              <h2 className="font-display text-3xl md:text-4xl font-light text-cream mb-8">
                Your Evening Awaits
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className={inputClass} required />
                  <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className={inputClass} />
                  <input name="phone" placeholder="Phone / WhatsApp" value={form.phone} onChange={handleChange} className={inputClass} required />
                  <select name="guests" value={form.guests} onChange={handleChange} className={inputClass}>
                    {[1,2,3,4,5,6,7,8,10,12,15,20].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                    <option value="20+">20+ Guests</option>
                  </select>
                  <input name="date" type="date" value={form.date} onChange={handleChange} className={inputClass} required />
                  <select name="time" value={form.time} onChange={handleChange} className={inputClass} required>
                    <option value="">Select Time</option>
                    {["10:00","11:00","12:00","13:00","14:00","17:00","18:00","19:00","20:00","21:00"].map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <input name="occasion" placeholder="Occasion (Birthday, Anniversary, Business...)" value={form.occasion} onChange={handleChange} className={inputClass} />
                <textarea name="requests" placeholder="Special Requests" value={form.requests} onChange={handleChange} rows={3} className={inputClass} />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full font-body text-xs tracking-[0.25em] uppercase px-8 py-4 bg-burgundy text-cream hover:bg-burgundy-light transition-colors duration-500"
                >
                  Confirm Reservation via WhatsApp
                </motion.button>
              </form>
            </SectionReveal>

            {/* Contact Info */}
            <SectionReveal>
              <p className="font-body text-xs tracking-[0.3em] uppercase text-gold mb-4">Contact</p>
              <h2 className="font-display text-3xl md:text-4xl font-light text-cream mb-8">
                Find Us
              </h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gold shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="font-body text-sm text-cream">Jl. Tani, Depan PMG</p>
                    <p className="font-body text-sm text-muted-foreground">Singkawang, West Kalimantan, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-gold shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="font-body text-sm text-cream">+62 812 3456 7890</p>
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-body text-sm text-gold hover:text-gold-light transition-colors mt-1"
                    >
                      <MessageCircle size={14} /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-gold shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="font-body text-sm text-cream">Open Daily</p>
                    <p className="font-body text-sm text-muted-foreground">Lunch: 10:00 AM – 3:00 PM</p>
                    <p className="font-body text-sm text-muted-foreground">Dinner: 5:00 PM – 10:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="border border-gold/10 overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5!2d108.98!3d0.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwNTQnMzYuMCJOIDEwOMKwNTgnNDguMCJF!5e0!3m2!1sen!2sid!4v1700000000000"
                  width="100%"
                  height="300"
                  style={{ border: 0, filter: "grayscale(80%) invert(92%) contrast(83%)" }}
                  allowFullScreen
                  loading="lazy"
                  title="Location"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-charcoal text-center">
        <SectionReveal>
          <p className="font-display text-3xl md:text-5xl font-light text-cream italic">
            "Become Part of the Legacy"
          </p>
          <div className="w-16 h-px bg-gold mx-auto mt-8" />
        </SectionReveal>
      </section>
    </div>
  );
};

export default ReservePage;
