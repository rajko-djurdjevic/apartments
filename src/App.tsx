import React, { useState } from 'react';
import { 
  Home as HomeIcon, 
  Sparkles, 
  Info, 
  Mail, 
  ArrowLeft, 
  MapPin, 
  Tv, 
  Wind, 
  Bed, 
  Phone, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  MessageCircle,
  ExternalLink,
  ChevronRight,
  BatteryCharging,
  Droplet,
  ShieldCheck,
  Wifi,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  APARTMENTS, 
  GALLERIES, 
  LOCATION_METRICS, 
  SERVICES_LIST, 
  generateWhatsAppLink, 
  generateEmailLink, 
  WHATSAPP_PHONE, 
  EMAIL_ADDRESS 
} from './data';
import { ActiveView, AppSection, ContactForm } from './types';
import Logo from './components/Logo';
import Slideshow from './components/Slideshow';
import FloatingActions from './components/FloatingActions';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<ActiveView>('home');
  // App-Screen Detail View (Entered sections that include animated back buttons)
  const [activeSection, setActiveSection] = useState<AppSection>(null);

  // Form State
  const [form, setForm] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    apartmentType: '2bed',
    duration: 'daily',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Helper for rendering high-fidelity animated services icons safely
  const renderServiceIcon = (name: string, className: string = "w-6 h-6") => {
    switch (name) {
      case 'BatteryCharging':
        return <BatteryCharging className={`${className} text-amber-500 animate-[bounce_3s_infinite]`} />;
      case 'Droplet':
        return <Droplet className={`${className} text-blue-500 animate-[pulse_2s_infinite]`} />;
      case 'ShieldCheck':
        return <ShieldCheck className={`${className} text-emerald-500 hover:rotate-12 transition-transform duration-300`} />;
      case 'Wifi':
        return <Wifi className={`${className} text-indigo-500 animate-[pulse_1.5s_infinite]`} />;
      case 'Sparkles':
        return <Sparkles className={`${className} text-pink-500 animate-[spin_4s_infinite]`} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    
    // Auto format the dispatch layout
    const textMessage = `Hello Tamanda Apartments! I have submitted an inquiry form:\n\n` +
      `• Name: ${form.name}\n` +
      `• Email: ${form.email}\n` +
      `• Phone: ${form.phone}\n` +
      `• Unit Preferred: ${form.apartmentType === '2bed' ? '2-Bedroom' : '3-Bedroom'}\n` +
      `• Plan: ${form.duration === 'daily' ? 'Daily' : 'Monthly'}\n` +
      `• Message: ${form.message}`;
      
    // Create direct dispatch callback timer
    setTimeout(() => {
      // Trigger instant redirect helper to WhatsApp with query
      window.open(generateWhatsAppLink(textMessage), '_blank');
      setFormSubmitted(false);
    }, 1500);
  };

  return (
    <div id="app-viewport" className="min-h-full bg-slate-50 flex flex-col justify-between selection:bg-emerald-200 selection:text-emerald-900 overflow-x-hidden relative">
      
      {/* 1. TOP MOBILE RESPONSIVE NAV BAR */}
      <header id="app-header" className="sticky top-0 bg-white/80 backdrop-blur-md z-40 border-b border-slate-100 shadow-sm transition-all duration-300 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <Logo />
          
          {/* Real-time Status Badge */}
          <div id="live-status-badge" className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-sans font-bold text-[10px] text-emerald-700 uppercase tracking-widest">
              Bookings Open
            </span>
          </div>
        </div>
      </header>

      {/* Floating Action Elements (WhatsApp + Email) */}
      <FloatingActions />

      {/* MAIN LAYOUT WRAPPER / LIMITER FOR APP FEEL */}
      <main id="app-body" className="flex-1 w-full max-w-md mx-auto bg-white shadow-md border-x border-slate-100/50 flex flex-col pb-24 relative overflow-hidden">
        
        {/* VIEW CONDITIONAL RENDERING */}
        <AnimatePresence mode="wait">
          {/* Tab Views */}
          {!activeSection && (
            <motion.div
              key={currentView}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col flex-1 p-4"
            >
              
              {/* ==================== HOMEPAGE VIEW ==================== */}
              {currentView === 'home' && (
                <div id="home-view" className="space-y-6">
                  
                  {/* Dynamic Zoom-In Curated Banner */}
                  <div className="space-y-1">
                    <Slideshow 
                      images={[
                        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
                        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
                      ]}
                      autoPlay={true}
                      zoomEffect={true}
                      overlayLabel="Tamanda Compound"
                      aspectRatio="aspect-[16/10] md:aspect-video rounded-3xl"
                    />
                    <div className="pt-2 text-center">
                      <h1 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight leading-none">
                        Refined Serviced Living
                      </h1>
                      <p className="text-xs text-slate-500 font-medium tracking-wide mt-1.5 flex items-center justify-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500 fill-current" />
                        New Avondale, Off Gardenia Road, Lusaka
                      </p>
                    </div>
                  </div>

                  {/* Core Value intro Statement */}
                  <div className="bg-slate-50/60 rounded-2xl p-4 border border-slate-100 shadow-sm">
                    <p className="text-xs leading-relaxed text-slate-600 font-medium text-center">
                      Welcome to <strong className="text-slate-900">Tamanda Apartments</strong>. 
                      Fully furnished 2 & 3 bedroom configurations available for executive, family, and corporate stays. 
                      Conveniently located within 1km of premium malls.
                    </p>
                  </div>

                  {/* APARTMENT TYPES (ENTERABLE SECTIONS WITH BACK BUTTONS) */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="font-heading font-bold text-lg text-slate-900 tracking-tight">
                        Our Apartments
                      </h2>
                      <span className="text-[10px] font-mono bg-violet-50 text-violet-600 px-2 py-0.5 rounded-full font-bold">
                        Choose Type
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {APARTMENTS.map((apt) => (
                        <div
                          key={apt.id}
                          id={`apt-card-${apt.id}`}
                          onClick={() => setActiveSection(apt.id === '2bed' ? 'apartment-2bed' : 'apartment-3bed')}
                          className="bg-white rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 group hover:-translate-y-0.5"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img 
                              src={apt.images[0]} 
                              alt={apt.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                            {/* Premium floating ribbon */}
                            <div className="absolute top-3 right-3 bg-emerald-500 text-white font-bold text-[10px] tracking-widest px-3 py-1 rounded-full shadow-md uppercase">
                              {apt.availability}
                            </div>
                            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/75 to-transparent p-4 flex items-end justify-between">
                              <div>
                                <p className="text-[10px] font-mono font-bold text-amber-400 tracking-widest uppercase">
                                  {apt.bedrooms} Bedrooms
                                </p>
                                <h3 className="text-sm font-heading font-bold text-white tracking-wide">
                                  {apt.id === '2bed' ? 'Elegant Residence' : 'Corporate Prestige'}
                                </h3>
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-white/70 font-sans leading-none uppercase tracking-wider">Starting Rate</p>
                                <p className="text-sm font-mono font-extrabold text-white mt-0.5">K{apt.priceDaily.toLocaleString()}<span className="text-[10px] font-normal text-white/90">/day</span></p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-3.5 flex items-center justify-between bg-slate-50/50">
                            <p className="text-[11px] text-slate-500 font-medium truncate max-w-[260px]">
                              {apt.keyBullet}
                            </p>
                            <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold tracking-wide group-hover:translate-x-1 transition-transform">
                              Enter <ChevronRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PRIVATE CURATED AREAS (ENTERABLE HOVER SHOWCASES) */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <h2 className="font-heading font-bold text-lg text-slate-900 tracking-tight">
                        Curated Spaces Gallery
                      </h2>
                      <span className="text-[10px] font-mono bg-amber-50 text-amber-600 px-2.5 py-0.5 rounded-full font-bold">
                        Interactive
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {GALLERIES.map((gal) => (
                        <div
                          key={gal.id}
                          onClick={() => setActiveSection(gal.id)}
                          className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden text-center cursor-pointer hover:shadow-md hover:border-slate-300/60 transition-all duration-300 group"
                        >
                          <div className="relative aspect-[4/5] bg-slate-150 overflow-hidden">
                            <img
                              src={gal.images[0]}
                              alt={gal.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            {/* Inner tint overlay */}
                            <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors" />
                            
                            {/* Number counter bullet */}
                            <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-md bg-black/55 backdrop-blur-sm border border-white/10 flex items-center justify-center font-mono text-[9px] text-white font-extrabold">
                              4P
                            </div>
                          </div>
                          <div className="p-1 px-1.5">
                            <p className="font-heading font-bold text-[10.5px] tracking-tight text-slate-800 truncate">
                              {gal.id === 'living-comfort' ? 'Comfort Living' : gal.id === 'kitchen-gallery' ? 'Kitchen Setup' : 'Garden Patio'}
                            </p>
                            <p className="text-[8px] font-bold text-emerald-600 tracking-widest uppercase">Tap Enter</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* REALISTIC DISTANCES/METRICS (NOT OBSURD STUFF) */}
                  <div className="bg-slate-900 rounded-3xl p-5 text-white space-y-4 shadow-xl border border-slate-800">
                    <div className="space-y-1">
                      <p className="text-[10px] font-mono text-amber-400 font-extrabold tracking-widest uppercase">
                        Vibe & Location Metrics
                      </p>
                      <h3 className="font-heading font-bold text-lg text-white leading-tight">
                        Perfect Lusaka Suburb Connection
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Conveniently situated offset Gardenia Road in New Avondale.
                      </p>
                    </div>

                    <div className="space-y-3 pt-1">
                      {LOCATION_METRICS.map((metric, i) => (
                        <div key={i} className="flex gap-3.5 bg-slate-850/50 p-3 rounded-2xl border border-slate-850/40">
                          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 shrink-0">
                            {metric.name.includes('Mall') && <HomeIcon className="w-4 h-4 text-emerald-400" />}
                            {metric.name.includes('KK') && <PaperPlane />}
                            {metric.name.includes('Gym') && <DumbbellIcon />}
                            {metric.name.includes('Grandaddy') && <UtensilsIcon />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-heading font-semibold text-xs text-white">
                                {metric.name}
                              </h4>
                              <span className="font-mono text-[10px] text-emerald-400 font-bold rounded bg-emerald-950/50 px-1.5">
                                {metric.distance}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-normal mt-0.5">
                              {metric.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* FAST CALL / ENQUIRIES SHORTCUT */}
                  <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider">Instant Chat</p>
                      <p className="text-xs font-semibold text-slate-800 mt-0.5">Ready for booking questions?</p>
                    </div>
                    <a 
                      href={generateWhatsAppLink('Hello! I would like to check availability at Tamanda Apartments.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3.5 py-1.8 rounded-xl flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" /> WhatsApp
                    </a>
                  </div>

                </div>
              )}

              {/* ==================== SERVICES VIEW ==================== */}
              {currentView === 'services' && (
                <div id="services-view" className="space-y-6">
                  <div className="text-center space-y-1 py-1">
                    <span className="text-[10px] font-mono text-emerald-600 font-extrabold tracking-widest bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                      Premium Standout Features
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight pt-1">
                      Amenities & Essentials
                    </h2>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Carefully engineered backup systems and support standard in both apartments.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {SERVICES_LIST.map((service, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white p-4 rounded-2xl border border-slate-150 shadow-sm flex gap-4 hover:border-slate-300 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 shadow-inner border border-slate-100">
                          {renderServiceIcon(service.icon, "w-6 h-6")}
                        </div>
                        <div className="space-y-0.5">
                          <h3 className="font-heading font-bold text-sm text-slate-900">
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-500 leading-normal">
                            {service.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Summary Metric Counter banner */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-150 flex justify-around text-center">
                    <div className="space-y-0.5">
                      <p className="font-mono text-lg font-black text-slate-900 leading-none">24/7</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">CCTV & Gate Watch</p>
                    </div>
                    <div className="w-px bg-slate-200" />
                    <div className="space-y-0.5">
                      <p className="font-mono text-lg font-black text-slate-900 leading-none">5,000L</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Water Reserve</p>
                    </div>
                    <div className="w-px bg-slate-200" />
                    <div className="space-y-0.5">
                      <p className="font-mono text-lg font-black text-slate-900 leading-none">Silent</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Solar Inverter</p>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================== ABOUT US VIEW ==================== */}
              {currentView === 'about' && (
                <div id="about-view" className="space-y-5">
                  <div className="text-center space-y-1 py-1">
                    <span className="text-[10px] font-mono text-amber-600 font-extrabold tracking-widest bg-amber-50 px-2.5 py-1 rounded-full uppercase">
                      Lusaka Premium Stay
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight pt-1">
                      About Tamanda
                    </h2>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden aspect-video shadow-md">
                    <img 
                      src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1000" 
                      alt="Tamanda Property Layout" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-transparent bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                      <p className="text-white text-xs font-semibold leading-relaxed">
                        Comfort, maximum security, and unparalleled convenience.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 text-xs leading-relaxed text-slate-650">
                    <p>
                      <strong className="text-slate-950 font-bold">Tamanda Apartments</strong> offers two elegant fully furnished residential suites situated in New Avondale, custom-designed to bring corporate professionals or private travelers the perfect balance between independence and elite local housing support.
                    </p>
                    <p>
                      Crafted from premium local fittings and designed to beat common water and electricity blackouts, both flats feature automatic private gate entry mechanisms, around-the-clock security watch guards, and a dedicated caretaker and housekeeping crew at your complete call.
                    </p>
                    <p>
                      Our primary objective is making your stay in Lusaka absolute. Whether booking for a single weekend corporate stay or signing multi-month leasehold, Tamanda ensures you never compromise on serenity, luxury, or standard daily support.
                    </p>
                  </div>

                  <div className="bg-slate-100/50 rounded-2xl p-4 space-y-3 border border-slate-200/50">
                    <h3 className="font-heading font-bold text-xs text-slate-800 tracking-wider uppercase">
                      Property Guidelines:
                    </h3>
                    <ul className="space-y-2 text-xs">
                      <li className="flex gap-2 text-slate-650">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Smoking restricted to outdoor gardens & yards.</span>
                      </li>
                      <li className="flex gap-2 text-slate-650">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>High-volume evening gatherings must acquire prior clearance.</span>
                      </li>
                      <li className="flex gap-2 text-slate-650">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Corporate invoices and tax receipts generated instantly on stay confirmation.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}

              {/* ==================== CONTACT US VIEW ==================== */}
              {currentView === 'contact' && (
                <div id="contact-view" className="space-y-6">
                  <div className="text-center space-y-1 py-1">
                    <span className="text-[10px] font-mono text-emerald-600 font-extrabold tracking-widest bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                      Reservation Hub
                    </span>
                    <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight pt-1">
                      Book Your Stay
                    </h2>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Fill the secure inquiry form below to initiate an instant pricing quote.
                    </p>
                  </div>

                  {/* Secure React Client Booking Form */}
                  <form onSubmit={handleContactSubmit} className="space-y-4 bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                        Full Name
                      </label>
                      <input 
                        type="text"
                        required
                        placeholder="John Banda"
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                        className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                          Email Address
                        </label>
                        <input 
                          type="email"
                          required
                          placeholder="client@mail.com"
                          value={form.email}
                          onChange={(e) => setForm({...form, email: e.target.value})}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                          WhatsApp / Phone
                        </label>
                        <input 
                          type="tel"
                          required
                          placeholder="+260..."
                          value={form.phone}
                          onChange={(e) => setForm({...form, phone: e.target.value})}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                          Apartment Preference
                        </label>
                        <select 
                          value={form.apartmentType}
                          onChange={(e) => setForm({...form, apartmentType: e.target.value})}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                        >
                          <option value="2bed">Furnished 2-Bedroom</option>
                          <option value="3bed">Furnished 3-Bedroom</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                          Est. Duration Goal
                        </label>
                        <select 
                          value={form.duration}
                          onChange={(e) => setForm({...form, duration: e.target.value})}
                          className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                        >
                          <option value="daily">Daily Stay rates</option>
                          <option value="monthly">Monthly Stay rates</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider block">
                        Special stay requests
                      </label>
                      <textarea 
                        rows={3}
                        placeholder="Expected arrival hour, check-in date details or airport pickup..."
                        value={form.message}
                        onChange={(e) => setForm({...form, message: e.target.value})}
                        className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/50 focus:bg-white focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formSubmitted}
                      className={`w-full rounded-xl py-3 text-xs font-bold font-sans flex items-center justify-center gap-2 transition-transform active:scale-98 text-white ${
                        formSubmitted ? 'bg-emerald-600 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 cursor-pointer'
                      }`}
                    >
                      {formSubmitted ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Dispatching Inquiry to WhatsApp...</span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-4 h-4 fill-current text-white" />
                          <span>Dispatch WhatsApp Request</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Direct details directory */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 space-y-3">
                    <h3 className="font-heading font-extrabold text-[11px] text-slate-700 uppercase tracking-wider">
                      Immediate Enquiries Directory
                    </h3>
                    
                    <div className="space-y-2.5 text-xs">
                      <a href={`tel:${WHATSAPP_PHONE}`} className="flex items-center gap-2.5 text-slate-700 hover:text-emerald-600 transition-colors">
                        <Phone className="w-4 h-4 text-emerald-500" />
                        <span>+260 770 552 284 (Call / WhatsApp)</span>
                      </a>
                      
                      <a href={`mailto:${EMAIL_ADDRESS}`} className="flex items-center gap-2.5 text-slate-700 hover:text-emerald-600 transition-colors">
                        <Mail className="w-4 h-4 text-emerald-500" />
                        <span>{EMAIL_ADDRESS}</span>
                      </a>

                      <div className="flex items-start gap-2.5 text-slate-700 pt-1">
                        <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Tamanda Apartments, New Avondale (off Gardenia Road), Lusaka, Zambia</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>

        {/* =======================================================
            APP-SCREEN EXCLUSIVE SLIDESHOW DETAILED SHEETS 
            (Enters with beautiful Full-Screen layout & BACK-BUTTONS)
            ======================================================= */}
        <AnimatePresence>
          {activeSection && (
            <motion.div
              id="fullscreen-screen-detail"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute inset-0 bg-white z-20 overflow-y-auto no-scrollbar flex flex-col p-4 space-y-5"
            >
              {/* Back Button and Section Head */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <button
                  id="section-back-btn"
                  onClick={() => setActiveSection(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full cursor-pointer transition-transform active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4 text-slate-700" />
                  <span>Back to Home</span>
                </button>
                <div className="text-right">
                  <span className="text-[9px] font-mono bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded font-extrabold uppercase tracking-widest">
                    Tamanda App view
                  </span>
                </div>
              </div>

              {/* 1. APARTMENT DETAILS PRESET */}
              {(activeSection === 'apartment-2bed' || activeSection === 'apartment-3bed') && (() => {
                const is2Bed = activeSection === 'apartment-2bed';
                const apt = APARTMENTS[is2Bed ? 0 : 1];
                
                // Prefilled WhatsApp text templates
                const whatsappDailyUrl = generateWhatsAppLink(`Hello! I would like to book the fully furnished ${apt.bedrooms}-Bedroom Apartment for daily stay at rate K${apt.priceDaily.toLocaleString()}/day. Please confirm availability.`);
                const whatsappMonthlyUrl = generateWhatsAppLink(`Hello! I would like to book the fully furnished ${apt.bedrooms}-Bedroom Apartment for a monthly leasehold at rate K${apt.priceMonthly.toLocaleString()}/month. Please confirm availability.`);

                return (
                  <div className="space-y-5">
                    {/* 4-Image Slideshow */}
                    <div className="space-y-1">
                      <Slideshow 
                        images={apt.images}
                        autoPlay={true}
                        zoomEffect={true}
                        aspectRatio="aspect-[4/3] rounded-3xl"
                        overlayLabel={`${apt.bedrooms} Bedrooms Showcase`}
                      />
                      <p className="text-[10px] text-zinc-400 font-mono text-center pt-1 italic">
                        Automatic + swipe manual 4-photographs slide show
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <h2 className="font-heading font-extrabold text-2xl text-slate-900 tracking-tight">
                        {apt.name}
                      </h2>
                      <div className="flex gap-2 items-center">
                        <span className="bg-emerald-500 font-sans font-bold text-[10px] text-white px-2.5 py-0.5 rounded uppercase tracking-wider">
                          {apt.availability}
                        </span>
                        <span className="bg-slate-150 text-slate-700 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                          Spacious Layout
                        </span>
                      </div>
                    </div>

                    {/* Book Buttons Daily vs Monthly (Hardcoded green requested) */}
                    <div className="bg-slate-50 p-4 rounded-3xl border border-slate-200/50 space-y-3.5">
                      <div className="text-center">
                        <p className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">Select rate plan to book on WhatsApp</p>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-2.5">
                        {/* Daily Stay Button */}
                        <a
                          id="book-daily-btn"
                          href={whatsappDailyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-black text-xs min-h-[46px] rounded-2xl flex items-center justify-between px-4 shadow-sm hover:shadow-md active:scale-[0.99] transition-transform cursor-pointer"
                        >
                          <span className="tracking-wide uppercase text-[10px] font-bold text-emerald-100">Daily Stay</span>
                          <span className="font-extrabold text-white text-sm">K{apt.priceDaily.toLocaleString()} / Day</span>
                          <span className="bg-white/20 px-2 py-0.5 rounded text-[10.5px] tracking-wide uppercase font-bold">Book Now</span>
                        </a>

                        {/* Monthly Lease Button */}
                        <a
                          id="book-monthly-btn"
                          href={whatsappMonthlyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full text-center bg-teal-600 hover:bg-teal-700 text-white font-sans font-black text-xs min-h-[46px] rounded-2xl flex items-center justify-between px-4 shadow-sm hover:shadow-md active:scale-[0.99] transition-transform cursor-pointer"
                        >
                          <span className="tracking-wide uppercase text-[10px] font-bold text-teal-100">Monthly Plan</span>
                          <span className="font-extrabold text-white text-sm">K{apt.priceMonthly.toLocaleString()} / Month</span>
                          <span className="bg-white/20 px-2 py-0.5 rounded text-[10.5px] tracking-wide uppercase font-bold">Book Lease</span>
                        </a>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading font-extrabold text-sm text-slate-950">
                        Apartment Description
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        {apt.description}
                      </p>
                    </div>

                    {/* Standard Detailed Amenities List */}
                    <div className="space-y-3 bg-slate-50/50 p-4 border border-zinc-100 rounded-3xl">
                      <h3 className="font-heading font-extrabold text-xs text-slate-900 uppercase tracking-widest">
                        Selected Amenity Details
                      </h3>
                      
                      <div className="grid grid-cols-1 gap-2">
                        {apt.amenities.map((amenity, i) => (
                          <div key={i} className="flex gap-2.5 items-start text-xs text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="font-medium leading-tight">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Simple Bottom Return back trigger */}
                    <button
                      onClick={() => setActiveSection(null)}
                      className="w-full text-center py-3 rounded-2xl bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs"
                    >
                      ← Keep Looking At Options
                    </button>
                  </div>
                );
              })()}

              {/* 2. GALLERY DETAILS SHOWCASE */}
              {(activeSection === 'living-comfort' || activeSection === 'kitchen-gallery' || activeSection === 'outdoor-gallery') && (() => {
                const gSec = GALLERIES.find(g => g.id === activeSection);
                if (!gSec) return null;

                return (
                  <div className="space-y-5">
                    
                    {/* 4-Image Slideshow */}
                    <div className="space-y-1">
                      <Slideshow 
                        images={gSec.images}
                        autoPlay={true}
                        zoomEffect={true}
                        aspectRatio="aspect-[4/3] rounded-3xl"
                        overlayLabel={`${gSec.title} Portfolio`}
                      />
                      <p className="text-[10px] text-zinc-400 font-mono text-center pt-1 italic">
                        Automatic + manual slide show (including Play/Pause navigation)
                      </p>
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-heading font-extrabold text-xl text-slate-900 tracking-tight">
                        {gSec.title}
                      </h2>
                      <p className="text-[11px] text-emerald-600 font-bold uppercase tracking-wider font-mono">
                        Included in 2 & 3 Bedroom Flats
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {gSec.description}
                    </p>

                    <div className="bg-slate-50 p-4 border border-slate-100 rounded-3xl space-y-3">
                      <h4 className="font-heading font-bold text-xs text-slate-900 uppercase tracking-widest">
                        Highlighted Features:
                      </h4>
                      <div className="space-y-2">
                        {gSec.features.map((feature, i) => (
                          <div key={i} className="flex gap-2.5 text-xs text-slate-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-505 shrink-0 mt-1.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveSection(null)}
                      className="w-full py-3 text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl"
                    >
                      ← Close Gallery View
                    </button>
                  </div>
                );
              })()}

            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* 2. APP BOTTOM NAVIGATION BAR */}
      <nav id="app-bottom-nav" className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200/80 z-30 shadow-2xl py-2 px-1">
        <div className="max-w-md mx-auto flex items-center justify-around">
          
          {/* Home Nav Tab */}
          <button
            id="tab-home"
            onClick={() => {
              setActiveSection(null);
              setCurrentView('home');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 relative uppercase font-bold text-[9px] tracking-widest ${
              currentView === 'home' && !activeSection ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <HomeIcon className="w-5 h-5 stroke-[2]" />
            <span>Home</span>
            {currentView === 'home' && !activeSection && (
              <motion.div layoutId="activeNavIndicator" className="absolute bottom-[-6px] w-5 h-0.8 rounded-full bg-emerald-500" />
            )}
          </button>

          {/* Services Nav Tab */}
          <button
            id="tab-services"
            onClick={() => {
              setActiveSection(null);
              setCurrentView('services');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 relative uppercase font-bold text-[9px] tracking-widest ${
              currentView === 'services' && !activeSection ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Sparkles className="w-5 h-5 stroke-[2]" />
            <span>Services</span>
            {currentView === 'services' && !activeSection && (
              <motion.div layoutId="activeNavIndicator" className="absolute bottom-[-6px] w-5 h-0.8 rounded-full bg-emerald-505" />
            )}
          </button>

          {/* About Nav Tab */}
          <button
            id="tab-about"
            onClick={() => {
              setActiveSection(null);
              setCurrentView('about');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 relative uppercase font-bold text-[9px] tracking-widest ${
              currentView === 'about' && !activeSection ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Info className="w-5 h-5 stroke-[2]" />
            <span>About</span>
            {currentView === 'about' && !activeSection && (
              <motion.div layoutId="activeNavIndicator" className="absolute bottom-[-6px] w-5 h-0.8 rounded-full bg-emerald-500" />
            )}
          </button>

          {/* Contact Nav Tab */}
          <button
            id="tab-contact"
            onClick={() => {
              setActiveSection(null);
              setCurrentView('contact');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all duration-300 relative uppercase font-bold text-[9px] tracking-widest ${
              currentView === 'contact' && !activeSection ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Mail className="w-5 h-5 stroke-[2]" />
            <span>Contact</span>
            {currentView === 'contact' && !activeSection && (
              <motion.div layoutId="activeNavIndicator" className="absolute bottom-[-6px] w-5 h-0.8 rounded-full bg-emerald-500" />
            )}
          </button>

        </div>
      </nav>

    </div>
  );
}

// Compact Sub-components for customized vector design matching location metrics and services with no external dependencies
function PaperPlane() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send text-emerald-400">
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </svg>
  );
}

function DumbbellIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dumbbell text-emerald-400">
      <path d="m6.5 6.5 11 11" />
      <path d="m21 21-1-1" />
      <path d="m3 3 1 1" />
      <path d="m18 22 4-4" />
      <path d="m2 6 4-4" />
      <path d="m3 10 7-7" />
      <path d="m14 21 7-7" />
      <path d="M6.5 12.5 12.5 6.5" />
      <path d="m11.5 17.5 6-6" />
    </svg>
  );
}

function UtensilsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils text-emerald-400">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2v0a5 5 0 0 0-5 5v3c0 1.1.9 2 2 2h3Zm0 0v8" />
    </svg>
  );
}
