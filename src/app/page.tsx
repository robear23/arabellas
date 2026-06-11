/* eslint-disable react/no-unescaped-entities */
"use client"
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Phone, Mail, Heart } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-brand-navy font-bold">
          <Link href="#home" className="hover:text-brand-green transition-colors">Home</Link>
          <Link href="#about" className="hover:text-brand-green transition-colors">About</Link>
          <Link href="#services" className="hover:text-brand-green transition-colors">Services</Link>
        </div>
        
        <div className="text-3xl font-serif text-brand-navy flex flex-col items-center flex-1 md:flex-none">
          <span>Arabella's</span>
          <div className="mt-1 bg-brand-navy px-4 py-1.5 rounded-full shadow-md flex items-center justify-center">
            <span className="text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase text-brand-pink font-bold leading-none ml-[0.2em]">Balloon Boutique</span>
          </div>
        </div>

        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-brand-navy font-bold">
          <Link href="#portfolio" className="hover:text-brand-green transition-colors">Portfolio</Link>
          <Link href="#contact" className="hover:text-brand-green transition-colors">Contact</Link>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero_balloons.png" 
          alt="Beautiful pastel balloons" 
          fill
          className="object-cover object-center opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs md:text-sm uppercase tracking-[0.3em] text-brand-navy mb-4 font-bold"
        >
          Stockport & Greater Manchester
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-6xl md:text-8xl lg:text-[7rem] font-serif text-white drop-shadow-sm mb-6 leading-none"
        >
          MAKING <br /> MOMENTS POP!
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-brand-navy mb-10 max-w-2xl font-medium"
        >
          Bespoke balloon décor and elevated event styling for celebrations across Stockport and beyond.
        </motion.p>
        
        <motion.button 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-brand-green text-brand-navy px-12 py-4 rounded-full font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all"
        >
          Let's Party
        </motion.button>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden bg-brand-soft">
      {/* Decorative Blob */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute left-[-15%] top-[5%] w-[60%] h-[90%] bg-[#FADCE6] blob-shape z-0 opacity-80"
      ></motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="uppercase tracking-widest text-brand-navy font-bold text-sm">About Us</span>
              <div className="h-px bg-brand-navy w-24"></div>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-serif text-brand-navy mb-6 leading-tight">
              Crafting <span className="text-brand-pink font-script text-7xl lowercase relative top-2">bespoke</span> magic for your special days
            </h2>
            
            <p className="text-brand-navy/80 mb-8 leading-relaxed text-lg">
              Based in Stockport, Arabella's Balloon Boutique specializes in creating show-stopping balloon art for all occasions. From intimate gatherings to grand corporate events, we bring your vision to life with precision, creativity, and a touch of magic.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-green text-brand-navy px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm shadow-md"
            >
              Meet The Artist
            </motion.button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 relative"
          >
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
              <Image 
                src="/about_balloons.png" 
                alt="Balloon artist at work" 
                fill
                className="object-cover"
              />
            </div>
            {/* Green accent block */}
            <div className="absolute -bottom-6 -left-6 w-48 h-16 bg-[#51D3C5] rounded-lg z-20"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    "Balloon Garlands & Installations",
    "Columns, Towers & Statement Pieces",
    "Backdrops & Shimmer Walls",
    "Grab & Go Balloons",
    "Custom Event Styling"
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="container mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="font-script text-7xl text-brand-navy text-[#3D7198]">the</span>
          <h2 className="text-sm uppercase tracking-[0.3em] font-bold text-brand-navy mt-4">Offerings</h2>
        </motion.div>
        
        <div className="max-w-2xl mx-auto space-y-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <h3 className="text-2xl md:text-3xl font-serif text-brand-navy group-hover:text-brand-pink transition-colors">
                {service}
              </h3>
            </motion.div>
          ))}
        </div>
        
        <motion.button 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="mt-16 bg-brand-green text-brand-navy px-10 py-4 rounded-full font-bold uppercase tracking-wider text-sm shadow-md"
        >
          Services
        </motion.button>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-40 bg-[#FADCE6] relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute right-[-15%] bottom-[-30%] w-[50%] h-[120%] bg-brand-orange blob-shape-2 z-0 opacity-90"
      ></motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute left-[-15%] top-[-20%] w-[40%] h-[100%] bg-brand-orange blob-shape-2 z-0 opacity-90"
      ></motion.div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <p className="font-script text-5xl md:text-7xl text-brand-navy mb-12 leading-relaxed">
            "She was super responsive, timely, and really helpful in figuring out what would look best for our event."
          </p>
          <p className="uppercase tracking-[0.2em] text-sm font-bold text-brand-navy">
            Kelsey S.
          </p>
          
          <div className="flex justify-center gap-8 mt-16">
            <button className="text-brand-navy hover:text-white transition-colors">
              <ChevronLeft size={40} strokeWidth={1} />
            </button>
            <button className="text-brand-navy hover:text-white transition-colors">
              <ChevronRight size={40} strokeWidth={1} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12 border-b-[16px] border-[#F896AC]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center mb-20">
           <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#F896AC] text-white px-12 py-4 rounded-full font-bold uppercase tracking-wider text-sm shadow-md mb-16"
            >
              Inquire Now
            </motion.button>
            
            <div className="border border-brand-green/40 p-12 w-full max-w-6xl rounded-[2rem] flex flex-col lg:flex-row justify-between items-center gap-12 bg-white relative z-10">
              <div className="flex flex-col gap-6 text-sm font-bold text-[#4B85B2] tracking-[0.2em] uppercase text-center lg:text-left">
                <Link href="#home" className="hover:text-brand-pink transition-colors">Home</Link>
                <Link href="#about" className="hover:text-brand-pink transition-colors">About</Link>
                <Link href="#services" className="hover:text-brand-pink transition-colors">Services</Link>
                <Link href="#portfolio" className="hover:text-brand-pink transition-colors">Portfolio</Link>
                <Link href="#blog" className="hover:text-brand-pink transition-colors">Blog</Link>
                <Link href="#contact" className="hover:text-brand-pink transition-colors">Contact</Link>
              </div>
              
              <div className="flex flex-col items-center gap-8 text-[#4B85B2] text-center">
                <div className="text-4xl font-serif text-[#4B85B2]">Arabella's Balloon Boutique</div>
                <div className="flex items-center gap-2 font-medium tracking-wide">
                  <MapPin size={20} className="text-[#F896AC]" />
                  <span>409 Hempshaw Lane, Stockport, UK</span>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-6 font-medium tracking-wide">
                  <a href="tel:+441619439922" className="flex items-center gap-2 hover:text-brand-pink transition-colors"><Phone size={20} className="text-[#F896AC]"/> 0161 943 9922</a>
                  <a href="mailto:arabellasballoonboutique@outlook.com" className="flex items-center gap-2 hover:text-brand-pink transition-colors"><Mail size={20} className="text-[#F896AC]"/> Email Us</a>
                </div>
              </div>
              
              <div className="flex flex-col items-center lg:items-end gap-6">
                <a href="https://instagram.com/arabellasballoonboutique" target="_blank" rel="noreferrer">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    className="bg-brand-green text-[#4B85B2] px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs shadow-sm flex items-center gap-3"
                  >
                    <Heart size={18} />
                    Let's be friends on Instagram
                  </motion.button>
                </a>
              </div>
            </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-[#4B85B2]/60 font-bold tracking-[0.2em] uppercase">
          <p>© {new Date().getFullYear()} Arabella's</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <Link href="#" className="hover:text-brand-pink transition-colors">Terms and Conditions</Link>
            <Link href="#" className="hover:text-brand-pink transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-[#F896AC]/30 selection:text-brand-navy font-sans bg-brand-soft">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Footer />
    </main>
  );
}
