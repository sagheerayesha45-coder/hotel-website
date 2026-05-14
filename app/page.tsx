"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ["home", "about", "rooms", "amenities", "dining", "spa", "gallery", "testimonials", "contact"];
      const scrollPos = window.scrollY + 100;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const rooms = [
    { name: "Royal Suite", price: "$890", size: "120 m²", bed: "King Bed + Private Pool", image: "/images/3.avif" },
    { name: "Executive Suite", price: "$490", size: "75 m²", bed: "King Bed + Living", image: "/images/2.avif" },
    { name: "Deluxe Room", price: "$290", size: "45 m²", bed: "Queen Bed", image: "/images/poolrm.jpg" },
    { name: "Presidential Villa", price: "$1,290", size: "250 m²", bed: "2 King + Private Butler", image: "/images/room6.webp" },
  ];

  const amenities = [
    { name: "Infinity Pool", icon: "🏊", image: "/images/pool.webp" },
    { name: "Royal Spa", icon: "💆", image: "/images/spa.jpg"},
    { name: "Fine Dining", icon: "🍽️", image: "/images/kabab.jpeg" },
    { name: "Fitness Club", icon: "🏋️", image: "/images/fit.webp" },
    { name: "Wine Cellar", icon: "🍷", image: "/images/wine.webp" },
    { name: "Private Beach", icon: "🏖️", image: "/images/beach.jpg" },
  ];

  const gallery = [
    "/images/gaal2.avif",
    "/images/gaal3.webp",
    "/images/gaal5.avif",
    "/images/pool4.avif",
    "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?w=600&h=400&fit=crop",
    "/images/gall1.jpg",
  ];

  const testimonials = [
    { name: "James Wilson", text: "The most incredible hotel experience of my life. Every detail was perfect.", country: "UK", rating: 5 },
    { name: "Isabella Romano", text: "Royal treatment from start to finish. The spa was divine!", country: "Italy", rating: 5 },
    { name: "David Chen", text: "Unmatched luxury and service. Will definitely return.", country: "Singapore", rating: 5 },
    { name: "Sophia Laurent", text: "A hidden gem! The views are breathtaking.", country: "France", rating: 5 },
  ];

  // About section image
  const aboutImage = "/images/about2.avif";
  const diningImage = "/images/dining.jpg";
  const spaImage = "https://images.pexels.com/photos/4502601/pexels-photo-4502601.jpeg?w=600&h=500&fit=crop";

  return (
    <div className="bg-black">
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-black/90 backdrop-blur-xl py-3 shadow-2xl" : "bg-black/50 backdrop-blur-md py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="text-3xl font-serif font-light tracking-wide">
            Royal<span className="text-[#D4AF37] font-bold"> Heritage</span>
          </Link>
          <div className="hidden md:flex gap-8">
            {["Home", "About", "Rooms", "Amenities", "Dining", "Spa", "Gallery", "Testimonials", "Contact"].map((item) => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className={`text-sm uppercase tracking-wider transition ${
                activeSection === item.toLowerCase() ? "text-[#D4AF37] border-b border-[#D4AF37] pb-1" : "text-gray-300 hover:text-[#D4AF37]"
              }`}>{item}</button>
            ))}
          </div>
          <Link href="/booking">
            <button className="px-6 py-2 bg-[#D4AF37] text-black rounded-full text-sm uppercase tracking-wider font-semibold hover:bg-white transition">Book Now</button>
          </Link>
        </div>
      </nav>

      {/* SECTION 1: Hero */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full animate-zoom">
            <img 
              src="/images/about.jpg" 
              className="w-full h-full object-cover brightness-40" 
              alt="Luxury Hotel"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-fade-right" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-fade-right" style={{ animationDelay: "1s" }} />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="animate-fade-up delay-100">
            <span className="inline-block px-4 py-1 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full mb-6">
              <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Welcome to Royal Heritage</span>
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-serif text-white mt-6 leading-tight">
            <span className="inline-block animate-fade-up delay-200">Where</span>{" "}
            <span className="inline-block animate-fade-up delay-300">Luxury</span>{" "}
            <span className="inline-block animate-fade-up delay-400">Meets</span>{" "}
            <br />
            <span className="inline-block text-[#D4AF37] italic animate-fade-up delay-500">Legacy</span>
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto mt-6 text-lg animate-fade-up delay-600">
            Experience unparalleled elegance in the heart of the city. World-class service, breathtaking views, and timeless sophistication.
          </p>

          <div className="flex gap-4 justify-center mt-10">
            <button onClick={() => scrollTo("rooms")} className="px-10 py-4 bg-[#D4AF37] text-black rounded-full transition-all duration-300 hover:scale-105 hover:bg-white">Explore Rooms</button>
            <button onClick={() => scrollTo("contact")} className="px-10 py-4 border border-[#D4AF37] text-[#D4AF37] rounded-full transition-all duration-300 hover:scale-105 hover:bg-[#D4AF37] hover:text-black">Contact Us</button>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <span className="text-gray-400 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
              <div className="w-[2px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: About */}
      <section id="about" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 animate-left">
            <img src={aboutImage} className="rounded-2xl w-full hover-scale transition" alt="Hotel Interior" />
          </div>
          <div className="flex-1 animate-right">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Our Legacy</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">A Heritage of Excellence Since 1926</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mt-6 mb-6" />
            <p className="text-gray-400 leading-relaxed">For nearly a century, Royal Heritage Hotel has been the epitome of luxury hospitality. Our commitment to excellence, attention to detail, and warm hospitality have made us a favorite among discerning travelers worldwide.</p>
            <p className="text-gray-400 leading-relaxed mt-4">Each guest is treated like royalty from the moment they arrive. Our dedicated team ensures every stay is unforgettable.</p>
            <Link href="/about">
              <button className="mt-8 px-8 py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">Discover Our Story</button>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: Rooms */}
      <section id="rooms" className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Accommodations</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Luxurious Suites</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
            <p className="text-gray-400 max-w-2xl mx-auto mt-4">Each room is meticulously designed for the ultimate comfort</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rooms.map((room, i) => (
              <div key={i} className={`bg-black rounded-2xl overflow-hidden shadow-2xl hover-lift transition animate-scale delay-${i}00`}>
                <img src={room.image} className="w-full h-56 object-cover transition duration-500 hover:scale-105" alt={room.name} />
                <div className="p-6">
                  <h3 className="text-xl font-serif text-white">{room.name}</h3>
                  <p className="text-[#D4AF37] text-2xl font-bold mt-2">{room.price}<span className="text-sm text-gray-500">/night</span></p>
                  <div className="flex gap-3 mt-3 text-gray-400 text-sm">
                    <span>📏 {room.size}</span>
                    <span>🛏️ {room.bed}</span>
                  </div>
                  <Link href="/booking">
                    <button className="mt-6 w-full py-2 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">Book Now</button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Amenities */}
      <section id="amenities" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Facilities</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">World-Class Amenities</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {amenities.map((item, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-2xl h-56 hover-lift cursor-pointer animate-scale delay-${i}00`}>
                <img src={item.image} className="w-full h-full object-cover transition duration-500 group-hover:scale-110 brightness-75" alt={item.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col items-center justify-end pb-6">
                  <span className="text-4xl">{item.icon}</span>
                  <h3 className="text-white font-semibold mt-2">{item.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Dining */}
      <section id="dining" className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-16 items-center">
          <div className="flex-1 animate-right">
            <img src={diningImage} className="rounded-2xl w-full hover-scale transition" alt="Dining" />
          </div>
          <div className="flex-1 animate-left">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Culinary Excellence</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Michelin-Starred Dining</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mt-6 mb-6" />
            <p className="text-gray-400 leading-relaxed">Indulge in an unforgettable culinary journey at our award-winning restaurants. From authentic local cuisine to international delicacies, our master chefs create magic on every plate.</p>
            <p className="text-gray-400 leading-relaxed mt-4">Enjoy breathtaking views while savoring the finest ingredients sourced from around the world.</p>
            <button className="mt-8 px-8 py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">Explore Menus</button>
          </div>
        </div>
      </section>

     // Option 2
{/* SECTION 6: Royal Spa */}

{/* SECTION 6: Royal Spa */}
<section id="spa" className="py-24 px-6 bg-black">
  <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
    
    {/* Left Side - Working Spa Image */}
    <div className="flex-1 animate-left">
      <div className="rounded-2xl w-full overflow-hidden shadow-2xl">
        <img 
          src="/images/hotelspa.jpg" 
          className="w-full h-[400px] object-cover hover-scale transition duration-500" 
          alt="Royal Spa"
        />
      </div>
    </div>
    
    {/* Right Side - Text Content */}
    <div className="flex-1 animate-right">
      <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Wellness & Relaxation</span>
      <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Royal Spa Sanctuary</h2>
      <div className="w-20 h-0.5 bg-[#D4AF37] mt-6 mb-6" />
      <p className="text-gray-400 leading-relaxed">Rejuvenate your mind, body, and soul at our award-winning spa. Experience traditional therapies combined with modern wellness techniques.</p>
      <p className="text-gray-400 leading-relaxed mt-4">From hot stone massages to aromatherapy sessions, our expert therapists ensure complete relaxation.</p>
      <button className="mt-8 px-8 py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black transition">View Treatments</button>
    </div>
  </div>
</section>




























      {/* SECTION 7: Gallery */}
      <section id="gallery" className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Moments</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Photo Gallery</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {gallery.map((img, i) => (
              <div key={i} className={`group overflow-hidden rounded-2xl h-64 hover-lift cursor-pointer animate-scale delay-${i}00`}>
                <img src={img} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Gallery" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Testimonials */}
      <section id="testimonials" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Guest Experiences</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((review, i) => (
              <div key={i} className={`bg-zinc-900 p-6 rounded-2xl hover-lift transition animate-scale delay-${i}00`}>
                <div className="text-[#D4AF37] text-xl mb-3">★★★★★</div>
                <p className="text-gray-300 italic">"{review.text}"</p>
                <p className="text-white font-semibold mt-4">— {review.name}</p>
                <p className="text-gray-500 text-sm">{review.country}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Contact */}
      <section id="contact" className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <span className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-semibold">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mt-4">Contact Us</h2>
            <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mt-6" />
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 animate-left">
              <div className="bg-black p-6 rounded-2xl hover-glow transition">
                <h3 className="text-xl font-serif text-[#D4AF37] mb-3">📍 Address</h3>
                <p className="text-gray-400">123 Royal Avenue, Downtown City, Country</p>
              </div>
              <div className="bg-black p-6 rounded-2xl hover-glow transition">
                <h3 className="text-xl font-serif text-[#D4AF37] mb-3">📞 Phone</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
              <div className="bg-black p-6 rounded-2xl hover-glow transition">
                <h3 className="text-xl font-serif text-[#D4AF37] mb-3">✉️ Email</h3>
                <p className="text-gray-400">reservations@royalheritage.com</p>
              </div>
            </div>
            <div className="bg-black p-8 rounded-2xl animate-right">
              <form className="space-y-5">
                <input type="text" placeholder="Your Name" className="w-full p-3 bg-zinc-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37] transition" />
                <input type="email" placeholder="Your Email" className="w-full p-3 bg-zinc-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37] transition" />
                <textarea rows={4} placeholder="Your Message" className="w-full p-3 bg-zinc-900 border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#D4AF37] transition"></textarea>
                <button className="w-full py-3 bg-[#D4AF37] text-black rounded-xl hover:bg-white transition font-semibold">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Newsletter */}
      <section className="py-16 px-6 bg-[#D4AF37]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-black">Exclusive Offers</h2>
          <p className="text-black/70 mt-3">Subscribe for special rates and luxury experiences</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <input type="email" placeholder="Your email address" className="px-6 py-3 rounded-full w-full sm:w-80 focus:outline-none" />
            <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-white hover:text-black transition">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black border-t border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">© 2024 Royal Heritage Hotel. All rights reserved.</p>
          <p className="text-gray-600 text-xs mt-2">Experience timeless elegance</p>
        </div>
      </footer>
    </div>
  );
}