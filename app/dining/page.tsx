"use client";
import Link from "next/link";

const restaurants = [
  { name: "Golden Crown", cuisine: "Fine Dining", price: "$$$$", image: "/images/dining.jpg", desc: "Michelin-starred restaurant offering exquisite international cuisine" },
  { name: "Orient Pearl", cuisine: "Asian Fusion", price: "$$$", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop", desc: "Experience authentic Asian flavors with a modern twist" },
  { name: "The Terrace", cuisine: "Mediterranean", price: "$$$", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&h=500&fit=crop", desc: "Al fresco dining with stunning city views" },
  { name: "Royal Lounge", cuisine: "Afternoon Tea", price: "$$", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=500&fit=crop", desc: "Elegant lounge for afternoon tea and light bites" },
];

export default function DiningPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Culinary Excellence</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Dining Experiences</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {restaurants.map((rest, i) => (
            <div key={i} className="bg-zinc-900 rounded-2xl overflow-hidden hover-lift animate-fade">
              <img src={rest.image} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-serif text-white">{rest.name}</h3>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="text-[#D4AF37]">{rest.cuisine}</span>
                  <span className="text-gray-500">{rest.price}</span>
                </div>
                <p className="text-gray-400 mt-3">{rest.desc}</p>
                <button className="mt-6 px-6 py-2 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">Make Reservation</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}