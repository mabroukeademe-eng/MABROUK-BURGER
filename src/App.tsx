import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, Star, Phone, Calendar, Clock, Users, ChevronRight, Instagram, Facebook } from 'lucide-react';

// --- Components ---

const Navbar = () => {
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
    { name: 'Menu', href: '#menu' },
    { name: 'About', href: '#about' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-charcoal/95 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-heading text-gold flex items-center gap-2">
          IN MABROUK <span className="text-3xl">🍔</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-semibold uppercase tracking-widest hover:text-gold transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#order" className="bg-cta-red hover:bg-red-700 text-white font-heading px-6 py-2 rounded-md transition-transform hover:scale-105">
            Order Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-charcoal border-b border-white/10 p-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-heading tracking-widest"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#order"
              className="bg-cta-red text-white font-heading text-center py-3 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Order Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-radial-glow overflow-hidden">
      <div className="container mx-auto px-6 text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-heading mb-6 leading-tight"
        >
          THE BURGER THAT <br /> <span className="text-gold text-glow">HITS DIFFERENT</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-sans"
        >
          Handcrafted smash burgers, loaded fries & killer sauces — made fresh, every time.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#menu" className="bg-gold hover:bg-[#e49b20] text-charcoal font-heading px-10 py-4 text-xl rounded-md transition-all hover:scale-105">
            See Our Menu
          </a>
          <a href="#order" className="border-2 border-white/30 hover:border-white text-white font-heading px-10 py-4 text-xl rounded-md transition-all hover:scale-105">
            Reserve a Table
          </a>
        </motion.div>
      </div>
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: 'Burgers Sold Daily', value: '500+' },
    { label: 'Customer Rating', value: '4.9★' },
    { label: 'Fresh Ingredients', value: '100%' },
  ];

  return (
    <section className="py-12 bg-charcoal border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 p-8 rounded-xl text-center border border-white/10"
            >
              <div className="text-4xl font-heading text-gold mb-2">{stat.value}</div>
              <div className="text-sm uppercase tracking-widest text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Burgers', 'Sides', 'Drinks', 'Combos'];
  const menuItems = [
    { id: 1, category: 'Burgers', name: 'The Classic Mabrouk', desc: 'Smash patty, cheddar, secret sauce', price: 12, icon: '🍔' },
    { id: 2, category: 'Burgers', name: 'Double Trouble', desc: 'Double patty, double cheese, jalapeños', price: 16, icon: '🔥' },
    { id: 3, category: 'Burgers', name: 'Crispy Chicken Crunch', desc: 'Fried chicken, coleslaw, pickles', price: 14, icon: '🍗' },
    { id: 4, category: 'Burgers', name: 'Veggie Supreme', desc: 'Plant patty, avocado, grilled veggies', price: 13, icon: '🥑' },
    { id: 5, category: 'Sides', name: 'Loaded Fries', desc: 'Fries, cheese sauce, crispy onions', price: 7, icon: '🍟' },
    { id: 6, category: 'Sides', name: 'Onion Rings', desc: 'Golden battered rings', price: 5, icon: '🧅' },
    { id: 7, category: 'Combos', name: 'Mabrouk Special Combo', desc: 'Burger + fries + drink', price: 19, icon: '✨' },
    { id: 8, category: 'Drinks', name: 'Fresh Lemonade', desc: 'Homemade mint lemonade', price: 4, icon: '🍋' },
  ];

  const filteredItems = filter === 'All' ? menuItems : menuItems.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-24 bg-[#121212]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl mb-4">OUR MENU</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-8"></div>

          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-heading tracking-widest transition-all ${filter === cat ? 'bg-gold text-charcoal' : 'bg-white/5 text-white hover:bg-white/10'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-charcoal border border-white/10 rounded-2xl overflow-hidden group hover:border-gold/50 transition-colors"
              >
                <div className="h-48 bg-white/5 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl">{item.name}</h3>
                    <span className="text-gold font-heading">{item.price} TND</span>
                  </div>
                  <p className="text-white/60 text-sm mb-6 font-sans">{item.desc}</p>
                  <button className="w-full py-3 border border-gold text-gold hover:bg-gold hover:text-charcoal font-heading transition-all rounded-lg uppercase tracking-widest text-sm">
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl mb-8">BORN IN TUNISIA, <br /> <span className="text-gold">BUILT FOR FLAVOR</span></h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8 font-sans">
              In Mabrouk Burgers started with one goal — to bring the real smash burger experience to Tunisia. Every patty is hand-pressed to order, every sauce is made in-house, and every bite is built to be remembered.
            </p>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-charcoal">
                <Star size={24} fill="currentColor" />
              </div>
              <div>
                <h4 className="text-gold">Premium Quality Guarantee</h4>
                <p className="text-sm text-white/50">Only the freshest local ingredients</p>
              </div>
            </div>
          </motion.div>

          {/* CSS Burger Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative flex flex-col items-center gap-1"
          >
            {/* Top Bun */}
            <div className="w-64 h-16 bg-[#D97706] rounded-t-full shadow-[inset_0_-4px_0_rgba(0,0,0,0.2)]"></div>
            {/* Lettuce */}
            <div className="w-72 h-4 bg-[#65A30D] rounded-full mx-auto -mt-2 z-10"></div>
            {/* Tomato */}
            <div className="w-68 h-3 bg-[#DC2626] rounded-full mx-auto z-10"></div>
            {/* Cheese */}
            <div className="w-70 h-3 bg-[#FBBF24] skew-x-[-10deg] mx-auto z-10"></div>
            {/* Patty */}
            <div className="w-72 h-8 bg-[#451A03] rounded-2xl mx-auto shadow-[inset_0_-2px_0_rgba(0,0,0,0.5)]"></div>
            {/* Bottom Bun */}
            <div className="w-64 h-10 bg-[#D97706] rounded-b-xl shadow-[inset_0_4px_0_rgba(0,0,0,0.2)]"></div>

            {/* Glowing background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/10 rounded-full blur-[60px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const photos = [
    { label: 'Smash Patty', color: 'from-orange-600 to-red-800' },
    { label: 'Loaded Fries', color: 'from-yellow-500 to-orange-700' },
    { label: 'Golden Bun', color: 'from-amber-400 to-amber-700' },
    { label: 'Fresh Veggies', color: 'from-green-600 to-emerald-800' },
    { label: 'Secret Sauce', color: 'from-red-500 to-rose-800' },
    { label: 'Grill Master', color: 'from-stone-700 to-black' },
  ];

  return (
    <section id="gallery" className="py-24 bg-[#121212]">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl text-center mb-16">STRAIGHT FROM THE GRILL</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
            >
              <div className={`w-full h-full bg-gradient-to-br ${photo.color}`}></div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                <div className="text-gold mb-2">
                  <Star fill="currentColor" size={32} />
                </div>
                <h4 className="text-xl font-heading text-center">{photo.label}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Youssef M.', quote: 'Best burger I\'ve ever had in Tunis. Period.', rating: 5 },
    { name: 'Amira B.', quote: 'The sauce alone is worth coming back for every day.', rating: 5 },
    { name: 'Karim T.', quote: 'Finally a place that takes burgers seriously. 10/10.', rating: 5 },
  ];

  return (
    <section className="py-24 bg-charcoal overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl text-center mb-16">WHAT THE PEOPLE SAY</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 rounded-2xl border border-white/10 relative"
            >
              <div className="flex text-gold mb-4 gap-1">
                {[...Array(rev.rating)].map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-lg italic mb-6 text-white/80 font-sans">"{rev.quote}"</p>
              <h4 className="text-gold tracking-widest">— {rev.name}</h4>
              <div className="absolute top-2 right-4 text-white/5 text-8xl font-heading">"</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReservationSection = () => {
  return (
    <section id="order" className="py-24 bg-gold relative overflow-hidden">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <h2 className="text-6xl text-charcoal mb-6">READY TO ORDER?</h2>
          <p className="text-charcoal/80 text-xl mb-10 font-sans">
            Dine in, takeaway, or delivery — we've got you covered. Best burger in Tunis is just a click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-charcoal text-white font-heading px-8 py-4 rounded-lg flex items-center justify-center gap-2 text-xl hover:scale-105 transition-transform">
              <Phone size={20} /> Call to Order
            </button>
            <button className="bg-cta-red text-white font-heading px-8 py-4 rounded-lg flex items-center justify-center gap-2 text-xl hover:scale-105 transition-transform">
              Reserve a Table
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-charcoal p-8 rounded-3xl shadow-2xl"
        >
          <h3 className="text-3xl text-gold mb-8 text-center">BOOK A TABLE</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-xs uppercase text-white/50 tracking-widest ml-1">Full Name</label>
              <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs uppercase text-white/50 tracking-widest ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input type="tel" placeholder="21 000 000" className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-white/50 tracking-widest ml-1">Party Size</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors font-sans appearance-none">
                    <option>2 People</option>
                    <option>4 People</option>
                    <option>6 People</option>
                    <option>8+ People</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs uppercase text-white/50 tracking-widest ml-1">Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input type="date" className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-white/50 tracking-widest ml-1">Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                  <input type="time" className="w-full bg-white/5 border border-white/10 rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:border-gold transition-colors font-sans" />
                </div>
              </div>
            </div>
            <button className="w-full bg-gold text-charcoal font-heading py-4 rounded-lg text-xl mt-6 hover:scale-[1.02] active:scale-95 transition-transform uppercase tracking-widest">
              Confirm Reservation
            </button>
          </form>
        </motion.div>
      </div>

      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-charcoal/5 skew-x-[-15deg] translate-x-1/2 pointer-events-none"></div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal pt-24 pb-8 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-1">
            <a href="#" className="text-3xl font-heading text-gold flex items-center gap-2 mb-6">
              IN MABROUK 🍔
            </a>
            <p className="text-white/50 leading-relaxed font-sans mb-8">
              The Burger That Hits Different. <br />
              Handcrafted in Tunisia, made for the world.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gold/10 hover:bg-gold transition-colors flex items-center justify-center text-gold hover:text-charcoal border border-gold/20">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gold/10 hover:bg-gold transition-colors flex items-center justify-center text-gold hover:text-charcoal border border-gold/20">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gold/10 hover:bg-gold transition-colors flex items-center justify-center text-gold hover:text-charcoal border border-gold/20">
                <div className="font-bold text-sm">TT</div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg text-gold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-sans">
              <li><a href="#menu" className="hover:text-gold transition-colors">Menu</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Our Story</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#order" className="hover:text-gold transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg text-gold mb-8">Opening Hours</h4>
            <ul className="space-y-4 text-white/60 font-sans">
              <li className="flex justify-between">
                <span>Mon – Sat</span>
                <span className="text-white">12:00 – 00:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">14:00 – 23:00</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg text-gold mb-8">Contact Info</h4>
            <ul className="space-y-4 text-white/60 font-sans">
              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-1 text-gold" />
                <span>+216 21 212 212</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 text-gold">📍</div>
                <span>123 Burger St, <br /> Les Berges du Lac, Tunis</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 text-gold">✉️</div>
                <span>hello@inmabrouk.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:row gap-4 justify-between items-center text-sm text-white/30 font-sans">
          <p>© 2025 In Mabrouk Burgers. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal selection:bg-gold selection:text-charcoal scroll-smooth">
      <Navbar />
      <Hero />
      <Stats />
      <Menu />
      <About />
      <Gallery />
      <Testimonials />
      <ReservationSection />
      <Footer />
    </div>
  );
}
