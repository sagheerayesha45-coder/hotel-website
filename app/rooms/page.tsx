"use client";
import Link from "next/link";

const rooms = [
  { name: "Royal Suite", price: "$890", size: "120 m²", bed: "King Bed + Private Pool", image: "/images/1.webp", desc: "Ultimate luxury with private pool and butler service" },
  { name: "Executive Suite", price: "$490", size: "75 m²", bed: "King Bed + Living", image: "/images/2.avif", desc: "Spacious suite with separate living area" },
  { name: "Deluxe Room", price: "$290", size: "45 m²", bed: "Queen Bed", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop", desc: "Elegant room with city views" },
  { name: "Presidential Villa", price: "$1,290", size: "250 m²", bed: "2 King + Private Butler", image: "https://images.unsplash.com/photo-1582719500960-5c9b0bef8e0f?w=800&h=600&fit=crop", desc: "Exclusive villa with private garden and pool" },
  { name: "Harbour View Room", price: "$350", size: "55 m²", bed: "King Bed", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop", desc: "Breathtaking ocean views" },
  { name: "Family Suite", price: "$420", size: "85 m²", bed: "2 Queen Beds", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop", desc: "Perfect for families with extra space" },
];

export default function RoomsPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Accommodations</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Luxurious Rooms & Suites</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <div key={i} className="bg-zinc-900 rounded-2xl overflow-hidden hover-lift animate-fade">
              <img src={room.image} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-serif text-white">{room.name}</h3>
                <p className="text-[#D4AF37] text-2xl font-bold mt-2">{room.price}<span className="text-sm text-gray-500">/night</span></p>
                <div className="flex gap-4 mt-3 text-gray-400 text-sm">
                  <span>📏 {room.size}</span>
                  <span>🛏️ {room.bed}</span>
                </div>
                <p className="text-gray-400 text-sm mt-3">{room.desc}</p>
                <Link href="/booking">
                  <button className="mt-6 w-full py-2 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">Book Now</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}