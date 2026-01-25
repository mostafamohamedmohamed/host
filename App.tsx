
import React, { useState, useEffect, useMemo, createContext, useContext, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, Code, Search, Share2, ShoppingCart, LifeBuoy, Globe, Phone, 
  MessageSquare, Github, Linkedin, Figma, Check, ChevronRight, ChevronLeft, 
  Menu, X, ExternalLink, ArrowRight, ShieldCheck, Zap, Database, Lock, 
  User, LayoutDashboard, Ticket, Receipt, LogOut, ChevronDown, Activity,
  Globe2, MousePointer2, CreditCard
} from 'lucide-react';
import { translations, Language } from './translations';

// --- Context & State Management ---
interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations.en;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | null>(null);

const useLang = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLang must be used within LanguageProvider");
  return context;
};

// --- Custom UI Components ---

const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className={`glass p-8 rounded-[2rem] transition-all duration-500 hover:border-[#00D4FF]/40 border-white/5 ${className}`}
  >
    {children}
  </motion.div>
);

const SectionHeading: React.FC<{ title: string; subtitle: string; centered?: boolean }> = ({ title, subtitle, centered = true }) => {
  const { dir } = useLang();
  return (
    <div className={`mb-20 ${centered ? 'text-center' : dir === 'rtl' ? 'text-right' : 'text-left'}`}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight"
      >
        {title.split(' ').map((word, i) => (
          <span key={i} className={i % 2 === 0 ? "text-white" : "neon-text"}>{word} </span>
        ))}
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-zinc-400 max-w-3xl mx-auto text-xl font-medium"
      >
        {subtitle}
      </motion.p>
    </div>
  );
};

// --- Navbar ---
const Navbar = ({ onOpenClient }: { onOpenClient: () => void }) => {
  const { lang, setLang, t, dir } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');

  const navLinks = [
    { name: t.navHome, href: "#home" },
    { name: t.navPlans, href: "#plans" },
    { name: t.navPortfolio, href: "#portfolio" },
    { name: t.navKB, href: "#kb" },
    { name: t.navContact, href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 px-6 py-4 flex items-center justify-between ${scrolled ? 'glass border-b border-white/10' : 'bg-transparent'}`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#00D4FF] rounded-xl flex items-center justify-center neon-glow">
          <Server className="text-zinc-950" size={24} />
        </div>
        <span className="text-2xl font-black tracking-tighter hidden lg:block">HOST<span className="neon-text">IX</span></span>
      </div>

      <div className="hidden lg:flex items-center gap-8 font-bold text-sm uppercase tracking-widest">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="text-zinc-400 hover:text-[#00D4FF] transition-colors">{link.name}</a>
        ))}
        <button onClick={onOpenClient} className="flex items-center gap-2 bg-[#00D4FF] text-zinc-950 px-6 py-2.5 rounded-xl hover:scale-105 transition-all font-black">
          <User size={18} />
          <span>{t.navClient}</span>
        </button>
        <button onClick={toggleLang} className="p-2.5 glass rounded-xl text-[#00D4FF] hover:bg-white/5 transition-all">
          <Globe size={20} />
        </button>
      </div>

      <div className="lg:hidden flex items-center gap-4">
        <button onClick={onOpenClient} className="p-2 bg-[#00D4FF] rounded-lg text-zinc-950">
          <User size={20} />
        </button>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: dir === 'rtl' ? -300 : 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir === 'rtl' ? -300 : 300 }}
            className={`fixed top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} w-4/5 h-screen bg-zinc-950/98 backdrop-blur-2xl z-[110] flex flex-col p-12 gap-8 shadow-2xl`}
          >
             <button onClick={() => setIsOpen(false)} className="self-end p-2 mb-8"><X size={32} /></button>
             {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-3xl font-black hover:text-[#00D4FF]">{link.name}</a>
            ))}
            <button onClick={() => { setIsOpen(false); toggleLang(); }} className="flex items-center gap-4 text-2xl font-bold py-4 border-t border-white/5">
              <Globe size={24} className="text-[#00D4FF]" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Hero & Domain Search ---
const Hero = () => {
  const { t } = useLang();
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[#09090b]">
        {/* Replicating the Server Video Background vibe with a high-quality coding/server image & mesh */}
        <img 
          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=2000" 
          alt="Server Background" 
          className="w-full h-full object-cover opacity-15 grayscale scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        <div className="absolute inset-0 digital-mesh opacity-20" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/20 text-[#00D4FF] text-sm font-black tracking-widest uppercase mb-10 shadow-[0_0_20px_rgba(0,212,255,0.1)]">
            <Zap size={18} fill="currentColor" />
            Empowering Your Business with Hostix
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-10 leading-[1.05] tracking-tight">
            {t.heroTitle.split(' ').map((w, i) => (
              <span key={i} className={i > 2 ? 'neon-text' : 'text-white'}>{w} </span>
            ))}
          </h1>
          <p className="text-xl md:text-3xl text-zinc-400 mb-14 font-medium max-w-4xl mx-auto leading-relaxed">
            {t.heroSubtitle}
          </p>
          
          <div className="max-w-4xl mx-auto glass p-3 rounded-[2.5rem] flex flex-col md:flex-row gap-4 border-white/10 shadow-3xl mb-14 group">
            <div className="flex-grow flex items-center gap-4 px-8 py-4">
              <Search className="text-[#00D4FF] group-focus-within:scale-110 transition-transform" size={24} />
              <input 
                type="text" 
                placeholder={t.heroSearchPlaceholder}
                className="w-full bg-transparent border-none outline-none text-xl text-white font-bold placeholder:text-zinc-600"
              />
            </div>
            <button className="bg-[#00D4FF] text-zinc-950 font-black px-14 py-5 rounded-[1.5rem] hover:scale-105 transition-all text-xl shadow-2xl shadow-[#00D4FF]/30 active:scale-95">
              {t.heroCTA_Order}
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-x-16 gap-y-6 opacity-40 grayscale brightness-200">
             <div className="flex items-center gap-3 font-bold"><Globe2 size={20} /> Worldwide CDN</div>
             <div className="flex items-center gap-3 font-bold"><ShieldCheck size={20} /> DDoS Protected</div>
             <div className="flex items-center gap-3 font-bold"><Check size={20} /> Free Migration</div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 15, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20"
      >
        <span className="text-[10px] uppercase tracking-widest font-black">Scroll</span>
        <div className="w-5 h-9 border-2 border-white rounded-full flex justify-center p-1">
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-1 h-1.5 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

// --- Features Grid (6 Icons) ---
const FeaturesGrid = () => {
  const { t } = useLang();
  const features = [
    { icon: <Zap />, title: t.featUptime, desc: "Powered by Tier-IV datacenters ensuring your business is always online and accessible." },
    { icon: <Database />, title: t.featSSD, desc: "NVMe Enterprise storage with RAID 10 configuration for unmatched I/O performance." },
    { icon: <LifeBuoy />, title: t.featSupport, desc: "Our specialized support engineers in Egypt and Gulf are available 24/7." },
    { icon: <Lock />, title: t.featSSL, desc: "Automatic Let's Encrypt SSL issuance for all your domains and subdomains." },
    { icon: <Activity />, title: t.featBackup, desc: "Daily off-site backups with JetBackup ensuring your data is never at risk." },
    { icon: <CreditCard />, title: t.featMoneyBack, desc: "Risk-free trial. If you aren't satisfied within 30 days, we'll refund you." }
  ];

  return (
    <section className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {features.map((f, i) => (
          <GlassCard key={i} className="group hover:bg-[#00D4FF]/5 transition-colors">
            <div className="w-20 h-20 rounded-3xl bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] mb-10 group-hover:rotate-12 group-hover:scale-110 transition-all">
              {React.cloneElement(f.icon as React.ReactElement<any>, { size: 40 })}
            </div>
            <h3 className="text-3xl font-black mb-4">{f.title}</h3>
            <p className="text-zinc-500 font-bold text-lg leading-relaxed">{f.desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
};

// --- Pricing Section (Shared/VPS/Dedicated) ---
const HostingPlans = () => {
  const { t } = useLang();
  const [billing, setBilling] = useState<'mo' | 'yr'>('mo');
  
  const plans = [
    { name: t.planStarter, price: 4.99, desc: "Perfect for personal blogs", features: ["1 Website", "10GB SSD", "10 Email Accounts", "Free SSL", "Standard Support"] },
    { name: t.planPro, price: 14.99, desc: "Best for growing businesses", features: ["5 Websites", "50GB NVMe", "Unlimited Email", "Free Domain", "Daily Backup", "Priority Support"], hot: true },
    { name: t.planEnterprise, price: 49.99, desc: "Enterprise scale power", features: ["Unlimited Sites", "200GB NVMe", "Dedicated IP", "Free WHM/cPanel", "Account Manager", "VIP Support"] }
  ];

  return (
    <section id="plans" className="py-32 px-6 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title={t.plansTitle} subtitle={t.plansSubtitle} />
        
        {/* Billing Toggle */}
        <div className="flex justify-center mb-16">
          <div className="bg-white/5 p-1.5 rounded-2xl flex border border-white/5">
            <button onClick={() => setBilling('mo')} className={`px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all ${billing === 'mo' ? 'bg-[#00D4FF] text-zinc-950' : 'text-zinc-500'}`}>Monthly</button>
            <button onClick={() => setBilling('yr')} className={`px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all ${billing === 'yr' ? 'bg-[#00D4FF] text-zinc-950' : 'text-zinc-500'}`}>Yearly (20% Off)</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {plans.map((p, i) => (
            <div key={i} className="card-3d-container">
              <div className={`p-12 rounded-[3.5rem] relative flex flex-col card-3d h-full ${p.hot ? 'bg-zinc-900 border-2 border-[#00D4FF] shadow-[0_0_60px_rgba(0,212,255,0.15)]' : 'glass border-white/5'}`}>
                {p.hot && <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#00D4FF] text-zinc-950 px-8 py-2.5 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-xl">Recommended</div>}
                <h3 className="text-2xl font-black mb-2 text-zinc-300 uppercase tracking-widest">{p.name}</h3>
                <p className="text-zinc-500 font-bold mb-10">{p.desc}</p>
                <div className="flex items-baseline gap-2 mb-12">
                  <span className="text-6xl font-black text-white">${billing === 'yr' ? (p.price * 0.8).toFixed(2) : p.price}</span>
                  <span className="text-zinc-600 font-bold text-lg">/{billing === 'mo' ? 'mo' : 'yr'}</span>
                </div>
                <ul className="space-y-6 mb-14 flex-grow">
                  {p.features.map((f, fi) => (
                    <li key={fi} className="flex items-center gap-4 text-zinc-300 font-bold">
                      <div className="p-1.5 rounded-full bg-[#00D4FF]/20 text-[#00D4FF] shadow-inner"><Check size={18} /></div>
                      {f}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-6 rounded-[1.8rem] font-black text-xl transition-all ${p.hot ? 'bg-[#00D4FF] text-zinc-950 shadow-2xl shadow-[#00D4FF]/30 hover:scale-105 active:scale-95' : 'bg-white/5 hover:bg-white/10 text-white'}`}>
                  {t.heroCTA_Order}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Portfolio Carousel ---
const PortfolioCarousel = () => {
  const { t, dir } = useLang();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const projects = [
    { name: "Midnight Rider", type: "Motorcycle React App", tech: "React, Firebase, Tailwind", img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80" },
    { name: "EstateVerse", type: "Real Estate Flutter", tech: "Flutter, Google Maps", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" },
    { name: "The Forge", type: "Fitness Landing", tech: "GSAP, Framer Motion", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80" },
    { name: "AI Chatbot", type: "Enterprise Assistant", tech: "Gemini AI, Python", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" },
    { name: "GlobalTrend", type: "B2B E-commerce", tech: "Next.js, Stripe", img: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80" },
    { name: "Analytics Pro", type: "SEO Dashboard", tech: "D3.js, React", img: "https://images.unsplash.com/photo-1551288049-bbda48658a7d?w=800&q=80" },
  ];

  const scroll = (direction: 'l' | 'r') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const move = direction === 'l' ? -clientWidth / 2 : clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollLeft + move, behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <SectionHeading title={t.portfolioTitle} subtitle={t.portfolioSubtitle} centered={false} />
          <div className="flex gap-4 pb-4">
            <button onClick={() => scroll('l')} className="w-16 h-16 rounded-full glass flex items-center justify-center hover:bg-[#00D4FF] hover:text-zinc-950 transition-all border-white/5"><ChevronLeft size={32} /></button>
            <button onClick={() => scroll('r')} className="w-16 h-16 rounded-full glass flex items-center justify-center hover:bg-[#00D4FF] hover:text-zinc-950 transition-all border-white/5"><ChevronRight size={32} /></button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-10 pb-16 no-scrollbar snap-x cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="flex-shrink-0 w-[320px] md:w-[500px] snap-start relative group rounded-[3rem] overflow-hidden aspect-[16/10] border border-white/5 shadow-3xl"
            >
              <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end">
                <span className="text-[#00D4FF] font-black text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
                  <div className="w-8 h-1 bg-[#00D4FF]" /> {p.type}
                </span>
                <h4 className="text-3xl font-black mb-2 text-white">{p.name}</h4>
                <p className="text-zinc-400 mb-8 font-bold">{p.tech}</p>
                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transform translate-y-6 group-hover:translate-y-0 transition-all duration-500">
                  <button className="flex-1 bg-white text-zinc-950 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-[#00D4FF] transition-colors">
                    {t.liveDemo} <ExternalLink size={18} />
                  </button>
                  <button className="flex-1 glass text-white py-4 rounded-2xl font-black text-sm hover:bg-white/10 transition-colors">
                    {t.viewCase}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Why Choose Us (Counters) ---
const WhyChooseUs = () => {
  const { t } = useLang();
  return (
    <section className="py-32 px-6 bg-zinc-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <SectionHeading title={t.aboutTitle} subtitle="" centered={false} />
          <p className="text-2xl text-zinc-400 font-medium leading-relaxed mb-14">{t.aboutText}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="p-12 glass rounded-[2.5rem] border-[#00D4FF]/20 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity"><Activity size={80} /></div>
               <p className="text-7xl font-black neon-text mb-4">10K+</p>
               <p className="text-xl font-black text-white uppercase tracking-widest">{t.statSites}</p>
            </div>
            <div className="p-12 glass rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity"><Zap size={80} /></div>
               <p className="text-7xl font-black text-white mb-4">99.9%</p>
               <p className="text-xl font-black text-zinc-400 uppercase tracking-widest">{t.statUptime}</p>
            </div>
          </div>
        </motion.div>
        
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }}
            className="rounded-[4rem] overflow-hidden border-2 border-[#00D4FF]/20 shadow-[0_0_80px_rgba(0,212,255,0.1)] relative z-10"
          >
             <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=1200" alt="Hostix Datacenter" className="w-full h-[650px] object-cover" />
             <div className="absolute inset-0 bg-[#00D4FF]/10 mix-blend-overlay" />
          </motion.div>
          <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-[#00D4FF] rounded-full blur-[180px] opacity-10" />
        </div>
      </div>
    </section>
  );
};

// --- Knowledgebase Accordion (10 Items Mocked) ---
const Knowledgebase = () => {
  const { t, lang } = useLang();
  const [active, setActive] = useState<number | null>(0);
  
  const faqs = [
    { q: lang === 'ar' ? "كيف يمكنني تفعيل الاستضافة؟" : "How do I activate my hosting?", a: "Hosting is activated instantly after payment confirmation. You'll receive cPanel details via email." },
    { q: lang === 'ar' ? "هل توفرون نقل مجاني؟" : "Do you offer free migration?", a: "Yes, our team handles all website migrations for free when you sign up for any yearly plan." },
    { q: lang === 'ar' ? "ما هو cPanel؟" : "What is cPanel?", a: "It's the industry-leading control panel that allows you to manage emails, files, and databases easily." },
    { q: lang === 'ar' ? "كيف يمكنني ترقية خطتي؟" : "How can I upgrade my plan?", a: "Upgrades are seamless. Go to Client Area > Services > Upgrade. No data loss guaranteed." },
    { q: lang === 'ar' ? "هل تدعمون Node.js؟" : "Do you support Node.js?", a: "Yes, all our VPS and Dedicated plans fully support Node.js, Python, and Ruby environments." },
    { q: lang === 'ar' ? "ما هو ضمان التشغيل؟" : "What is your Uptime Guarantee?", a: "We guarantee 99.99% uptime. If we fall below that, we provide account credit as compensation." },
    { q: lang === 'ar' ? "هل توفرون نسخ احتياطي؟" : "Do you provide backups?", a: "Automated daily backups are included in Pro and Enterprise plans via JetBackup." },
    { q: lang === 'ar' ? "كيف يمكنني استرداد أموالي؟" : "How do I request a refund?", a: "Contact our billing department within 30 days of purchase for a full refund if unsatisfied." },
    { q: lang === 'ar' ? "هل الدعم متاح بالعربي؟" : "Is support available in Arabic?", a: "نعم، فريقنا يتحدث العربية بطلاقة ومتاح على مدار الساعة لدعم عملائنا في المنطقة." },
    { q: lang === 'ar' ? "ما هي طرق الدفع المتاحة؟" : "What payment methods do you accept?", a: "We accept Visa, Mastercard, Fawry (Egypt), and localized banking transfers in KSA/UAE." }
  ];

  return (
    <section id="kb" className="py-32 px-6 bg-zinc-950">
      <div className="max-w-5xl mx-auto">
        <SectionHeading title={t.kbTitle} subtitle={t.kbSubtitle} />
        <div className="space-y-6">
          {faqs.map((f, i) => (
            <div key={i} className={`glass overflow-hidden rounded-3xl transition-all duration-300 border ${active === i ? 'border-[#00D4FF]/40 shadow-2xl' : 'border-white/5'}`}>
              <button 
                onClick={() => setActive(active === i ? null : i)}
                className="w-full p-10 flex items-center justify-between text-left rtl:text-right hover:bg-white/5 transition-colors"
              >
                <span className="text-2xl font-black text-white">{f.q}</span>
                <ChevronDown size={32} className={`transition-transform duration-500 ${active === i ? 'rotate-180 text-[#00D4FF]' : 'text-zinc-600'}`} />
              </button>
              <AnimatePresence>
                {active === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    className="px-10 pb-10"
                  >
                    <p className="text-xl text-zinc-400 font-bold leading-relaxed border-t border-white/5 pt-8">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Client Area (Mock Login & Dashboard) ---
const ClientAreaModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { t, lang } = useLang();
  const [isLogged, setIsLogged] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setIsLogged(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/95 backdrop-blur-2xl"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 50 }}
            className="relative w-full max-w-6xl h-[85vh] glass rounded-[4rem] overflow-hidden border-white/10 flex flex-col md:flex-row shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          >
            {/* Sidebar */}
            <div className="w-full md:w-80 bg-white/5 border-r border-white/5 p-10 flex flex-col gap-6">
               <div className="flex items-center gap-4 mb-12">
                 <div className="w-14 h-14 bg-[#00D4FF] rounded-2xl flex items-center justify-center shadow-xl shadow-[#00D4FF]/20">
                    <User size={30} className="text-zinc-950" />
                 </div>
                 <span className="font-black text-2xl tracking-tighter">CLIENT<span className="text-[#00D4FF]">PRO</span></span>
               </div>
               {isLogged ? (
                 <>
                   <button className="flex items-center gap-4 p-5 bg-[#00D4FF] text-zinc-950 rounded-2xl font-black shadow-lg"><LayoutDashboard size={22} /> {t.clientDashboard}</button>
                   <button className="flex items-center gap-4 p-5 hover:bg-white/10 rounded-2xl font-black text-zinc-400 transition-all"><Ticket size={22} /> {t.clientTickets}</button>
                   <button className="flex items-center gap-4 p-5 hover:bg-white/10 rounded-2xl font-black text-zinc-400 transition-all"><Receipt size={22} /> {t.clientInvoices}</button>
                   <div className="mt-auto">
                     <button onClick={() => setIsLogged(false)} className="flex items-center gap-4 p-5 text-red-500 hover:bg-red-500/10 w-full rounded-2xl font-black transition-all"><LogOut size={22} /> {t.clientLogout}</button>
                   </div>
                 </>
               ) : (
                 <div className="flex flex-col gap-4 text-zinc-500 font-bold">
                    <p className="text-sm uppercase tracking-widest text-[#00D4FF]">Secure Access</p>
                    <p className="leading-relaxed">Please authenticate to manage your cloud infrastructure and billing.</p>
                 </div>
               )}
            </div>

            {/* Content Area */}
            <div className="flex-grow p-12 overflow-y-auto">
               {!isLogged ? (
                 <div className="max-w-md mx-auto py-20">
                   <h2 className="text-5xl font-black mb-6">{t.clientLogin}</h2>
                   <p className="text-zinc-400 mb-12 font-bold text-lg">Enter your Hostix account details below.</p>
                   <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-600 px-2">Account Email</label>
                        <input type="text" placeholder={t.clientUserPlaceholder} className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#00D4FF] font-bold text-lg transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-widest text-zinc-600 px-2">Password</label>
                        <input type="password" placeholder={t.clientPassPlaceholder} className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#00D4FF] font-bold text-lg transition-all" />
                      </div>
                      <button 
                        onClick={handleLogin} 
                        disabled={loading}
                        className="w-full py-6 bg-[#00D4FF] text-zinc-950 font-black rounded-[1.5rem] shadow-2xl shadow-[#00D4FF]/20 text-xl uppercase tracking-[0.2em] active:scale-95 transition-all flex items-center justify-center gap-4"
                      >
                        {loading ? <Activity className="animate-spin" /> : t.clientLoginBtn}
                      </button>
                   </div>
                 </div>
               ) : (
                 <div className="space-y-14">
                   <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                     <div>
                       <h2 className="text-5xl font-black mb-2">Welcome Back, <span className="neon-text">Hassan</span></h2>
                       <p className="text-zinc-500 font-bold">Your services are performing optimally.</p>
                     </div>
                     <div className="flex gap-4">
                       <div className="px-8 py-4 bg-green-500/10 text-green-500 rounded-3xl font-black text-sm flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                         5 Services Active
                       </div>
                       <div className="px-8 py-4 bg-zinc-800 text-zinc-400 rounded-3xl font-black text-sm">
                         Cairo, Egypt Node
                       </div>
                     </div>
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      <div className="glass p-10 rounded-[3rem] border-white/5 shadow-xl">
                        <h3 className="text-xl font-black mb-8 uppercase tracking-widest flex items-center gap-4 text-[#00D4FF]"><Activity size={24} /> {t.clientStats}</h3>
                        <div className="space-y-8">
                          <div>
                            <div className="flex justify-between font-black mb-3"><span>CPU Load</span> <span className="text-green-400">12.5%</span></div>
                            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-green-500 w-[12.5%] transition-all duration-1000" /></div>
                          </div>
                          <div>
                            <div className="flex justify-between font-black mb-3"><span>NVMe Disk</span> <span className="text-blue-400">45GB / 100GB</span></div>
                            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-blue-500 w-[45%] transition-all duration-1000" /></div>
                          </div>
                          <div>
                            <div className="flex justify-between font-black mb-3"><span>Bandwidth</span> <span className="text-purple-400">2.4 TB / 10 TB</span></div>
                            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden shadow-inner"><div className="h-full bg-purple-500 w-[24%] transition-all duration-1000" /></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="lg:col-span-2 glass p-10 rounded-[3rem] border-white/5 shadow-xl">
                         <h3 className="text-xl font-black mb-8 uppercase tracking-widest flex items-center gap-4 text-[#00D4FF]"><Receipt size={24} /> {t.clientInvoices}</h3>
                         <div className="space-y-4">
                            {[
                              { id: "INV-26042", date: "24 Feb 2026", amt: "$14.99", status: "Paid", color: "green" },
                              { id: "INV-25110", date: "15 Jan 2026", amt: "$49.00", status: "Overdue", color: "red" },
                              { id: "INV-24890", date: "02 Dec 2025", amt: "$9.99", status: "Paid", color: "green" }
                            ].map((inv, idx) => (
                              <div key={idx} className="flex justify-between items-center p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-all">
                                 <div>
                                    <p className="font-black text-xl mb-1">{inv.id}</p>
                                    <p className="text-sm text-zinc-500 font-bold uppercase tracking-widest">{inv.date}</p>
                                 </div>
                                 <div className="text-right">
                                    <p className="text-2xl font-black mb-1">{inv.amt}</p>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${inv.color === 'green' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>{inv.status}</span>
                                 </div>
                              </div>
                            ))}
                         </div>
                      </div>
                   </div>
                 </div>
               )}
            </div>
            <button onClick={onClose} className="absolute top-10 right-10 text-white/40 hover:text-white transition-colors"><X size={40} /></button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- Footer ---
const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="py-32 px-6 border-t border-white/5 bg-zinc-950">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-20">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-[#00D4FF] rounded-3xl flex items-center justify-center shadow-3xl shadow-[#00D4FF]/20">
            <Server className="text-zinc-950" size={40} />
          </div>
          <span className="text-5xl font-black tracking-tighter uppercase">HOST<span className="neon-text">IX</span></span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-16 gap-y-8 text-xl font-black uppercase tracking-[0.3em] text-zinc-600">
          <a href="#home" className="hover:text-[#00D4FF] transition-colors">{t.navHome}</a>
          <a href="#plans" className="hover:text-[#00D4FF] transition-colors">{t.navPlans}</a>
          <a href="#portfolio" className="hover:text-[#00D4FF] transition-colors">{t.navPortfolio}</a>
          <a href="#kb" className="hover:text-[#00D4FF] transition-colors">{t.navKB}</a>
          <a href="#contact" className="hover:text-[#00D4FF] transition-colors">{t.navContact}</a>
        </div>

        <div className="w-full h-px bg-white/5" />

        <div className="flex flex-col md:flex-row justify-between w-full items-center gap-12">
          <div className="flex gap-8">
            <a href="#" className="w-16 h-16 glass rounded-2xl flex items-center justify-center hover:bg-[#00D4FF] hover:text-zinc-950 transition-all shadow-xl"><Linkedin size={28} /></a>
            <a href="#" className="w-16 h-16 glass rounded-2xl flex items-center justify-center hover:bg-[#00D4FF] hover:text-zinc-950 transition-all shadow-xl"><Github size={28} /></a>
            <a href="#" className="w-16 h-16 glass rounded-2xl flex items-center justify-center hover:bg-[#00D4FF] hover:text-zinc-950 transition-all shadow-xl"><Figma size={28} /></a>
          </div>
          <p className="text-zinc-600 font-bold tracking-widest text-lg text-center">{t.footerCopy}</p>
          <div className="flex items-center gap-5 px-8 py-4 glass rounded-full border-green-500/20 shadow-lg">
             <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
             <span className="text-xs font-black uppercase tracking-[0.3em]">Operational 24/7/365</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Contact Section ---
const ContactSection = () => {
  const { t } = useLang();
  return (
    <section id="contact" className="py-32 px-6 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
        <div>
          <SectionHeading title={t.contactTitle} subtitle="Ready to elevate your business with High-Performance hosting? Send us a message today." centered={false} />
          <div className="space-y-12 mt-16">
            <div className="flex items-center gap-12 group">
              <div className="w-24 h-24 rounded-[2.5rem] bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] transition-all group-hover:bg-[#00D4FF] group-hover:text-zinc-950 shadow-2xl">
                <Phone size={48} />
              </div>
              <div>
                <p className="text-sm font-black text-zinc-500 uppercase tracking-[0.4em] mb-2">WhatsApp Support</p>
                <p className="text-4xl font-black text-white">+966 500 000 000</p>
              </div>
            </div>
            <div className="flex items-center gap-12 group">
              <div className="w-24 h-24 rounded-[2.5rem] bg-[#00D4FF]/10 flex items-center justify-center text-[#00D4FF] transition-all group-hover:bg-[#00D4FF] group-hover:text-zinc-950 shadow-2xl">
                <MessageSquare size={48} />
              </div>
              <div>
                <p className="text-sm font-black text-zinc-500 uppercase tracking-[0.4em] mb-2">Technical Inquiries</p>
                <p className="text-4xl font-black text-white">support@hostix.cloud</p>
              </div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-16 rounded-[4rem] border-white/5 shadow-3xl bg-zinc-900/40"
        >
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-sm font-black uppercase tracking-widest text-zinc-600 px-2">{t.contactName}</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#00D4FF] transition-all font-bold text-lg" />
              </div>
              <div className="space-y-4">
                <label className="text-sm font-black uppercase tracking-widest text-zinc-600 px-2">{t.contactEmail}</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#00D4FF] transition-all font-bold text-lg" />
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-sm font-black uppercase tracking-widest text-zinc-600 px-2">{t.contactMessage}</label>
              <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] px-8 py-5 outline-none focus:border-[#00D4FF] transition-all font-bold text-lg resize-none" />
            </div>
            <button className="w-full py-8 bg-[#00D4FF] text-zinc-950 font-black rounded-[2rem] shadow-[0_0_50px_rgba(0,212,255,0.3)] hover:scale-[1.02] transition-all text-2xl uppercase tracking-[0.3em] active:scale-95">
              {t.contactSend}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- App Root ---
const App = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('hostix_lang');
    return (saved as Language) || 'en';
  });
  const [clientOpen, setClientOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('hostix_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const dir = useMemo(() => lang === 'ar' ? 'rtl' : 'ltr', [lang]);
  const t = useMemo(() => translations[lang], [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      <div className={`${lang === 'ar' ? 'font-ar' : 'font-en'} selection:bg-[#00D4FF] selection:text-zinc-950 overflow-x-hidden bg-zinc-950`}>
        <Navbar onOpenClient={() => setClientOpen(true)} />
        <main>
          <Hero />
          <FeaturesGrid />
          <HostingPlans />
          <PortfolioCarousel />
          <WhyChooseUs />
          <Knowledgebase />
          <ContactSection />
        </main>
        <Footer />
        <ClientAreaModal isOpen={clientOpen} onClose={() => setClientOpen(false)} />

        {/* WhatsApp Floating Button */}
        <motion.a 
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          href="https://wa.me/966500000000"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-12 right-12 z-[150] w-24 h-24 bg-[#25D366] text-white rounded-[2rem] flex items-center justify-center shadow-[0_0_60px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform group"
        >
          <Phone size={48} fill="currentColor" />
          <div className={`absolute ${dir === 'rtl' ? 'left-28' : 'right-28'} bg-white text-zinc-950 text-base font-black px-8 py-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-all shadow-3xl pointer-events-none whitespace-nowrap`}>
            {t.heroCTA_WhatsApp}
          </div>
        </motion.a>
      </div>
    </LanguageContext.Provider>
  );
};

export default App;
