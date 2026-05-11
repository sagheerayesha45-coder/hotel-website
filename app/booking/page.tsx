"use client";
import { useState } from "react";
import Link from "next/link";

export default function BookingPage() {
  const [booking, setBooking] = useState({ name: "", email: "", room: "", checkin: "", checkout: "", guests: "2", requests: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Booking request submitted! We'll confirm within 24 hours.");
    setBooking({ name: "", email: "", room: "", checkin: "", checkout: "", guests: "2", requests: "" });
  };

  return (
    <div className="bg-black pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16 animate-fade">
          <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Make a Reservation</span>
          <h1 className="text-5xl md:text-6xl font-serif text-white mt-4">Book Your Stay</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
        </div>
        
        <div className="bg-zinc-900 p-8 rounded-2xl hover-glow">
          <form onSubmit={handleSubmit} className="space-y-5">
            <input type="text" placeholder="Full Name" value={booking.name} onChange={(e) => setBooking({...booking, name: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
            <input type="email" placeholder="Email Address" value={booking.email} onChange={(e) => setBooking({...booking, email: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
            
            <select value={booking.room} onChange={(e) => setBooking({...booking, room: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required>
              <option value="">Select Room Type</option>
              <option>Royal Suite - $890/night</option>
              <option>Executive Suite - $490/night</option>
              <option>Deluxe Room - $290/night</option>
              <option>Presidential Villa - $1,290/night</option>
              <option>Harbour View Room - $350/night</option>
              <option>Family Suite - $420/night</option>
            </select>
            
            <div className="grid md:grid-cols-2 gap-4">
              <input type="date" placeholder="Check-in Date" value={booking.checkin} onChange={(e) => setBooking({...booking, checkin: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
              <input type="date" placeholder="Check-out Date" value={booking.checkout} onChange={(e) => setBooking({...booking, checkout: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]" required />
            </div>
            
            <select value={booking.guests} onChange={(e) => setBooking({...booking, guests: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3 Guests</option>
              <option>4 Guests</option>
              <option>5+ Guests</option>
            </select>
            
            <textarea rows={3} placeholder="Special Requests (optional)" value={booking.requests} onChange={(e) => setBooking({...booking, requests: e.target.value})} className="w-full p-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37]"></textarea>
            
            <button type="submit" className="w-full py-3 bg-[#D4AF37] text-black rounded-xl hover:bg-white transition text-lg font-semibold">Confirm Booking</button>
          </form>
        </div>
      </div>
    </div>
  );
}