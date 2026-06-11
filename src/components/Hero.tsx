import { motion } from 'framer-motion';
import { Shield, Clock, MapPin } from 'lucide-react';
import { Motorcycle } from './Icons';
import heroImage from '../assets/hero_delivery.png';

export const Hero: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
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

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      const offset = 80;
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
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col space-y-6 text-left"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-brand-blue-light px-3 py-1.5 rounded-full text-xs font-semibold w-fit">
            <Clock className="h-3.5 w-3.5" />
            <span>Serviço Express 24 Horas</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
            Logística ágil e segura em <span className="text-brand-blue-light">São Paulo</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-xl">
            A Coopstar Express agiliza suas entregas corporativas, documentos e encomendas leves há mais de 9 anos. Confiabilidade e pontualidade com agendamento e suporte integral.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={scrollToContact}
              className="bg-brand-blue-light hover:bg-brand-blue-primary text-white text-base font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer text-center"
            >
              Chamar Motoboy Agora
            </button>
            <button
              onClick={scrollToServices}
              className="bg-white hover:bg-slate-50 text-slate-800 text-base font-semibold px-8 py-4 rounded-xl shadow border border-slate-200 hover:border-slate-300 transition-all duration-300 cursor-pointer text-center"
            >
              Nossos Serviços
            </button>
          </div>

          {/* Quick Badges */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-brand-blue-light">
                <Shield className="h-5 w-5" />
                <span className="font-bold text-slate-800">100% Seguro</span>
              </div>
              <span className="text-xs text-slate-500">Garantia em documentos</span>
            </div>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-brand-red">
                <Clock className="h-5 w-5" />
                <span className="font-bold text-slate-800">24/7 Atendimento</span>
              </div>
              <span className="text-xs text-slate-500">De segunda a segunda</span>
            </div>
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-2 text-green-600">
                <MapPin className="h-5 w-5" />
                <span className="font-bold text-slate-800">Toda Grande SP</span>
              </div>
              <span className="text-xs text-slate-500">Cobertura regional rápida</span>
            </div>
          </div>
        </motion.div>

        {/* Right Media (IA Image) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Decorative gradients */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-200/40 rounded-full blur-3xl -z-10" />
          
          <div className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
            <img
              src={heroImage}
              alt="Motoboy profissional da Coopstar Express fazendo entrega expressa em São Paulo"
              className="w-full h-full object-cover"
              loading="eager"
            />
            {/* Overlay Banner floating */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg flex items-center space-x-4 border border-slate-100">
              <div className="bg-brand-red text-white p-3 rounded-xl">
                <Motorcycle className="h-6 w-6" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-slate-800 text-sm">Entregas Rápidas em Moema</span>
                <span className="text-xs text-slate-500">Motos de prontidão ao lado de sua empresa.</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
