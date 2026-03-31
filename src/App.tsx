/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Palette, 
  ShoppingBag, 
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
  Users,
  Sparkles,
  History,
  CheckCircle2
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
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Koleksi', href: '#collection' },
    { name: 'Proses', href: '#process' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-batik-brown/95 backdrop-blur-md py-3 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="p-2 bg-gold/10 rounded-full">
            <Palette className="text-gold w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-serif font-bold tracking-[0.2em] text-batik-cream leading-tight">
              PT. LUTFI BATIK
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-sans">
              DOA IBU
            </span>
          </div>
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
              className="text-[11px] uppercase tracking-widest text-batik-cream/80 hover:text-gold transition-colors font-medium"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2 bg-gold text-batik-brown text-[10px] font-bold uppercase tracking-widest hover:bg-batik-cream transition-all rounded-sm"
          >
            Belanja Sekarang
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-batik-cream" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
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
            className="md:hidden bg-batik-brown border-b border-gold/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-serif tracking-widest text-batik-cream uppercase"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-3 bg-gold text-batik-brown font-bold uppercase tracking-widest text-xs">
                Belanja Sekarang
              </button>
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
        <div className="absolute inset-0 bg-batik-brown/60 z-10 batik-overlay" />
        <img 
          src="https://images.unsplash.com/photo-1584184924103-e310d9dc85fc?q=80&w=1974&auto=format&fit=crop" 
          alt="Batik Pekalongan" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl batik-pattern p-12 rounded-lg">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-6 font-bold"
        >
          Warisan Budaya Pekalongan
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-3xl md:text-5xl font-serif font-light mb-8 leading-tight text-batik-cream"
        >
          Keindahan Seni <br /> 
          <span className="italic font-normal text-gold">Batik Doa Ibu</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button className="px-10 py-3 bg-gold text-batik-brown font-bold uppercase tracking-widest text-[10px] hover:bg-batik-cream transition-all flex items-center gap-3 group rounded-sm shadow-lg">
            Lihat Koleksi <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
          </button>
          <button className="px-10 py-3 border border-gold/40 text-gold hover:border-gold hover:bg-gold/5 transition-all uppercase tracking-widest text-[10px] font-bold rounded-sm">
            Tentang Kami
          </button>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] uppercase tracking-[0.5em] text-gold/60 font-bold">Gulir</span>
        <div className="w-[1px] h-16 bg-linear-to-b from-gold to-transparent opacity-50" />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-batik-brown relative overflow-hidden">
      <div className="absolute inset-0 batik-pattern opacity-10" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-6 -left-6 w-32 h-32 border-l border-t border-gold/40" />
          <img 
            src="https://images.unsplash.com/photo-1590736962002-302324905f77?q=80&w=1974&auto=format&fit=crop" 
            alt="Batik Craftsmanship" 
            className="relative z-10 w-full aspect-[4/5] object-cover shadow-2xl rounded-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-gold p-6 z-20 hidden md:block shadow-xl">
            <p className="text-batik-brown font-serif text-xl italic font-bold">Sejak 1988</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4">Dedikasi Kami</p>
          <h2 className="text-2xl md:text-3xl font-serif mb-8 text-batik-cream leading-tight">Melestarikan Seni Batik Pekalongan yang Autentik</h2>
          <p className="text-batik-cream/70 leading-relaxed mb-6 text-sm">
            PT. LUTFI BATIK DOA IBU lahir dari kecintaan mendalam terhadap warisan budaya nusantara. Berpusat di Pekalongan, kota kreatif dunia untuk batik, kami berdedikasi untuk menghadirkan mahakarya kain yang memadukan tradisi leluhur dengan sentuhan modern yang elegan.
          </p>
          <p className="text-batik-cream/70 leading-relaxed mb-10 text-sm">
            Setiap helai kain kami adalah doa dan harapan, dikerjakan dengan ketelitian tangan para pengrajin lokal yang telah mewarisi keahlian ini selama turun-temurun. Kami percaya bahwa batik bukan sekadar pakaian, melainkan identitas dan jiwa bangsa.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-serif text-gold font-bold">1000+</span>
              <span className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Motif Eksklusif</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-2xl font-serif text-gold font-bold">50+</span>
              <span className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Pengrajin Ahli</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Collection = () => {
  const collections = [
    {
      title: "Batik Tulis Eksklusif",
      category: "Premium",
      img: "https://images.unsplash.com/photo-1584184924103-e310d9dc85fc?q=80&w=1974&auto=format&fit=crop",
      desc: "Karya seni murni dengan detail canting manual yang sangat halus."
    },
    {
      title: "Batik Cap Modern",
      category: "Kontemporer",
      img: "https://images.unsplash.com/photo-1590736962002-302324905f77?q=80&w=1974&auto=format&fit=crop",
      desc: "Perpaduan motif tradisional dengan desain modern yang chic."
    },
    {
      title: "Koleksi Sutra",
      category: "Luxury",
      img: "https://images.unsplash.com/photo-1544203108-968532439366?q=80&w=2070&auto=format&fit=crop",
      desc: "Kelembutan sutra pilihan dengan pewarnaan alami yang memukau."
    }
  ];

  return (
    <section id="collection" className="py-24 px-6 bg-[#2A1B18]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4">Koleksi Kami</p>
            <h2 className="text-2xl md:text-3xl font-serif text-batik-cream">Mahakarya Kain Pilihan</h2>
          </div>
          <button className="text-gold border-b border-gold/30 pb-1 uppercase tracking-widest text-[10px] font-bold hover:text-batik-cream hover:border-batik-cream transition-all">
            Lihat Semua Koleksi
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {collections.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group relative overflow-hidden rounded-sm"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-batik-brown via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-gold text-[9px] uppercase tracking-widest mb-2 font-bold">{item.category}</p>
                <h3 className="text-xl font-serif text-batik-cream mb-3">{item.title}</h3>
                <p className="text-[11px] text-batik-cream/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Desain Motif",
      desc: "Penciptaan motif filosofis yang unik oleh seniman batik kami."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Pencantingan",
      desc: "Proses manual menggunakan lilin malam dengan ketelitian tinggi."
    },
    {
      icon: <History className="w-8 h-8" />,
      title: "Pewarnaan Alami",
      desc: "Menggunakan bahan alam untuk warna yang tahan lama dan ramah lingkungan."
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Quality Control",
      desc: "Pengecekan detail akhir untuk memastikan kualitas premium."
    }
  ];

  return (
    <section id="process" className="py-24 px-6 bg-batik-brown relative">
      <div className="absolute inset-0 batik-pattern opacity-5" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4"
          >
            Dibalik Layar
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-serif text-batik-cream"
          >
            Proses Pembuatan Tradisional
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 rounded-full bg-gold/5 border border-gold/20 flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-batik-brown transition-all duration-500 shadow-lg">
                {step.icon}
              </div>
              <h3 className="text-lg font-serif text-batik-cream mb-4">{step.title}</h3>
              <p className="text-[11px] text-batik-cream/60 leading-relaxed max-w-[200px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-batik-brown relative">
      <div className="absolute inset-0 batik-pattern opacity-10" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4">Hubungi Kami</p>
          <h2 className="text-2xl md:text-3xl font-serif mb-8 text-batik-cream">Bawa Keindahan Batik ke Kediaman Anda</h2>
          <p className="text-batik-cream/60 mb-12 max-w-md text-sm leading-relaxed">
            Tim kami siap membantu Anda memilih motif terbaik yang sesuai dengan karakter dan kebutuhan Anda. Silakan hubungi kami untuk konsultasi atau pemesanan khusus.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-gold/5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1 text-batik-cream">Galeri Pusat</h4>
                <p className="text-[11px] text-batik-cream/50 leading-relaxed">Jl. Raya Pekalongan No. 88, <br />Pekalongan, Jawa Tengah, Indonesia</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-gold/5">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1 text-batik-cream">Telepon</h4>
                <p className="text-[11px] text-batik-cream/50">+62 285 4455 6677</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-gold/5">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg mb-1 text-batik-cream">Email</h4>
                <p className="text-[11px] text-batik-cream/50">info@lutfibatik.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#2A1B18] p-10 rounded-sm shadow-2xl border border-gold/10"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Nama Depan</label>
                <input type="text" className="w-full bg-batik-brown/50 border border-gold/20 p-3 text-xs text-batik-cream focus:border-gold outline-hidden transition-all rounded-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Nama Belakang</label>
                <input type="text" className="w-full bg-batik-brown/50 border border-gold/20 p-3 text-xs text-batik-cream focus:border-gold outline-hidden transition-all rounded-sm" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Alamat Email</label>
              <input type="email" className="w-full bg-batik-brown/50 border border-gold/20 p-3 text-xs text-batik-cream focus:border-gold outline-hidden transition-all rounded-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-batik-cream/50 font-bold">Pesan Anda</label>
              <textarea rows={4} className="w-full bg-batik-brown/50 border border-gold/20 p-3 text-xs text-batik-cream focus:border-gold outline-hidden transition-all resize-none rounded-sm"></textarea>
            </div>
            <button className="w-full py-4 bg-gold text-batik-brown font-bold uppercase tracking-widest text-[10px] hover:bg-batik-cream transition-all shadow-lg">
              Kirim Pesan
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-gold/10 bg-batik-brown relative overflow-hidden">
      <div className="absolute inset-0 batik-pattern opacity-5" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="text-gold w-8 h-8" />
              <span className="text-xl font-serif font-bold tracking-[0.2em] text-batik-cream">PT. LUTFI BATIK DOA IBU</span>
            </div>
            <p className="text-[11px] text-batik-cream/40 max-w-sm leading-relaxed">
              Mahakarya Batik Pekalongan yang memadukan tradisi, doa, dan keindahan seni dalam setiap helai kainnya. Melayani pasar nasional dan internasional dengan kualitas terbaik sejak 1988.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-batik-cream">Navigasi</h4>
            <ul className="space-y-4 text-[11px] text-batik-cream/50 uppercase tracking-widest font-bold">
              <li><a href="#home" className="hover:text-gold transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">Tentang Kami</a></li>
              <li><a href="#collection" className="hover:text-gold transition-colors">Koleksi</a></li>
              <li><a href="#process" className="hover:text-gold transition-colors">Proses</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-batik-cream">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-batik-cream hover:border-gold hover:text-gold transition-all bg-gold/5"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-batik-cream hover:border-gold hover:text-gold transition-all bg-gold/5"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-batik-cream hover:border-gold hover:text-gold transition-all bg-gold/5"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gold/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] uppercase tracking-widest text-batik-cream/30 font-bold">
            © 2026 PT. LUTFI BATIK DOA IBU. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-8 text-[9px] uppercase tracking-widest text-batik-cream/30 font-bold">
            <a href="#" className="hover:text-gold transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-gold transition-colors">Syarat & Ketentuan</a>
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
      className="fixed inset-0 z-[100] bg-batik-brown flex flex-col items-center justify-center"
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
          <Palette className="text-gold w-20 h-20" />
        </motion.div>
        
        <div className="overflow-hidden h-12 flex items-center">
          <motion.h1
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="text-xl md:text-2xl font-serif font-bold tracking-[0.3em] text-batik-cream"
          >
            PT. LUTFI BATIK DOA IBU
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
          className="bg-batik-brown text-batik-cream selection:bg-gold selection:text-batik-brown"
        >
          <Navbar />
          <Hero />
          <About />
          
          {/* Stats Section */}
          <section className="py-20 border-y border-gold/10 relative overflow-hidden">
            <div className="absolute inset-0 batik-pattern opacity-5" />
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
              {[
                { label: "Tahun Pengalaman", value: "35+", icon: <Clock /> },
                { label: "Motif Eksklusif", value: "1200+", icon: <Palette /> },
                { label: "Pelanggan Puas", value: "5000+", icon: <Users /> },
                { label: "Penghargaan", value: "12+", icon: <Award /> },
              ].map((stat, i) => (
                <motion.div 
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-gold mb-4 flex justify-center opacity-50">{stat.icon}</div>
                  <div className="text-2xl font-serif mb-2 text-batik-cream font-bold">{stat.value}</div>
                  <div className="text-[9px] uppercase tracking-widest text-batik-cream/40 font-bold">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </section>

          <Collection />
          <Process />
          
          {/* Testimonial / Quote Section */}
          <section className="py-32 bg-[#2A1B18] px-6 relative overflow-hidden">
            <div className="absolute inset-0 batik-pattern opacity-10" />
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="relative"
              >
                <span className="text-8xl font-serif text-gold/10 absolute -top-16 left-0">"</span>
                <h3 className="text-xl md:text-2xl font-serif italic leading-relaxed mb-8 text-batik-cream">
                  Batik bukan sekadar kain, ia adalah doa yang terlukis, harapan yang terajut, dan identitas yang kita banggakan.
                </h3>
                <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">H. Lutfi — Pendiri & Maestro Batik</p>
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
