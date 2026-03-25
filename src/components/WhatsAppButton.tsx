import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/6281234567890?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Pondok%20Connective"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={26} className="text-foreground" style={{ color: "white" }} />
  </a>
);

export default WhatsAppButton;
