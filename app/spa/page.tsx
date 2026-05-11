"use client";
import Link from "next/link";

const treatments = [
  { name: "Royal Massage", duration: "90 min", price: "$180", image: "/images/spa.jpg", desc: "Full body massage with aromatic oils" },
  { name: "Gold Facial", duration: "60 min", price: "$150", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600&h=400&fit=crop", desc: "24k gold leaf facial treatment" },
  { name: "Body Scrub", duration: "45 min", price: "$120", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop", desc: "Exfoliating and rejuvenating body scrub" },
  { name: "Couples Retreat", duration: "120 min", price: "$350", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop", desc: "Romantic spa experience for two" },
];

export default function SpaPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Wellness</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Royal Spa Sanctuary</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, i) => (
            <div key={i} className="bg-zinc-900 rounded-2xl overflow-hidden hover-lift animate-fade">
              <img src={treatment.image} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-serif text-white">{treatment.name}</h3>
                <p className="text-[#D4AF37] text-sm">{treatment.duration} | {treatment.price}</p>
                <p className="text-gray-400 text-sm mt-2">{treatment.desc}</p>
                <button className="mt-4 w-full py-2 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition text-sm">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}