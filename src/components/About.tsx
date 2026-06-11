import { motion } from 'framer-motion';
import { ShieldCheck, CalendarRange, Map, Users } from 'lucide-react';
import aboutImage from '../assets/about_operation.png';

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <Users className="h-6 w-6 text-brand-blue-light" />,
      title: "Equipe Especializada",
      description: "Entregadores experientes e treinados para garantir a segurança dos seus pertences e documentos.",
    },
    {
      icon: <CalendarRange className="h-6 w-6 text-brand-red" />,
      title: "Disponibilidade 24h",
      description: "Operamos de segunda a segunda, com agendamentos personalizados e atendimento emergencial.",
    },
    {
      icon: <Map className="h-6 w-6 text-green-600" />,
      title: "Ampla Cobertura",
      description: "Serviço eficiente cobrindo a Capital e toda a região metropolitana da Grande São Paulo.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-amber-500" />,
      title: "9+ Anos de Destaque",
      description: "Uma história sólida de pontualidade, agilidade e excelência no mercado de moto frete.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue-light uppercase mb-2">Quem Somos</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Eficiência e Confiança em Entregas Rápidas há mais de 9 anos
          </p>
          <div className="h-1 w-20 bg-brand-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: IA Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105%] h-[105%] bg-slate-100 rounded-3xl -z-10" />
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-100 aspect-[4/3] lg:aspect-auto lg:h-[450px]">
              <img
                src={aboutImage}
                alt="Profissional da Coopstar entregando documentos com segurança em um escritório corporativo"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            {/* Overlay Badge */}
            <div className="absolute -bottom-6 -right-4 md:right-6 bg-slate-900 text-white rounded-2xl p-6 shadow-xl max-w-xs border border-slate-800 text-left">
              <span className="block text-3xl font-extrabold text-brand-red mb-1">9 anos+</span>
              <p className="text-sm text-slate-300">
                Garantindo o êxito de parcerias corporativas e agilizando processos com moto frete confiável.
              </p>
            </div>
          </motion.div>

          {/* Right: Text & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col space-y-6 text-left"
          >
            <p className="text-base text-slate-600 leading-relaxed">
              A <strong>Coopstar Express</strong> é especialista no serviço de entregas e coletas rápidas. Desempenhamos uma função crucial para nossos clientes: agilizar o transporte de encomendas, correspondências e contratos, permitindo que as empresas foquem no seu negócio principal.
            </p>
            
            <p className="text-base text-slate-600 leading-relaxed">
              Atendemos toda a capital paulistana e a Grande São Paulo com uma equipe de motoboys qualificados e dedicados. Seja para demandas avulsas urgentes ou para contratos fixos de faturamento mensal, oferecemos soluções logísticas sob medida com agendamento direto e hora marcada.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex space-x-3 items-start">
                  <div className="bg-slate-50 dark:bg-slate-900 p-2.5 rounded-lg border border-slate-100/50 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 leading-none mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-normal">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
