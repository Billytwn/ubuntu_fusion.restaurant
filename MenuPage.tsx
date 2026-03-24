import { useState } from "react";
import { menuItems } from "../data/menuData";
import { MenuCard } from "../components/MenuCard";
import { Search } from "lucide-react";

const categories = [
  { key: "all", label: "Tout le Menu", emoji: "🌐" },
  { key: "africaine", label: "Cuisine Africaine", emoji: "🌍" },
  { key: "europeenne", label: "Cuisine Européenne", emoji: "🇪🇺" },
  { key: "americaine", label: "Cuisine Américaine", emoji: "🗽" },
];

export function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  const filtered = menuItems.filter((item) => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());
    const matchVeg = !vegOnly || item.vegetarian;
    return matchCat && matchSearch && matchVeg;
  });

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Header */}
      <div className="bg-[#1a0a00] pt-28 pb-16 text-center">
        <span
          className="text-[#c8922a] text-sm tracking-[0.3em] uppercase"
          style={{ fontWeight: 500 }}
        >
          Notre Carte
        </span>
        <h1
          className="text-white mt-3"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
          }}
        >
          Un Voyage en Trois Cuisines
        </h1>
        <p className="text-gray-400 mt-4 max-w-lg mx-auto text-base leading-relaxed px-4">
          Des saveurs authentiques d'Afrique, d'Europe et d'Amérique, préparées avec 
          passion par nos chefs.
        </p>
        <div className="w-16 h-0.5 bg-[#c8922a] mx-auto mt-6" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-10">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-200 ${
                    activeCategory === cat.key
                      ? "bg-[#1a0a00] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>

            <div className="flex gap-3 items-center w-full lg:w-auto">
              {/* Search */}
              <div className="relative flex-1 lg:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un plat..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                />
              </div>

              {/* Vegetarian toggle */}
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-colors ${
                  vegOnly
                    ? "bg-green-50 border-green-400 text-green-700"
                    : "bg-gray-50 border-gray-200 text-gray-600 hover:border-green-300"
                }`}
                style={{ fontWeight: 500 }}
              >
                🌿 Végétarien
              </button>
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} plat{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
        </p>

        {/* Menu grid */}
        {filtered.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-gray-700" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
              Aucun plat trouvé
            </h3>
            <p className="text-gray-500 mt-2">Essayez de modifier vos filtres de recherche.</p>
            <button
              onClick={() => { setActiveCategory("all"); setSearch(""); setVegOnly(false); }}
              className="mt-6 bg-[#c8922a] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#b07d20] transition-colors"
              style={{ fontWeight: 500 }}
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Legend */}
        <div className="mt-14 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h4 className="text-gray-700 mb-4 text-sm" style={{ fontWeight: 600 }}>Légende :</h4>
          <div className="flex flex-wrap gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">🌶</span>
              Plat épicé
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">🌿</span>
              Végétarien
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#c8922a] text-white rounded-full text-xs" style={{ fontWeight: 600 }}>Tag</span>
              Coup de cœur du chef
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
