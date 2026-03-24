import { Link } from "react-router";
import { ArrowRight, Star, Users, Award, ChefHat, MapPin, Phone } from "lucide-react";
import { menuItems } from "../data/menuData";
import { MenuCard } from "../components/MenuCard";

const HERO_IMAGE = "https://images.unsplash.com/photo-1771574205963-0c1d84ac7354?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwYW1iaWFuY2V8ZW58MXx8fHwxNzcyNTQwMjY1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const CHEF_IMAGE = "https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwY2hlZiUyMGNvb2tpbmclMjBraXRjaGVufGVufDF8fHx8MTc3MjQ4NzQ4NHww&ixlib=rb-4.1.0&q=80&w=1080";
const TERRACE_IMAGE = "https://images.unsplash.com/photo-1769184617504-be7e08f3a8b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwb3V0ZG9vciUyMHRlcnJhY2UlMjBkaW5pbmd8ZW58MXx8fHwxNzcyNTcxMDI2fDA&ixlib=rb-4.1.0&q=80&w=1080";

const testimonials = [
  {
    id: 1,
    name: "Sophie Martin",
    rating: 5,
    text: "Une expérience culinaire inoubliable ! Le tagine marocain était divin, et l'ambiance du restaurant est magnifique. Je reviendrai assurément.",
    avatar: "SM",
  },
  {
    id: 2,
    name: "Kwame Asante",
    rating: 5,
    text: "Enfin un restaurant qui rend hommage à la cuisine africaine avec autant de soin et d'authenticité. Le Riz Jollof m'a rappelé la cuisine de ma maman.",
    avatar: "KA",
  },
  {
    id: 3,
    name: "James Sullivan",
    rating: 5,
    text: "Les BBQ Ribs sont les meilleures que j'ai mangées en dehors des États-Unis ! Le service est impeccable et chaleureux. Bravo à toute l'équipe.",
    avatar: "JS",
  },
];

const stats = [
  { icon: Users, value: "5 000+", label: "Clients satisfaits" },
  { icon: ChefHat, value: "3", label: "Chefs étoilés" },
  { icon: Award, value: "8", label: "Récompenses" },
  { icon: Star, value: "4.9/5", label: "Note moyenne" },
];

export function HomePage() {
  const featured = menuItems.filter((item) => item.tag).slice(0, 3);

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-2xl">
            <span
              className="inline-block text-[#c8922a] text-sm tracking-[0.3em] uppercase mb-6"
              style={{ fontWeight: 500 }}
            >
              ✦ Cuisine du Monde ✦
            </span>
            <h1
              className="text-white mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                lineHeight: 1.15,
              }}
            >
              Trois Continents,{" "}
              <span className="text-[#c8922a] italic">Un Seul</span>{" "}
              Restaurant
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-lg">
              Découvrez un voyage culinaire unique à travers les saveurs d'Afrique, 
              d'Europe et d'Amérique. Chaque plat est une histoire, chaque repas est 
              une aventure.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-[#c8922a] hover:bg-[#b07d20] text-white px-8 py-4 rounded-full transition-colors duration-200"
                style={{ fontWeight: 600 }}
              >
                Découvrir le Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/reservation"
                className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-[#1a0a00] px-8 py-4 rounded-full transition-colors duration-200"
                style={{ fontWeight: 600 }}
              >
                Réserver une Table
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
          <span className="text-white/40 text-xs tracking-widest uppercase">Défiler</span>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-[#1a0a00] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-7 h-7 text-[#c8922a] mx-auto mb-3" />
                <div
                  className="text-white text-3xl"
                  style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
                >
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden h-[500px]">
                <img
                  src={CHEF_IMAGE}
                  alt="Notre chef cuisinier"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#c8922a] rounded-2xl p-6 shadow-xl max-w-xs hidden sm:block">
                <p
                  className="text-white italic"
                  style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 500 }}
                >
                  "Ubuntu signifie 'Je suis parce que nous sommes' — notre cuisine porte cette philosophie."
                </p>
                <p className="text-white/80 text-sm mt-2" style={{ fontWeight: 500 }}>— Chef Ibrahim Kouassi</p>
              </div>
            </div>

            <div>
              <span
                className="text-[#c8922a] text-sm tracking-[0.3em] uppercase"
                style={{ fontWeight: 500 }}
              >
                Notre Histoire
              </span>
              <h2
                className="text-[#1a0a00] mt-3 mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                  lineHeight: 1.2,
                }}
              >
                Une Fusion de Cultures,{" "}
                <span className="text-[#c8922a] italic">de Saveurs et de Traditions</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Fondé en 2018 par le Chef Ibrahim Kouassi, Ubuntu Fusion est né d'une vision 
                audacieuse : créer un espace où les cuisines d'Afrique, d'Europe et d'Amérique 
                se rencontrent et dialoguent harmonieusement.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Chaque plat est soigneusement élaboré pour respecter l'authenticité des recettes 
                traditionnelles tout en les sublimant avec des techniques gastronomiques modernes. 
                Notre équipe de chefs passionnés parcourt le monde pour vous rapporter les 
                meilleures saveurs.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { emoji: "🌍", label: "Africaine", count: "6 plats" },
                  { emoji: "🇪🇺", label: "Européenne", count: "6 plats" },
                  { emoji: "🗽", label: "Américaine", count: "6 plats" },
                ].map((c) => (
                  <div key={c.label} className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
                    <div className="text-2xl mb-1">{c.emoji}</div>
                    <div className="text-sm text-gray-900" style={{ fontWeight: 600 }}>{c.label}</div>
                    <div className="text-xs text-gray-500">{c.count}</div>
                  </div>
                ))}
              </div>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-[#1a0a00] hover:bg-[#c8922a] text-white px-7 py-3.5 rounded-full transition-colors duration-200"
                style={{ fontWeight: 600 }}
              >
                Explorer notre Menu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED MENU ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span
              className="text-[#c8922a] text-sm tracking-[0.3em] uppercase"
              style={{ fontWeight: 500 }}
            >
              Nos Spécialités
            </span>
            <h2
              className="text-[#1a0a00] mt-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              Les Coups de Cœur de la Maison
            </h2>
            <div className="w-16 h-0.5 bg-[#c8922a] mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 border-2 border-[#1a0a00] text-[#1a0a00] hover:bg-[#1a0a00] hover:text-white px-8 py-3.5 rounded-full transition-colors duration-200"
              style={{ fontWeight: 600 }}
            >
              Voir tout le menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TERRACE / AMBIANCE ===== */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${TERRACE_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-[#1a0a00]/75" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span
            className="text-[#c8922a] text-sm tracking-[0.3em] uppercase"
            style={{ fontWeight: 500 }}
          >
            Réservez votre soirée
          </span>
          <h2
            className="text-white mt-4 mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              lineHeight: 1.2,
            }}
          >
            Vivez une Expérience Unique en Salle
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Réservez votre table et profitez d'un cadre chaleureux, d'un service attentionné 
            et de saveurs du monde entier.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/reservation"
              className="inline-flex items-center gap-2 bg-[#c8922a] hover:bg-[#b07d20] text-white px-8 py-4 rounded-full transition-colors duration-200"
              style={{ fontWeight: 600 }}
            >
              Réserver une Table
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/commander"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-[#1a0a00] px-8 py-4 rounded-full transition-colors duration-200"
              style={{ fontWeight: 600 }}
            >
              Commander en Livraison
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-24 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span
              className="text-[#c8922a] text-sm tracking-[0.3em] uppercase"
              style={{ fontWeight: 500 }}
            >
              Témoignages
            </span>
            <h2
              className="text-[#1a0a00] mt-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
              }}
            >
              Ce que Disent nos Clients
            </h2>
            <div className="w-16 h-0.5 bg-[#c8922a] mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c8922a] text-[#c8922a]" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-[#c8922a] text-white flex items-center justify-center text-sm"
                    style={{ fontWeight: 600 }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-gray-900" style={{ fontWeight: 600, fontSize: "0.9rem" }}>{t.name}</p>
                    <p className="text-gray-400 text-xs">Client vérifié</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== QUICK CONTACT ===== */}
      <section className="bg-[#1a0a00] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-white">
              <MapPin className="w-6 h-6 text-[#c8922a]" />
              <span className="text-gray-300">12 Rue de la Marina, 75001 Cotonou</span>
            </div>
            <div className="flex items-center gap-4 text-white">
              <Phone className="w-6 h-6 text-[#c8922a]" />
              <a href="tel:+2290164456789" className="text-gray-300 hover:text-[#c8922a] transition-colors">+229 01 64 45 67 89</a>
            </div>
            <div className="flex gap-3">
              <Link
                to="/commander"
                className="bg-[#c8922a] hover:bg-[#b07d20] text-white px-6 py-2.5 rounded-full text-sm transition-colors"
                style={{ fontWeight: 600 }}
              >
                Commander
              </Link>
              <Link
                to="/reservation"
                className="border border-[#c8922a] text-[#c8922a] hover:bg-[#c8922a] hover:text-white px-6 py-2.5 rounded-full text-sm transition-colors"
                style={{ fontWeight: 600 }}
              >
                Réserver
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
