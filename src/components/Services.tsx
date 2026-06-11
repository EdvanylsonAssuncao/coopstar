import { motion } from 'framer-motion';
import { ShoppingBag, Truck } from 'lucide-react';
import { Motorcycle } from './Icons';

export const Services: React.FC = () => {
  const servicesList = [
    {
      icon: <Motorcycle className="h-8 w-8 text-brand-blue-light" />,
      title: "Serviços Moto Frete",
      shortDesc: "Coletas e entregas rápidas ponto a ponto.",
      fullDesc: "Entregas expressas de documentos e pequenos volumes de um ponto a outro da cidade. Inclui serviços em cartórios, repartições públicas, bancos, despachos em geral e coletas/retiradas rápidas em aeroportos.",
      tag: "Mais Popular",
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-brand-red" />,
      title: "Delivery Corporativo",
      shortDesc: "Estrutura dedicada para o seu comércio ou empresa.",
      fullDesc: "Se sua empresa tem um grande volume diário de entregas leves, implantamos um sistema de delivery sob demanda ou com motoboys fixos. Perfeito para Farmácias, Auto Peças, E-commerce, Restaurantes e Escritórios.",
      tag: "B2B Dedicado",
    },
    {
      icon: <Truck className="h-8 w-8 text-green-600" />,
      title: "Fora da Capital",
      shortDesc: "Envios interestaduais e regiões metropolitanas.",
      fullDesc: "Coletas e entregas em cidades do interior e litoral do estado de São Paulo, bem como Grande SP, com tarifas competitivas de pedágio e quilometragem. Perfeito para envios programados urgentes fora de SP.",
      tag: "Sob Consulta",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue-light uppercase mb-2">Nossos Serviços</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Soluções completas de Moto Frete para sua empresa
          </p>
          <p className="text-slate-500 mt-3 text-sm md:text-base">
            Agilidade, compromisso e segurança em cada quilômetro rodado.
          </p>
          <div className="h-1 w-20 bg-brand-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-100 p-8 flex flex-col items-start text-left relative overflow-hidden transition-all duration-300 hover:shadow-xl group min-h-[350px]"
            >
              {/* Top Tag */}
              <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                index === 0 ? 'bg-blue-50 text-brand-blue-light' :
                index === 1 ? 'bg-red-50 text-brand-red' :
                'bg-green-50 text-green-700'
              }`}>
                {service.tag}
              </span>

              {/* Service Icon */}
              <div className={`p-4 rounded-2xl mb-6 transition-transform duration-500 group-hover:scale-110 ${
                index === 0 ? 'bg-blue-50' :
                index === 1 ? 'bg-red-50' :
                'bg-green-50'
              }`}>
                {service.icon}
              </div>

              {/* Service Title */}
              <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-brand-blue-light transition-colors duration-300">
                {service.title}
              </h3>

              {/* Service Short Desc */}
              <p className="text-slate-600 text-sm mb-4 leading-relaxed font-medium">
                {service.shortDesc}
              </p>

              {/* Service Full Desc */}
              <p className="text-slate-500 text-xs leading-relaxed mt-2 border-t border-slate-100 pt-4 flex-grow">
                {service.fullDesc}
              </p>

              {/* Bottom Interactive Arrow */}
              <div className="mt-6 flex items-center text-xs font-semibold text-brand-blue-light group-hover:text-brand-red transition-colors duration-300 cursor-pointer">
                <span>Saiba mais</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 ml-1.5 transform group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Background gradient micro-animation */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-blue-50/0 to-blue-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Quick Features */}
        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-lg">
          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold text-white mb-1">Precisa de um contrato fixo para sua empresa?</h4>
            <p className="text-xs text-slate-400">Temos planos com fatura quinzenal/mensal e motoboys dedicados.</p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white hover:bg-slate-100 text-slate-900 font-semibold px-6 py-3 rounded-xl transition-colors cursor-pointer w-full md:w-auto text-center"
          >
            Fazer Orçamento
          </button>
        </div>

      </div>
    </section>
  );
};
