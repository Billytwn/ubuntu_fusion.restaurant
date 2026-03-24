import { useState } from "react";
import { menuItems } from "../data/menuData";
import { MenuCard } from "../components/MenuCard";
import { useCart } from "../context/CartContext";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, X, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const categories = [
  { key: "all", label: "Tout", emoji: "🌐" },
  { key: "africaine", label: "Africaine", emoji: "🌍" },
  { key: "europeenne", label: "Européenne", emoji: "🇪🇺" },
  { key: "americaine", label: "Américaine", emoji: "🗽" },
];

type Step = "menu" | "cart" | "info" | "confirm";

export function OrderPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [step, setStep] = useState<Step>("menu");
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    orderType: "livraison" as "livraison" | "emporter",
    notes: "",
  });

  const filtered = menuItems.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      toast.error("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    if (form.orderType === "livraison" && !form.address) {
      toast.error("Veuillez renseigner votre adresse de livraison.");
      return;
    }
    setStep("confirm");
    clearCart();
  };

  const DELIVERY_FEE = form.orderType === "livraison" ? 3.90 : 0;

  if (step === "confirm") {
    return (
      <div className="min-h-screen bg-[#faf7f2] flex items-center justify-center pt-20 pb-12 px-4">
        <div className="bg-white rounded-3xl shadow-lg p-10 max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h2
            className="text-[#1a0a00] mb-3"
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.8rem" }}
          >
            Commande Confirmée !
          </h2>
          <p className="text-gray-600 leading-relaxed mb-2">
            Merci <strong>{form.name}</strong> ! Votre commande a bien été reçue.
          </p>
          <p className="text-gray-500 text-sm mb-8">
            {form.orderType === "livraison"
              ? `Un email de confirmation a été envoyé à ${form.email}. Livraison estimée : 35-45 min.`
              : `Votre commande sera prête à emporter dans 20-25 minutes.`}
          </p>
          <div className="bg-[#faf7f2] rounded-xl p-4 mb-8 text-left">
            <p className="text-sm text-gray-500 uppercase tracking-widest mb-2" style={{ fontWeight: 600 }}>Numéro de commande</p>
            <p className="text-[#c8922a] text-xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
              #UBF-{Math.floor(Math.random() * 90000) + 10000}
            </p>
          </div>
          <button
            onClick={() => { setStep("menu"); setForm({ name: "", email: "", phone: "", address: "", orderType: "livraison", notes: "" }); }}
            className="w-full bg-[#1a0a00] hover:bg-[#c8922a] text-white py-3.5 rounded-xl transition-colors duration-200"
            style={{ fontWeight: 600 }}
          >
            Nouvelle Commande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Header */}
      <div className="bg-[#1a0a00] pt-28 pb-14 text-center">
        <span className="text-[#c8922a] text-sm tracking-[0.3em] uppercase" style={{ fontWeight: 500 }}>
          Commander en ligne
        </span>
        <h1
          className="text-white mt-3"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Commandez depuis chez vous
        </h1>
        <p className="text-gray-400 mt-3 text-sm">
          Livraison ou à emporter — vos plats préférés où vous voulez
        </p>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {(["menu", "cart", "info"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors ${
                  step === s
                    ? "bg-[#c8922a] text-white"
                    : (step === "cart" && s === "menu") || (step === "info" && (s === "menu" || s === "cart"))
                    ? "bg-[#c8922a]/50 text-white"
                    : "bg-white/20 text-white/50"
                }`}
                style={{ fontWeight: 600 }}
              >
                {i + 1}
              </div>
              <span className={`text-sm hidden sm:block ${step === s ? "text-white" : "text-white/40"}`}>
                {s === "menu" ? "Choisir" : s === "cart" ? "Panier" : "Informations"}
              </span>
              {i < 2 && <div className="w-8 h-px bg-white/20 hidden sm:block" />}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* ===== STEP 1: MENU ===== */}
        {step === "menu" && (
          <div>
            {/* Category filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    activeCategory === cat.key
                      ? "bg-[#1a0a00] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>

            {totalItems > 0 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
                <button
                  onClick={() => setStep("cart")}
                  className="flex items-center gap-3 bg-[#1a0a00] hover:bg-[#c8922a] text-white pl-5 pr-3 py-3 rounded-full shadow-2xl transition-colors duration-200"
                  style={{ fontWeight: 600 }}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Voir mon panier ({totalItems})</span>
                  <span className="bg-[#c8922a] rounded-full px-3 py-1 text-sm ml-1" style={{ fontWeight: 700 }}>
                    {totalPrice.toFixed(2)} €
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ===== STEP 2: CART ===== */}
        {step === "cart" && (
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem" }}>
                Mon Panier
              </h2>
              <button
                onClick={() => setStep("menu")}
                className="text-sm text-gray-500 hover:text-[#c8922a] transition-colors flex items-center gap-1"
              >
                <X className="w-4 h-4" /> Modifier la sélection
              </button>
            </div>

            {items.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500">Votre panier est vide.</p>
                <button
                  onClick={() => setStep("menu")}
                  className="mt-4 bg-[#c8922a] text-white px-6 py-2.5 rounded-full text-sm hover:bg-[#b07d20] transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  Parcourir le menu
                </button>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
                  {items.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`flex items-center gap-4 p-5 ${idx < items.length - 1 ? "border-b border-gray-100" : ""}`}
                    >
                      <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 truncate" style={{ fontWeight: 600 }}>{item.name}</p>
                        <p className="text-[#c8922a] text-sm" style={{ fontWeight: 600 }}>{item.price.toFixed(2)} €</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm" style={{ fontWeight: 600 }}>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-right min-w-[60px]">
                        <p style={{ fontWeight: 700 }}>{(item.price * item.quantity).toFixed(2)} €</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-300 hover:text-red-400 transition-colors ml-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Order type */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                  <p className="text-sm mb-3" style={{ fontWeight: 600 }}>Type de commande</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["livraison", "emporter"] as const).map((type) => (
                      <button
                        key={type}
                        onClick={() => setForm((f) => ({ ...f, orderType: type }))}
                        className={`py-3 rounded-xl border-2 text-sm transition-colors capitalize ${
                          form.orderType === type
                            ? "border-[#c8922a] bg-[#c8922a]/10 text-[#c8922a]"
                            : "border-gray-200 text-gray-500 hover:border-gray-300"
                        }`}
                        style={{ fontWeight: 600 }}
                      >
                        {type === "livraison" ? "🚚 Livraison" : "🏃 À emporter"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Sous-total</span>
                      <span>{totalPrice.toFixed(2)} €</span>
                    </div>
                    {form.orderType === "livraison" && (
                      <div className="flex justify-between text-gray-600">
                        <span>Frais de livraison</span>
                        <span>{DELIVERY_FEE.toFixed(2)} €</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-3 flex justify-between">
                      <span style={{ fontWeight: 700 }}>Total</span>
                      <span className="text-[#c8922a]" style={{ fontWeight: 700, fontSize: "1.1rem" }}>
                        {(totalPrice + DELIVERY_FEE).toFixed(2)} €
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep("info")}
                  className="w-full bg-[#1a0a00] hover:bg-[#c8922a] text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200"
                  style={{ fontWeight: 600 }}
                >
                  Continuer
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        )}

        {/* ===== STEP 3: INFO ===== */}
        {step === "info" && (
          <div className="max-w-lg mx-auto">
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.5rem" }} className="mb-6">
              Vos Informations
            </h2>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                    Nom complet <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Jean Sessi"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                    Téléphone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+229 01 64 45 67 89"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] bg-gray-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="jean@gmail.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] bg-gray-50"
                />
              </div>
              {form.orderType === "livraison" && (
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                    Adresse de livraison <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                    placeholder="15 rue des Moines, 75012 Cotonou"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] bg-gray-50"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                  Instructions spéciales (optionnel)
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Allergies, préférences particulières..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] bg-gray-50 resize-none"
                />
              </div>

              {/* Order summary */}
              <div className="bg-[#faf7f2] rounded-xl p-4 text-sm">
                <p className="text-gray-700 mb-2" style={{ fontWeight: 600 }}>Récapitulatif</p>
                <div className="flex justify-between text-gray-600 mb-1">
                  <span>{totalItems} article{totalItems > 1 ? "s" : ""}</span>
                  <span>{totalPrice.toFixed(2)} €</span>
                </div>
                {form.orderType === "livraison" && (
                  <div className="flex justify-between text-gray-600 mb-1">
                    <span>Livraison</span>
                    <span>{DELIVERY_FEE.toFixed(2)} €</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                  <span style={{ fontWeight: 700 }}>Total</span>
                  <span className="text-[#c8922a]" style={{ fontWeight: 700 }}>
                    {(totalPrice + DELIVERY_FEE).toFixed(2)} €
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="flex-1 border-2 border-gray-200 text-gray-600 hover:border-gray-300 py-3.5 rounded-xl text-sm transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  Retour
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-[#1a0a00] hover:bg-[#c8922a] text-white py-3.5 rounded-xl text-sm transition-colors duration-200 flex items-center justify-center gap-2"
                  style={{ fontWeight: 600 }}
                >
                  Confirmer la commande
                  <CheckCircle className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
