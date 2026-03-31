/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Ship, 
  Anchor, 
  Globe, 
  ShieldCheck, 
  Menu, 
  X, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Linkedin,
  ChevronRight,
  Award,
  Clock,
  Users
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Fleet', href: '#fleet' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-luxury-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <Ship className="text-gold w-8 h-8" />
          <span className="text-lg font-serif font-bold tracking-widest text-luxury-white">
            PT MBAKO SAK JOSE
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm uppercase tracking-widest hover:text-gold transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 border border-gold text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-luxury-black transition-all"
          >
            Inquiry
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-luxury-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-luxury-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-serif tracking-wide"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-luxury-black/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1544203108-968532439366?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Ship" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold uppercase tracking-[0.3em] text-sm mb-4"
        >
          Excellence in Maritime Logistics
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl font-serif font-light mb-8 leading-tight"
        >
          Sailing Beyond <br /> 
          <span className="italic font-normal text-gradient-gold">Boundaries</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button className="px-10 py-4 bg-gold text-luxury-black font-semibold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-2 group">
            Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-4 border border-white/30 hover:border-white transition-all uppercase tracking-widest text-sm">
            Our Fleet
          </button>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.5em] opacity-50">Scroll</span>
        <div className="w-[1px] h-12 bg-linear-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 border-l-2 border-t-2 border-gold/30" />
          <img 
            src="https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=2069&auto=format&fit=crop" 
            alt="Temanggung Heritage" 
            className="relative z-10 w-full aspect-4/5 object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-gold p-8 z-20 hidden md:block">
            <p className="text-luxury-black font-serif text-3xl italic">Since 1995</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold uppercase tracking-widest text-sm mb-4">Our Heritage</p>
          <h2 className="text-2xl md:text-3xl font-serif mb-8">From Temanggung to the Global Horizon</h2>
          <p className="text-luxury-white/70 leading-relaxed mb-6">
            PT MBAKO SAK JOSE was founded in the heart of Temanggung with a vision to connect the Indonesian archipelago to the global market. What started as a local logistics venture has evolved into a premier shipping powerhouse, known for its precision, luxury, and unwavering commitment to safety.
          </p>
          <p className="text-luxury-white/70 leading-relaxed mb-10">
            We blend traditional values of integrity and hard work with cutting-edge maritime technology, ensuring that every cargo we carry is treated with the utmost care and professionalism.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-3xl font-serif text-gold">250+</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Vessels Managed</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-3xl font-serif text-gold">45+</span>
              <span className="text-xs uppercase tracking-widest opacity-50">Global Ports</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Global Freight",
      desc: "Comprehensive international shipping solutions connecting major global trade hubs with efficiency."
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Vessel Management",
      desc: "Professional technical and commercial management of diverse maritime assets."
    },
    {
      icon: <Anchor className="w-10 h-10" />,
      title: "Port Agency",
      desc: "Seamless port operations and agency services ensuring smooth turnaround for all vessel types."
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "Time-Critical Logistics",
      desc: "Specialized handling for urgent cargo requiring rapid deployment and constant monitoring."
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#0F0F0F]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-widest text-sm mb-4"
          >
            Our Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-serif"
          >
            Premier Maritime Solutions
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 group transition-all"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{service.title}</h3>
              <p className="text-sm text-luxury-white/60 leading-relaxed">
                {service.desc}
              </p>
              <motion.div 
                className="mt-8 flex items-center gap-2 text-gold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Learn More <ChevronRight className="w-3 h-3" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Fleet = () => {
  const ships = [
    { name: "Ocean Majesty", type: "Bulk Carrier", img: "https://images.unsplash.com/photo-1494412574743-0194852552b1?q=80&w=2070&auto=format&fit=crop" },
    { name: "Temanggung Star", type: "Container Ship", img: "https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=2069&auto=format&fit=crop" },
    { name: "Blue Horizon", type: "Oil Tanker", img: "https://images.unsplash.com/photo-1544203108-968532439366?q=80&w=2070&auto=format&fit=crop" },
  ];

  return (
    <section id="fleet" className="py-24 px-6 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p className="text-gold uppercase tracking-widest text-sm mb-4">The Fleet</p>
            <h2 className="text-2xl md:text-3xl font-serif">State-of-the-Art Vessels</h2>
          </div>
          <button className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-xs hover:text-white hover:border-white transition-all">
            View Full Fleet
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {ships.map((ship, i) => (
            <motion.div
              key={ship.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative group overflow-hidden"
            >
              <img 
                src={ship.img} 
                alt={ship.name} 
                className="w-full aspect-square object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-luxury-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <p className="text-gold text-xs uppercase tracking-widest mb-1">{ship.type}</p>
                <h3 className="text-2xl font-serif">{ship.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold uppercase tracking-widest text-sm mb-4">Get in Touch</p>
          <h2 className="text-2xl md:text-3xl font-serif mb-8">Let's Navigate Your Success</h2>
          <p className="text-luxury-white/60 mb-12 max-w-md">
            Our team of maritime experts is ready to assist you with any inquiries. Reach out to us for a personalized logistics solution.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1">Headquarters</h4>
                <p className="text-sm text-luxury-white/50">Jl. Raya Temanggung No. 123, <br />Kota Temanggung, Jawa Tengah</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1">Phone</h4>
                <p className="text-sm text-luxury-white/50">+62 293 1234 5678</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1">Email</h4>
                <p className="text-sm text-luxury-white/50">contact@mbakosakjose.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-10"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-white/50">First Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-gold outline-hidden transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-white/50">Last Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-gold outline-hidden transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxury-white/50">Email Address</label>
              <input type="email" className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-gold outline-hidden transition-all" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-luxury-white/50">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 p-3 text-sm focus:border-gold outline-hidden transition-all resize-none"></textarea>
            </div>
            <button className="w-full py-4 bg-gold text-luxury-black font-bold uppercase tracking-widest hover:bg-white transition-all">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-white/5 bg-luxury-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Ship className="text-gold w-8 h-8" />
              <span className="text-xl font-serif font-bold tracking-widest">PT MBAKO SAK JOSE</span>
            </div>
            <p className="text-sm text-luxury-white/40 max-w-sm leading-relaxed">
              Leading the maritime industry with precision and luxury. Based in Temanggung, serving the world's oceans with excellence since 1995.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-luxury-white/50">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#fleet" className="hover:text-gold transition-colors">Fleet</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6">Social</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-luxury-white/30">
            © 2026 PT MBAKO SAK JOSE. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-luxury-white/30">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Preloader = ({ onComplete }: { onComplete: () => void; key?: string }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1, ease: "easeInOut" } }}
      className="fixed inset-0 z-[100] bg-luxury-black flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <motion.div
          animate={{ 
            rotateY: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="mb-8"
        >
          <Ship className="text-gold w-20 h-20" />
        </motion.div>
        
        <div className="overflow-hidden h-12 flex items-center">
          <motion.h1
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="text-xl md:text-2xl font-serif font-bold tracking-[0.3em] text-gradient-gold"
          >
            PT MBAKO SAK JOSE
          </motion.h1>
        </div>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
          onAnimationComplete={() => onComplete()}
          className="h-[1px] bg-gold/30 mt-6 relative overflow-hidden"
        >
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gold w-1/2"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleComplete = () => {
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <Preloader key="preloader" onComplete={handleComplete} />
      ) : (
        <motion.main 
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="bg-luxury-black text-luxury-white selection:bg-gold selection:text-luxury-black"
        >
          <Navbar />
          <Hero />
          <About />
          
          {/* Stats Section */}
          <section className="py-20 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { label: "Years Experience", value: "28+", icon: <Clock /> },
                { label: "Vessels", value: "120+", icon: <Ship /> },
                { label: "Global Partners", value: "300+", icon: <Users /> },
                { label: "Awards Won", value: "15+", icon: <Award /> },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-gold mb-4 flex justify-center opacity-50">{stat.icon}</div>
                  <div className="text-2xl font-serif mb-2">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-luxury-white/40">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </section>

          <Services />
          <Fleet />
          
          {/* Testimonial / Quote Section */}
          <section className="py-32 bg-linear-to-b from-luxury-black to-[#0F0F0F] px-6">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="relative"
              >
                <span className="text-8xl font-serif text-gold/10 absolute -top-16 left-0">"</span>
                <h3 className="text-xl md:text-2xl font-serif italic leading-relaxed mb-8">
                  Reliability is the anchor of our operations. We don't just move cargo; we move trust across the oceans.
                </h3>
                <p className="text-gold uppercase tracking-[0.3em] text-xs">Sintaro Jose — CEO & Founder</p>
              </motion.div>
            </div>
          </section>

          <Contact />
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  );
}
