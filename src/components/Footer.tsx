import { Phone, Mail, MapPin } from 'lucide-react';
import { Motorcycle } from './Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
        
        {/* Brand Block */}
        <div className="flex flex-col space-y-4 md:col-span-1.5">
          <div onClick={() => scrollToSection('hero')} className="flex items-center space-x-2 cursor-pointer w-fit group">
            <div className="bg-brand-blue-light text-white p-1.5 rounded-lg group-hover:bg-brand-red transition-colors duration-300">
              <Motorcycle className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Coopstar<span className="text-brand-red">Express</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
            Empresa especializada em logística rápida e entregas de documentos e encomendas leves. Há mais de 9 anos sendo a solução inteligente e ágil de transporte corporativo em São Paulo e Grande SP.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Acesso Rápido</h4>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">
                Início
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors cursor-pointer">
                Quem Somos
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                Serviços
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('pricing')} className="hover:text-white transition-colors cursor-pointer">
                Tabela de Tarifas
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors cursor-pointer">
                Contato
              </button>
            </li>
          </ul>
        </div>

        {/* Contacts info */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contato rápido</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start space-x-2.5">
              <Phone className="h-4 w-4 text-brand-red mt-0.5 flex-shrink-0" />
              <span>(11) 5052-3563 / 5051-4442</span>
            </li>
            <li className="flex items-start space-x-2.5">
              <Mail className="h-4 w-4 text-brand-blue-light mt-0.5 flex-shrink-0" />
              <a href="mailto:coopstar_express@hotmail.com" className="hover:text-white transition-colors break-all">
                coopstar_express@hotmail.com
              </a>
            </li>
            <li className="flex items-start space-x-2.5">
              <MapPin className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span>Av. Jurucê, 898 - Moema - São Paulo/SP</span>
            </li>
          </ul>
        </div>

        {/* Operational info */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Funcionamento</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Funcionamento 24 horas por dia, de Segunda a Segunda-feira.
          </p>
          <p className="text-xs text-slate-500 leading-relaxed">
            Agendamento com hora marcada e contratos sob medida.
          </p>
        </div>

      </div>

      {/* Bottom Rights */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-slate-600">
        <div>
          <span>&copy; {currentYear} Coopstar Express. Todos os direitos reservados.</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>Desenvolvido originalmente por</span>
          <a
            href="http://www.estudiocriarte.com.br/promohotsite"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-white hover:underline transition-colors font-medium"
          >
            Estúdio Criarte
          </a>
        </div>
      </div>
    </footer>
  );
};
