import { Link } from "react-router";
import { UtensilsCrossed, MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0d0500] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#c8922a] flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-white" />
              </div>
              <div>
                <span
                  className="block text-xl text-white"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                >
                  Ubuntu Fusion
                </span>
                <span className="block text-xs text-[#c8922a] tracking-widest uppercase">
                  Restaurant
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Un voyage culinaire à travers trois continents — Afrique, Europe et Amérique — dans un cadre chaleureux et élégant.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c8922a] transition-colors flex items-center justify-center">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c8922a] transition-colors flex items-center justify-center">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#c8922a] transition-colors flex items-center justify-center">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-[#c8922a] uppercase tracking-widest text-xs mb-6"
              style={{ fontWeight: 600 }}
            >
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { to: "/", label: "Accueil" },
                { to: "/menu", label: "Notre Menu" },
                { to: "/commander", label: "Commander en ligne" },
                { to: "/reservation", label: "Réserver une table" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-[#c8922a] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horaires */}
          <div>
            <h4
              className="text-[#c8922a] uppercase tracking-widest text-xs mb-6"
              style={{ fontWeight: 600 }}
            >
              Horaires
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <Clock className="w-4 h-4 mt-0.5 text-[#c8922a] flex-shrink-0" />
                <div>
                  <div>Lun – Ven</div>
                  <div className="text-white">12h00 – 02h00</div>
                  
                </div>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <Clock className="w-4 h-4 mt-0.5 text-[#c8922a] flex-shrink-0" />
                <div>
                  <div>Sam – Dim</div>
                  <div className="text-white">12h00 – 22h00</div>
                  
                </div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-[#c8922a] uppercase tracking-widest text-xs mb-6"
              style={{ fontWeight: 600 }}
            >
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-[#c8922a] flex-shrink-0" />
                <span>12 Rue de la Marina, 75001 Cotonou, Bénin</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
                <a href="tel:+2290164456789" className="hover:text-[#c8922a] transition-colors">+229 01 64 45 67 89</a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
                <a href="mailto:contact@ubuntufusion.fr" className="hover:text-[#c8922a] transition-colors">contact@ubuntufusion.fr</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Ubuntu Fusion Restaurant. Tous droits réservés.
          </p>
          <p className="text-gray-600 text-xs">
            Fait avec ❤️ pour la diversité culinaire
          </p>
        </div>
      </div>
    </footer>
  );
}
