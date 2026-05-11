"use client";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section 1 */}
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Royal Heritage Hotel</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        {/* Section 2 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="animate-left">
            <img src="/images/about.jpg" className="rounded-2xl w-full" />
          </div>
          <div className="animate-right">
            <h2 className="text-3xl font-serif text-white">A Century of Excellence</h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] mt-4 mb-6" />
            <p className="text-gray-400 leading-relaxed">Founded in 1926, Royal Heritage Hotel has been a symbol of luxury and sophistication for nearly a century. Our commitment to exceptional service and attention to detail has made us a favorite among royalty, celebrities, and discerning travelers.</p>
            <p className="text-gray-400 leading-relaxed mt-4">Every guest is treated with the utmost care and respect, ensuring an unforgettable experience from check-in to check-out.</p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="bg-zinc-900 p-6 rounded-2xl text-center hover-lift">
            <p className="text-4xl text-[#D4AF37]">98+</p>
            <h3 className="text-white font-semibold mt-2">Years of Legacy</h3>
            <p className="text-gray-500 text-sm mt-1">Since 1926</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl text-center hover-lift">
            <p className="text-4xl text-[#D4AF37]">500+</p>
            <h3 className="text-white font-semibold mt-2">Luxury Rooms</h3>
            <p className="text-gray-500 text-sm mt-1">World-class comfort</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl text-center hover-lift">
            <p className="text-4xl text-[#D4AF37]">10k+</p>
            <h3 className="text-white font-semibold mt-2">Happy Guests</h3>
            <p className="text-gray-500 text-sm mt-1">Every year</p>
          </div>
        </div>

        {/* Section 4 */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif text-white">Our Values</h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-4 mb-12" />
          <div className="grid md:grid-cols-4 gap-6">
            {["Excellence", "Hospitality", "Integrity", "Innovation"].map((value, i) => (
              <div key={i} className="bg-zinc-900 p-6 rounded-2xl hover-lift">
                <p className="text-[#D4AF37] text-2xl mb-2">✦</p>
                <h3 className="text-white font-semibold">{value}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Section 5 */}
        <div className="text-center bg-zinc-900 p-12 rounded-2xl">
          <h2 className="text-3xl font-serif text-white">Experience Royalty</h2>
          <p className="text-gray-400 mt-4">Book your stay and indulge in unparalleled luxury</p>
          <Link href="/booking">
            <button className="mt-6 px-8 py-3 bg-[#D4AF37] text-black rounded-full hover:bg-white transition">Book Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
}