"use client";
import { useState } from "react";

const galleryImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1631049307264-da5ec4fe7939?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1582719500960-5c9b0bef8e0f?w=800&h=600&fit=crop",
];

export default function GalleryPage() {
  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Moments</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Photo Gallery</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((img, i) => (
            <div key={i} className="group overflow-hidden rounded-2xl h-64 hover-lift">
              <img src={img} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}