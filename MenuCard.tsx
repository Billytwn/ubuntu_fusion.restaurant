import { ShoppingCart, Flame, Leaf } from "lucide-react";
import { MenuItem } from "../data/menuData";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

interface MenuCardProps {
  item: MenuItem;
}

const categoryColors: Record<string, string> = {
  africaine: "bg-orange-100 text-orange-800",
  europeenne: "bg-blue-100 text-blue-800",
  americaine: "bg-red-100 text-red-800",
};

const categoryLabels: Record<string, string> = {
  africaine: "🌍 Africaine",
  europeenne: "🇪🇺 Européenne",
  americaine: "🗽 Américaine",
};

export function MenuCard({ item }: MenuCardProps) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category,
    });
    toast.success(`${item.name} ajouté au panier !`, {
      description: `${item.price.toFixed(2)} €`,
    });
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100">
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

        {/* Tag */}
        {item.tag && (
          <div className="absolute top-3 left-3 bg-[#c8922a] text-white text-xs px-3 py-1 rounded-full" style={{ fontWeight: 600 }}>
            {item.tag}
          </div>
        )}

        {/* Icons */}
        <div className="absolute top-3 right-3 flex gap-1.5">
          {item.spicy && (
            <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center" title="Épicé">
              <Flame className="w-3.5 h-3.5 text-white" />
            </div>
          )}
          {item.vegetarian && (
            <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center" title="Végétarien">
              <Leaf className="w-3.5 h-3.5 text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category badge */}
        <span className={`text-xs px-2.5 py-1 rounded-full ${categoryColors[item.category]}`} style={{ fontWeight: 500 }}>
          {categoryLabels[item.category]}
        </span>

        <h3
          className="mt-3 text-gray-900"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
        >
          {item.name}
        </h3>
        <p className="mt-1.5 text-gray-500 text-sm leading-relaxed line-clamp-2">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span
            className="text-[#c8922a]"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.25rem" }}
          >
            {item.price.toFixed(2)} €
          </span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-[#1a0a00] hover:bg-[#c8922a] text-white text-sm px-4 py-2 rounded-xl transition-colors duration-200"
          >
            <ShoppingCart className="w-4 h-4" />
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
