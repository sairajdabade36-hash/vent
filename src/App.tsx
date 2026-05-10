import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MapPin, Phone, Mail, ChevronRight, Star, Coffee, Wifi, Car, Utensils, GlassWater } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Accommodation', href: '#accommodation' },
    { name: 'Dining', href: '#dining' },
    { name: 'Banquet & Spa', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Venkat <span className="text-brand-default">Presidency</span>
            </a>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-default ${
                  isScrolled ? 'text-gray-700' : 'text-gray-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className={`px-6 py-2.5 rounded-sm text-sm font-medium transition-all ${
                isScrolled 
                  ? 'bg-brand-default text-white hover:bg-brand-dark' 
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              Book Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-gray-900' : 'text-white'}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-gray-900 hover:text-brand-default hover:bg-gray-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-3 bg-brand-default text-white font-medium rounded-sm"
                >
                  Book Reservation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full">
        {/* Changed image placeholder */}
        <div className="absolute inset-0 bg-gray-900/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1542314831-c6a4d1409e1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Hotel Exterior"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-1 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-5 h-5 text-brand-default fill-brand-default" />
            ))}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            A Symphony of <br className="hidden md:block"/> Luxury and Comfort
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Experience world-class hospitality in the heart of Navi Mumbai. Your perfect getaway for business and leisure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#accommodation"
              className="px-8 py-4 bg-brand-default hover:bg-brand-dark text-white font-medium rounded-sm transition-colors uppercase tracking-wider text-sm"
            >
              Explore Rooms
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent border border-white text-white hover:bg-white hover:text-gray-900 font-medium rounded-sm transition-colors uppercase tracking-wider text-sm"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-light rounded-2xl transform -rotate-3 -z-10" />
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Hotel Reception"
                className="w-full aspect-[4/5] object-cover rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 shadow-xl rounded-xl hidden md:block max-w-xs">
                <p className="font-serif text-2xl text-brand-default mb-2">15+ Years</p>
                <p className="text-sm text-gray-600">Of delivering exceptional hospitality experiences</p>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="lg:pl-8">
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Welcome To</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Hotel Venkat Presidency</h2>
            <div className="space-y-4 text-gray-600 mb-8 leading-relaxed">
              <p>
                Set against the vibrant backdrop of Navi Mumbai, Hotel Venkat Presidency stands as a beacon of unmatched luxury and refined hospitality. Designed for both the modern business traveler and the leisure seeker, we redefine the art of fine living.
              </p>
              <p>
                Our meticulously appointed rooms, state-of-the-art banqueting spaces, soothing spa, and culinary excellence come together to create unforgettable moments. Step into a world where every detail is tailored around your comfort.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-dark">
                  <Wifi className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">High-Speed Wi-Fi</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-dark">
                  <Coffee className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">Complimentary Breakfast</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-dark">
                  <Car className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">Valet Parking</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-dark">
                  <Utensils className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm">24/7 Room Service</span>
              </div>
            </div>
            
            <a href="#accommodation" className="inline-flex items-center text-brand-default font-medium hover:text-brand-dark group">
              View Our Rooms
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

const rooms = [
  {
    name: "Executive Room",
    description: "Perfect for the solo traveler or business professional, offering a blend of comfort and productivity.",
    price: "From ₹3,500 / night",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Queen Bed", "City View", "Work Desk"]
  },
  {
    name: "Deluxe Room",
    description: "Spacious and elegant, designed for ultimate relaxation with plush amenities and beautiful decor.",
    price: "From ₹4,800 / night",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["King Bed", "Lounge Area", "Premium Bath"]
  },
  {
    name: "Presidency Suite",
    description: "Our signature offering. Expansive layouts, panoramic views, and unmatched luxury for VIP guests.",
    price: "From ₹8,500 / night",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    features: ["Master Bedroom", "Living Room", "Jacuzzi"]
  }
];

function Accommodation() {
  return (
    <section id="accommodation" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <FadeIn>
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Accommodation</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Rest & Rejuvenate</h2>
            <p className="text-gray-600">
              Each room is a sanctuary of peace, thoughtfully designed with warm aesthetics, modern technology, and premium linens to ensure a restful stay.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <FadeIn key={room.name} delay={index * 0.2}>
              <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm text-sm font-medium">
                    {room.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-3">{room.name}</h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                    {room.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {room.features.map(feat => (
                      <li key={feat} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-default mr-3" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="block w-full text-center py-3 border border-gray-200 rounded-sm hover:bg-brand-default hover:text-white hover:border-brand-default transition-colors text-sm uppercase tracking-wider font-medium">
                    Book Room
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facilities() {
  return (
    <section id="facilities" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dining */}
        <div id="dining" className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <FadeIn className="order-2 lg:order-1 lg:pr-12">
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Fine Dining</h4>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Exquisite Culinary Journeys</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our multi-cuisine restaurant offers a tantalizing array of flavors crafted by expert chefs. Whether you crave authentic Indian delicacies, continental classics, or oriental delights, every meal is a celebration of taste.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-700"><Utensils className="w-5 h-5 text-brand-default mr-3"/> Multi-Cuisine Restaurant</li>
              <li className="flex items-center text-gray-700"><Coffee className="w-5 h-5 text-brand-default mr-3"/> 24-Hour Coffee Shop</li>
              <li className="flex items-center text-gray-700"><GlassWater className="w-5 h-5 text-brand-default mr-3"/> Intimate Lounge Bar</li>
            </ul>
          </FadeIn>
          <FadeIn delay={0.2} className="order-1 lg:order-2">
            <div className="aspect-square relative rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Restaurant interior" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
        </div>

        {/* Banquet */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <FadeIn>
            <div className="aspect-square relative rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Banquet Hall" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="lg:pl-12">
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Events & Celebrations</h4>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Grand Banquet Halls</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              From fairy-tale weddings to large corporate conferences, our sweeping banquet halls provide the perfect canvas for your events. Equipped with modern AV technology and serviced by our dedicated event managing team.
            </p>
            <a href="#contact" className="inline-flex items-center px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 rounded-sm transition-colors uppercase tracking-wider text-sm font-medium">
              Inquire for Events
            </a>
          </FadeIn>
        </div>

        {/* Spa */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn className="order-2 lg:order-1 lg:pr-12">
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Wellness & Spa</h4>
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">A Sanctuary for Senses</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Leave the hustle of the city behind and enter a realm of utter tranquility. Our professional therapists offer holistic treatments blending ancient therapies with modern wellness techniques.
            </p>
            <a href="#contact" className="inline-flex items-center px-6 py-3 border-2 border-brand-default text-brand-default hover:bg-brand-default hover:text-white rounded-sm transition-colors uppercase tracking-wider text-sm font-medium">
              Book a Session
            </a>
          </FadeIn>
          <FadeIn delay={0.2} className="order-1 lg:order-2">
            <div className="aspect-square relative rounded-2xl overflow-hidden">
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Spa Treatment" className="w-full h-full object-cover" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1551882547-ff40c0d13c4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Hotel room detail
    "https://images.unsplash.com/photo-1592229505726-ca1117d9af0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Food plate
    "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Lounge
    "https://images.unsplash.com/photo-1583416750470-965b2707b355?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Architecture window
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Lobby area
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", // Relaxing
  ];

  return (
    <section id="gallery" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <FadeIn>
            <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Gallery</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Moments Captured</h2>
          </FadeIn>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="relative aspect-square overflow-hidden rounded-lg group">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img src={src} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-50 rounded-3xl p-8 md:p-16 shadow-sm border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeIn>
              <h4 className="text-brand-default font-semibold tracking-wider uppercase text-sm mb-3">Contact Us</h4>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="bg-white p-3 rounded-full shadow-sm mr-4 text-brand-default">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 mb-1">Our Location</h5>
                    <p className="text-gray-600 text-sm">
                      Plot No 5, Sector 15<br/>
                      CBD Belapur, Navi Mumbai<br/>
                      Maharashtra 400614, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-white p-3 rounded-full shadow-sm mr-4 text-brand-default">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 mb-1">Call Us</h5>
                    <p className="text-gray-600 text-sm">+91 022 1234 5678</p>
                    <p className="text-gray-600 text-sm">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-white p-3 rounded-full shadow-sm mr-4 text-brand-default">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 mb-1">Email Us</h5>
                    <p className="text-gray-600 text-sm">info@venkatpresidency.com</p>
                    <p className="text-gray-600 text-sm">reservations@venkatpresidency.com</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <form className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">Send an Inquiry</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-default/50 transition-shadow" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input type="email" id="email" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-default/50 transition-shadow" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select id="subject" className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-default/50 transition-shadow bg-white">
                    <option>Room Reservation</option>
                    <option>Banquet Hall Enquiry</option>
                    <option>Restaurant Table Booking</option>
                    <option>Spa Appointment</option>
                    <option>General Support</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-default/50 transition-shadow" placeholder="How can we help you?"></textarea>
                </div>
                <button type="button" className="w-full py-4 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-sm transition-colors uppercase tracking-wider text-sm">
                  Send Message
                </button>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <a href="#home" className="font-serif text-2xl font-bold tracking-tight text-white mb-4 block">
            Venkat <span className="text-brand-default">Presidency</span>
          </a>
          <p className="max-w-sm mb-6 text-sm leading-relaxed">
            Experience premium hospitality in Navi Mumbai. Our priority is your comfort and satisfaction through unparalleled service and luxury amenities.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#about" className="hover:text-brand-default transition-colors">About Us</a></li>
            <li><a href="#accommodation" className="hover:text-brand-default transition-colors">Rooms & Suites</a></li>
            <li><a href="#dining" className="hover:text-brand-default transition-colors">Restaurants</a></li>
            <li><a href="#facilities" className="hover:text-brand-default transition-colors">Banquet & Spa</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-brand-default transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-brand-default transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-default transition-colors">Cancellation Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center">
        <p>&copy; {new Date().getFullYear()} Hotel Venkat Presidency. All Rights Reserved. Designed & Developed by Xtreem Group.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-default/30 selection:text-brand-dark">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Accommodation />
        <Facilities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
