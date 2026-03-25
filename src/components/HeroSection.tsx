import { motion } from "framer-motion";

interface HeroSectionProps {
  image: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  overlay?: "dark" | "darker";
}

const HeroSection = ({ image, title, subtitle, children, overlay = "dark" }: HeroSectionProps) => (
  <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover"
      width={1920}
      height={1080}
    />
    <div
      className={`absolute inset-0 ${
        overlay === "darker"
          ? "bg-gradient-to-b from-background/80 via-background/60 to-background"
          : "bg-gradient-to-b from-background/70 via-background/40 to-background/90"
      }`}
    />
    <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-cream mb-4"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-body text-sm md:text-base tracking-[0.2em] uppercase text-gold-light mb-8"
        >
          {subtitle}
        </motion.p>
      )}
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

export default HeroSection;
