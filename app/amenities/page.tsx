"use client";
import Link from "next/link";

const amenities = [
  { name: "Infinity Pool", desc: "Stunning rooftop pool with panoramic views", icon: "🏊", image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&h=400&fit=crop" },
  { name: "Royal Spa", desc: "Rejuvenating treatments and therapies", icon: "💆", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop" },
  { name: "Fine Dining", desc: "Michelin-starred culinary experience", icon: "🍽️", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop" },
  { name: "Fitness Club", desc: "State-of-the-art equipment", icon: "🏋️", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop" },
  { name: "Wine Cellar", desc: "Extensive collection of fine wines", icon: "🍷", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=400&fit=crop" },
  { name: "Private Beach", desc: "Exclusive beach access", icon: "🏖️", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop" },
  { name: "Business Center", desc: "Meeting rooms and office facilities", icon: "💼", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop" },
  { name: "Concierge Service", desc: "24/7 personalized assistance", icon: "🎫", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop" },
  { name: "Valet Parking", desc: "Complimentary valet service", icon: "🅿️", image: "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?w=600&h=400&fit=crop" },
];

export default function AmenitiesPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Facilities</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">World-Class Amenities</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item, i) => (
            <div key={i} className="bg-zinc-900 rounded-2xl overflow-hidden hover-lift animate-fade">
              <img src={item.image} className="w-full h-48 object-cover" />
              <div className="p-6 flex gap-4">
                <span className="text-4xl">{item.icon}</span>
                <div>
                  <h3 className="text-xl font-serif text-white">{item.name}</h3>
                  <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}