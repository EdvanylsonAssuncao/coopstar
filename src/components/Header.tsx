import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Motorcycle } from './Icons';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Início' },
    { id: 'about', label: 'Quem Somos' },
    { id: 'services', label: 'Serviços' },
    { id: 'pricing', label: 'Tarifas' },
    { id: 'contact', label: 'Contato' },
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="bg-brand-blue-light text-white p-2 rounded-lg group-hover:bg-brand-red transition-colors duration-300">
            <Motorcycle className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white group-hover:text-brand-blue-light transition-colors duration-300">
            Coopstar<span className="text-brand-red">Express</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium transition-colors relative py-1 cursor-pointer ${
                activeSection === item.id
                  ? 'text-brand-blue-light font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-brand-blue-light'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue-light rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Call to Action & Phone Desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="tel:1150523563"
            className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-brand-blue-light transition-colors font-medium"
          >
            <Phone className="h-4 w-4 text-brand-red" />
            <span className="text-sm">(11) 5052-3563</span>
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="bg-brand-blue-light hover:bg-brand-blue-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all duration-300 cursor-pointer"
          >
            Chamar Motoboy
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:text-brand-blue-light transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-lg"
          >
            <div className="px-6 py-4 space-y-3 flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-2 text-base font-medium transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'text-brand-blue-light font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-brand-blue-light'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-slate-100 dark:border-slate-800 my-2 pt-3 flex flex-col space-y-3">
                <a
                  href="tel:1150523563"
                  className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 py-2 hover:text-brand-blue-light transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span className="text-base font-medium">(11) 5052-3563</span>
                </a>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-brand-blue-light hover:bg-brand-blue-primary text-white text-center font-semibold py-3 rounded-lg shadow transition-colors cursor-pointer w-full"
                >
                  Chamar Motoboy
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
