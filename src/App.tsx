/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  MessageCircle, 
  Smartphone, 
  Laptop, 
  Headphones, 
  Key, 
  Clock, 
  ShieldCheck, 
  Award, 
  Users, 
  MapPin, 
  Mail, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2">
          <div className="bg-brand-red p-1.5 rounded-lg">
            <Smartphone className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            Tec<span className="text-brand-red">Doc</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`font-medium transition-colors hover:text-brand-red ${isScrolled ? 'text-brand-dark' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:7200311881" className="btn-primary py-2 px-6 text-sm">
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-brand-dark"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className={isScrolled ? 'text-brand-dark' : 'text-white'} /> : <Menu className={isScrolled ? 'text-brand-dark' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl py-6 flex flex-col items-center gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-brand-dark font-medium hover:text-brand-red"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:7200311881" className="btn-primary w-2/3 text-center">
            Call Now
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=2070" 
          alt="Repair Service" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-transparent"></div>
      </div>

      <div className="relative z-10 section-padding w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block bg-brand-red/20 text-brand-red px-4 py-1 rounded-full text-sm font-bold mb-6 backdrop-blur-sm border border-brand-red/30">
            Professional Repair Center
          </span>
          <h1 className="text-5xl md:text-7xl text-white mb-6 leading-tight">
            Expert Care for Your <span className="text-brand-red underline decoration-4 underline-offset-8">Devices</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
            Service | Sales | Accessories – Mobile | Laptop | Redeem Code. 
            Trusted local experts in Old Perungalathur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:7200311881" className="btn-primary flex items-center justify-center gap-2">
              <Phone size={20} /> Call Now
            </a>
            <a href="https://wa.me/917200311881" className="btn-secondary flex items-center justify-center gap-2">
              <MessageCircle size={20} /> WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const TrustBanner = () => {
  const items = [
    { icon: <Clock className="text-brand-red" />, text: "Quick Service" },
    { icon: <ShieldCheck className="text-brand-red" />, text: "Genuine Parts" },
    { icon: <Award className="text-brand-red" />, text: "Affordable Price" },
    { icon: <Users className="text-brand-red" />, text: "Expert Technicians" },
  ];

  return (
    <div className="bg-brand-dark py-8 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between gap-8">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3 text-white/90 font-medium">
            {item.icon}
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-brand-light">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?auto=format&fit=crop&q=80&w=1000" 
            alt="About TecDoc" 
            className="rounded-2xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-brand-red text-white p-8 rounded-2xl hidden md:block">
            <p className="text-4xl font-bold">10+</p>
            <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Years Experience</p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl mb-6">Trusted Service in <span className="text-brand-red">Old Perungalathur</span></h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            TecDoc is a trusted local mobile and laptop service center in Old Perungalathur, Chennai. We provide fast, affordable, and reliable repair services for mobiles and laptops, sell genuine accessories, and offer redeem code services like Google Play and Free Fire.
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            We are known for quick service, genuine parts, and friendly customer support. Our mission is to get your digital life back on track with minimal downtime.
          </p>
          <ul className="space-y-4 mb-8">
            {['Certified Technicians', 'Fast Turnaround Time', 'Transparent Pricing', 'Genuine Spare Parts'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-medium">
                <div className="bg-brand-red/10 p-1 rounded-full">
                  <ChevronRight size={16} className="text-brand-red" />
                </div>
                {item}
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn-primary">Learn More</a>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Mobile Repair",
      desc: "Screen replacement, battery issues, software updates, and water damage recovery.",
      icon: <Smartphone className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Laptop Repair",
      desc: "OS installation, hardware upgrades, keyboard replacement, and motherboard repair.",
      icon: <Laptop className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Accessories Sales",
      desc: "Genuine chargers, cables, earphones, premium covers, and screen protectors.",
      icon: <Headphones className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Redeem Codes",
      desc: "Instant Google Play, Free Fire, and other gaming redeem code services.",
      icon: <Key className="w-10 h-10" />,
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl mb-4">Our Professional <span className="text-brand-red">Services</span></h2>
        <p className="text-gray-600">We offer a wide range of repair and sales services to keep your devices running smoothly.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-100"
          >
            <div className="h-48 overflow-hidden relative">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-brand-dark/40 transition-colors"></div>
              <div className="absolute top-4 right-4 bg-white p-3 rounded-xl shadow-lg text-brand-red">
                {service.icon}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-xl mb-3 group-hover:text-brand-red transition-colors">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <a href="tel:7200311881" className="text-brand-red font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                Book Service <ChevronRight size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Same Day Service", desc: "Most repairs are completed within the same day to minimize your downtime." },
    { title: "Experienced Technicians", desc: "Our team consists of highly skilled experts with years of repair experience." },
    { title: "Quality Accessories", desc: "We only sell genuine and high-quality accessories that last longer." },
    { title: "Friendly Support", desc: "We believe in building relationships with our customers through honest advice." }
  ];

  return (
    <section className="section-padding bg-brand-dark text-white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl mb-8">Why Choose <span className="text-brand-red">TecDoc?</span></h2>
          <div className="grid gap-8">
            {reasons.map((reason, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="bg-brand-red w-12 h-12 rounded-full flex items-center justify-center shrink-0">
                  <span className="font-bold text-lg">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-xl mb-2">{reason.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1000" 
            alt="Technician at work" 
            className="rounded-2xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-red/10 rounded-2xl"></div>
        </div>
      </div>
    </section>
  );
};

const CTAStrip = () => {
  return (
    <div className="bg-brand-red py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div>
          <h2 className="text-3xl text-white mb-2">Ready to fix your device?</h2>
          <p className="text-white/80">Get a free quote or visit our store today!</p>
        </div>
        <a href="tel:7200311881" className="bg-white text-brand-red px-10 py-4 rounded-full font-bold text-2xl shadow-xl hover:scale-105 transition-transform">
          7200 311 881
        </a>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-brand-light">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl mb-8">Get In <span className="text-brand-red">Touch</span></h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-xl mb-2">Our Location</h3>
                <p className="text-gray-600">3, Kamaraj High Rd, Gandhi Nagar, Old Perungalathur, Tamil Nadu 600063, India</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red">
                <Phone size={28} />
              </div>
              <div>
                <h3 className="text-xl mb-2">Phone Number</h3>
                <a href="tel:7200311881" className="text-gray-600 hover:text-brand-red transition-colors">+91 7200 311 881</a>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red">
                <Mail size={28} />
              </div>
              <div>
                <h3 className="text-xl mb-2">Email Address</h3>
                <a href="mailto:tecdoc321@gmail.com" className="text-gray-600 hover:text-brand-red transition-colors">tecdoc321@gmail.com</a>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red">
                <Clock size={28} />
              </div>
              <div>
                <h3 className="text-xl mb-2">Working Hours</h3>
                <p className="text-gray-600">Open Daily: 9:00 AM – 9:00 PM</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="h-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.888888888888!2d80.09!3d12.91!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f5888888888b%3A0x8888888888888888!2s3%2C%20Kamaraj%20High%20Rd%2C%20Gandhi%20Nagar%2C%20Old%20Perungalathur%2C%20Tamil%20Nadu%20600063%2C%20India!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            title="TecDoc Location"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <a href="#" className="flex items-center gap-2 mb-6">
            <div className="bg-brand-red p-1.5 rounded-lg">
              <Smartphone className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tighter">
              Tec<span className="text-brand-red">Doc</span>
            </span>
          </a>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted local partner for all mobile and laptop repair needs in Old Perungalathur. Quality service guaranteed.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-brand-red transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-brand-red transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-brand-red transition-colors">Our Services</a></li>
            <li><a href="#contact" className="hover:text-brand-red transition-colors">Contact Us</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-brand-red transition-colors">Mobile Repair</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Laptop Repair</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Accessories</a></li>
            <li><a href="#" className="hover:text-brand-red transition-colors">Redeem Codes</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to get latest offers and tech tips.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-red"
            />
            <button className="bg-brand-red p-2 rounded-lg hover:bg-red-700 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} TecDoc Service Center. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/917200311881" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
    >
      <MessageCircle size={32} fill="currentColor" />
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBanner />
      <About />
      <Services />
      <WhyChooseUs />
      <CTAStrip />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
