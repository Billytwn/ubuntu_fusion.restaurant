import { useState } from "react";
import { Calendar, Clock, Users, CheckCircle, MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";

const timeSlots = [
  "12:00", "12:30", "13:00", "13:30", "14:00",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00",
];

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8];

const tableTypes = [
  { id: "standard", label: "Table Standard", description: "Confort et intimité", icon: "🪑" },
  { id: "terrasse", label: "Terrasse", description: "Vue sur la rue animée", icon: "🌿" },
  { id: "salon-prive", label: "Salon Privé", description: "Parfait pour les occasions spéciales", icon: "✨" },
];

export function ReservationPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    tableType: "standard",
    occasion: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !form.time || !form.guests) {
      toast.error("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    const ref = `RES-${Math.floor(Math.random() * 90000) + 10000}`;
    setRefNumber(ref);
    setSubmitted(true);
  };

  if (submitted) {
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
            Réservation Confirmée !
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Merci <strong>{form.name}</strong> ! Votre table est réservée. Un email de confirmation 
            a été envoyé à <strong>{form.email}</strong>.
          </p>

          <div className="bg-[#faf7f2] rounded-2xl p-6 mb-6 text-left space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
              <span className="text-gray-600">Date :</span>
              <span className="text-gray-900" style={{ fontWeight: 600 }}>
                {new Date(form.date).toLocaleDateString("fr-FR", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
              <span className="text-gray-600">Heure :</span>
              <span className="text-gray-900" style={{ fontWeight: 600 }}>{form.time}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="w-4 h-4 text-[#c8922a] flex-shrink-0" />
              <span className="text-gray-600">Convives :</span>
              <span className="text-gray-900" style={{ fontWeight: 600 }}>{form.guests} personne{parseInt(form.guests) > 1 ? "s" : ""}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-lg">
                {tableTypes.find((t) => t.id === form.tableType)?.icon}
              </span>
              <span className="text-gray-600">Table :</span>
              <span className="text-gray-900" style={{ fontWeight: 600 }}>
                {tableTypes.find((t) => t.id === form.tableType)?.label}
              </span>
            </div>
          </div>

          <div className="bg-[#1a0a00] rounded-xl p-4 mb-8">
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Référence de réservation</p>
            <p className="text-[#c8922a] text-2xl" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
              {refNumber}
            </p>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            Pour toute modification ou annulation, contactez-nous au{" "}
            <a href="tel:+33123456789" className="text-[#c8922a] hover:underline">+33 1 23 45 67 89</a>
          </p>

          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "", tableType: "standard", occasion: "", notes: "" });
            }}
            className="w-full bg-[#1a0a00] hover:bg-[#c8922a] text-white py-3.5 rounded-xl transition-colors duration-200"
            style={{ fontWeight: 600 }}
          >
            Nouvelle Réservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Header */}
      <div className="bg-[#1a0a00] pt-28 pb-16 text-center">
        <span className="text-[#c8922a] text-sm tracking-[0.3em] uppercase" style={{ fontWeight: 500 }}>
          Réserver une Table
        </span>
        <h1
          className="text-white mt-3"
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3rem)" }}
        >
          Réservez Votre Expérience
        </h1>
        <p className="text-gray-400 mt-3 max-w-md mx-auto text-sm leading-relaxed px-4">
          Réservez votre table et laissez-nous vous préparer une soirée inoubliable.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.4rem" }}>
                Détails de la Réservation
              </h2>

              {/* Personal info */}
              <div>
                <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4" style={{ fontWeight: 600 }}>
                  Vos Coordonnées
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                      Nom complet <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Marie GOGAN"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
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
                      placeholder="+2290164456789"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="marie@gmail.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                    />
                  </div>
                </div>
              </div>

              {/* Booking details */}
              <div>
                <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4" style={{ fontWeight: 600 }}>
                  Date & Heure
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                      <Calendar className="w-4 h-4 inline mr-1 text-[#c8922a]" />
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      min={today}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                      <Users className="w-4 h-4 inline mr-1 text-[#c8922a]" />
                      Nombre de personnes <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                    >
                      <option value="">Choisir...</option>
                      {guestOptions.map((n) => (
                        <option key={n} value={n}>{n} personne{n > 1 ? "s" : ""}</option>
                      ))}
                      <option value="9+">9+ personnes (groupe)</option>
                    </select>
                  </div>
                </div>

                {/* Time slots */}
                <div>
                  <label className="block text-sm text-gray-700 mb-3" style={{ fontWeight: 500 }}>
                    <Clock className="w-4 h-4 inline mr-1 text-[#c8922a]" />
                    Heure <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, time: slot }))}
                        className={`py-2.5 rounded-xl text-sm border-2 transition-colors ${
                          form.time === slot
                            ? "border-[#c8922a] bg-[#c8922a] text-white"
                            : "border-gray-200 text-gray-600 hover:border-[#c8922a]/50 bg-gray-50"
                        }`}
                        style={{ fontWeight: form.time === slot ? 600 : 400 }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Table type */}
              <div>
                <h3 className="text-sm uppercase tracking-widest text-gray-400 mb-4" style={{ fontWeight: 600 }}>
                  Type de Table
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {tableTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, tableType: type.id }))}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        form.tableType === type.id
                          ? "border-[#c8922a] bg-[#c8922a]/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="text-sm text-gray-900" style={{ fontWeight: 600 }}>{type.label}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{type.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion & Notes */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                    Occasion spéciale (optionnel)
                  </label>
                  <select
                    value={form.occasion}
                    onChange={(e) => setForm((f) => ({ ...f, occasion: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a]"
                  >
                    <option value="">Aucune</option>
                    <option value="anniversaire">🎂 Anniversaire</option>
                    <option value="saint-valentin">❤️ Saint-Valentin</option>
                    <option value="professionnel">💼 Dîner d'affaires</option>
                    <option value="famille">👨‍👩‍👧‍👦 Réunion de famille</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1.5" style={{ fontWeight: 500 }}>
                    Notes particulières (optionnel)
                  </label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                    placeholder="Allergies, chaise haute, décoration..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#c8922a]/40 focus:border-[#c8922a] resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1a0a00] hover:bg-[#c8922a] text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200"
                style={{ fontWeight: 600 }}
              >
                <CheckCircle className="w-5 h-5" />
                Confirmer la Réservation
              </button>

              <p className="text-xs text-gray-400 text-center">
                En soumettant ce formulaire, vous acceptez notre politique de réservation. 
                Annulation gratuite jusqu'à 24h avant.
              </p>
            </form>
          </div>

          {/* Sidebar info */}
          <div className="space-y-6">
            {/* Infos pratiques */}
            <div className="bg-[#1a0a00] rounded-2xl p-6 text-white">
              <h3
                className="text-[#c8922a] mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}
              >
                Informations Pratiques
              </h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#c8922a] mt-0.5 flex-shrink-0" />
                  <div>
                    <p style={{ fontWeight: 600 }}>Adresse</p>
                    <p className="text-gray-400 mt-0.5">12 Rue de la Marina<br />75001 Cotonou, Bénin</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#c8922a] mt-0.5 flex-shrink-0" />
                  <div>
                    <p style={{ fontWeight: 600 }}>Téléphone</p>
                    <a href="tel:+2290164456789" className="text-gray-400 hover:text-[#c8922a] transition-colors">+229 01 64 45 67 89</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#c8922a] mt-0.5 flex-shrink-0" />
                  <div>
                    <p style={{ fontWeight: 600 }}>Email</p>
                    <a href="mailto:contact@ubuntufusion.fr" className="text-gray-400 hover:text-[#c8922a] transition-colors">contact@ubuntufusion.fr</a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Horaires */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3
                className="text-[#1a0a00] mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}
              >
                Horaires d'Ouverture
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  { days: "Lundi – Vendredi", lunch: "12h00 – 14h30", dinner: "19h00 – 23h00" },
                  { days: "Samedi – Dimanche", lunch: "12h00 – 15h00", dinner: "19h00 – 23h30" },
                ].map((h) => (
                  <div key={h.days} className="flex items-start justify-between gap-4">
                    <span className="text-gray-600" style={{ fontWeight: 500 }}>{h.days}</span>
                    <div className="text-right text-gray-900 text-xs" style={{ fontWeight: 500 }}>
                      <div>{h.lunch}</div>
                      <div>{h.dinner}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Politique */}
            <div className="bg-[#faf7f2] rounded-2xl p-6 border border-gray-100">
              <h3
                className="text-[#1a0a00] mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}
              >
                Notre Politique
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#c8922a] mt-0.5">✓</span>
                  Annulation gratuite jusqu'à 24h avant
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c8922a] mt-0.5">✓</span>
                  Table maintenue 15 min après l'heure réservée
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c8922a] mt-0.5">✓</span>
                  Groupes de +8 : nous contacter directement
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#c8922a] mt-0.5">✓</span>
                  Décoration personnalisée sur demande
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
