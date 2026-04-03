import { Instagram, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy pt-24 pb-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="text-3xl font-display font-bold tracking-tight mb-4 block">
              <span className="text-gold">Wise Guys</span> Tutoring
            </a>
            <p className="text-white/60 max-w-sm mb-8">
              Specializing in Math & Science tutoring in Abu Dhabi. 
              We build confidence, mindset, and motivation for academic success.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/wiseguysuae"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://wa.me/971563995416"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-navy transition-all"
              >
                <MessageCircle size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#about" className="text-white/60 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="text-white/60 hover:text-gold transition-colors">Services</a></li>
              <li><a href="#faq" className="text-white/60 hover:text-gold transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-gold transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Location</h4>
            <p className="text-white/60 mb-4">
              Abu Dhabi, United Arab Emirates
            </p>
            <p className="text-white/60">
              info@wiseguysuae.com
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-white/40 text-center md:text-left">
            Copyrights 2026 | Wise Guys Tutoring Limited | Abu Dhabi, UAE
          </p>
          <div className="h-1 w-24 bg-gold rounded-full" />
        </div>
      </div>
    </footer>
  );
}
