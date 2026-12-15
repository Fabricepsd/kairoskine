import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isBlogPage = location.pathname.startsWith('/blog');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    if (location.pathname !== '/' && location.pathname !== '/brignais') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { name: 'Qui je suis', id: 'brignais-about' },
    { name: 'Pathologies', id: 'brignais-treatments' },
    { name: 'Puncture Sèche', id: 'dry-needling' },
    { name: 'Thérapie Manuelle', id: 'manual-therapy' },
    { name: 'Tarifs', id: 'brignais-pricing' },
  ];

  return (
    <motion.header
      initial={prefersReducedMotion ? { opacity: 0 } : { y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.3 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-500 ${isScrolled
        ? 'glass-panel shadow-2xl border-b border-white/5'
        : 'bg-transparent'
        }`}
    >
      {/* Top gold line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent origin-left"
      />

      <div className="container mx-auto px-4 w-full max-w-full">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3 relative rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
          >
            {/* Logo mark */}
            <div className="relative shrink-0">
              <img
                src="/logo-kairos-128.webp" width="128" height="128"
                alt="KAIROS KINÉ logo"
                className="h-9 w-9 md:h-10 md:w-10 object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(150, 165, 117,0.5)]"
              />
            </div>
            {/* Brand name */}
            <div className="flex flex-col">
              <span className="font-display text-lg md:text-xl font-bold text-off-white tracking-[0.12em] uppercase group-hover:text-gold transition-colors duration-300 leading-none">
                KAIROS
              </span>
              <span className="text-[8px] tracking-[0.35em] text-gold/70 uppercase font-sans font-medium mt-[1px]">
                KINÉ
              </span>
            </div>
            <span className="absolute -bottom-1 left-0 h-[1px] bg-gold w-0 group-hover:w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                onMouseEnter={() => setActiveLink(link.id)}
                onMouseLeave={() => setActiveLink(null)}
                className="relative text-off-white/70 hover:text-off-white text-xs lg:text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 py-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
              >
                {link.name}
                <span className={`absolute -bottom-0.5 left-0 h-[1px] bg-gold transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeLink === link.id ? 'w-full' : 'w-0'
                  }`} />
              </button>
            ))}

            {/* Blog link */}
            <Link
              to="/blog"
              onMouseEnter={() => setActiveLink('blog')}
              onMouseLeave={() => setActiveLink(null)}
              className={`relative text-xs lg:text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 py-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black ${isBlogPage ? 'text-gold' : 'text-off-white/70 hover:text-off-white'}`}
            >
              Blog
              <span className={`absolute -bottom-0.5 left-0 h-[1px] bg-gold transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeLink === 'blog' || isBlogPage ? 'w-full' : 'w-0'
                }`} />
            </Link>

            {/* Entreprises link */}
            <Link
              to="/entreprises"
              onMouseEnter={() => setActiveLink('entreprises')}
              onMouseLeave={() => setActiveLink(null)}
              className={`relative text-xs lg:text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 py-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black ${location.pathname === '/entreprises' ? 'text-gold' : 'text-gold/60 hover:text-gold'}`}
            >
              Entreprises
              <span className={`absolute -bottom-0.5 left-0 h-[1px] bg-gold transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeLink === 'entreprises' || location.pathname === '/entreprises' ? 'w-full' : 'w-0'
                }`} />
            </Link>

            <motion.button
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              onClick={() => scrollToSection('brignais-booking')}
              className="relative overflow-hidden bg-gold text-deep-black px-5 lg:px-7 py-2.5 text-xs lg:text-sm font-bold uppercase tracking-[0.1em] transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-off-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
              style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))' }}
            >
              <span className="relative z-10">Prendre Rendez-vous</span>
              <motion.span
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 -mr-3 text-off-white hover:text-gold transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMobileMenuOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X className="size-6" />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu className="size-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden glass-panel border-t border-white/5 overflow-hidden w-full absolute left-0 right-0 shadow-2xl"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.name}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: prefersReducedMotion ? 0 : i * 0.07 }}
                  onClick={() => scrollToSection(link.id)}
                  className="text-off-white/80 hover:text-gold font-display text-2xl font-light italic text-left py-2 -my-2 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
                >
                  {link.name}
                </motion.button>
              ))}

              {/* Blog mobile link */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : navLinks.length * 0.07 }}
              >
                <Link
                  to="/blog"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`inline-block py-2 -my-2 font-display text-2xl font-light italic transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black ${isBlogPage ? 'text-gold' : 'text-off-white/80 hover:text-gold'}`}
                >
                  Blog
                </Link>
              </motion.div>

              {/* Entreprises mobile link */}
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : (navLinks.length + 1) * 0.07 }}
              >
                <Link
                  to="/entreprises"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`inline-block py-2 -my-2 font-display text-2xl font-light italic transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black ${location.pathname === '/entreprises' ? 'text-gold' : 'text-gold/60 hover:text-gold'}`}
                >
                  Entreprises
                </Link>
              </motion.div>

              <motion.button
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.3 }}
                onClick={() => scrollToSection('brignais-booking')}
                className="bg-gold text-deep-black w-full px-6 py-4 text-center font-bold uppercase tracking-[0.12em] text-sm hover:bg-gold-light transition-colors mt-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-off-white focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
              >
                Prendre Rendez-vous
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;