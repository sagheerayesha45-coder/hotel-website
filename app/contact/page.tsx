"use client";
import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our team will respond within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Get in Touch</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Contact Us</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          
          <div className="space-y-6">
            <div className="bg-zinc-900 p-6 rounded-2xl hover-glow">
              <h3 className="text-xl font-serif text-[#D4AF37] mb-3">📍 Address</h3>
              <p className="text-gray-400">123 Royal Avenue, Downtown City, Country</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-2xl hover-glow">
              <h3 className="text-xl font-serif text-[#D4AF37] mb-3">📞 Phone</h3>
              <p className="text-gray-400">+1 (555) 123-4567</p>
              <p className="text-gray-500 text-sm mt-1">24/7 Guest Support</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-2xl hover-glow">
              <h3 className="text-xl font-serif text-[#D4AF37] mb-3">✉️ Email</h3>
              <p className="text-gray-400">reservations@royalheritage.com</p>
              <p className="text-gray-400">guestrelations@royalheritage.com</p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-2xl hover-glow">
              <h3 className="text-xl font-serif text-[#D4AF37] mb-3">🕐 Business Hours</h3>
              <p className="text-gray-400">Front Desk: 24/7</p>
              <p className="text-gray-400">Check-in: 2:00 PM | Check-out: 12:00 PM</p>
            </div>
          </div>
          
          <div className="bg-zinc-900 p-8 rounded-2xl hover-glow">
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
              <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
              <textarea rows={5} placeholder="Your Message / Booking Request" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
              <button type="submit" className="w-full py-3 bg-[#D4AF37] text-black rounded-xl hover:bg-white transition font-semibold">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}