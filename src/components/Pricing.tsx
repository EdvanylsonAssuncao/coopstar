import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, Calculator, MessageSquare } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [billingType, setBillingType] = useState<'esporadico' | 'corporativo'>('esporadico');

  const esporadicoTarifs = [
    { rota: "Moema para Jardins / Paulista", tempo: "Aprox. 20-30 min", valor: "R$ 30,00", badge: "Comum" },
    { rota: "Moema para Centro / Sé", tempo: "Aprox. 30-40 min", valor: "R$ 38,00", badge: "Comum" },
    { rota: "Moema para Pinheiros / Faria Lima", tempo: "Aprox. 25-35 min", valor: "R$ 32,00", badge: "Mais Solicitada" },
    { rota: "Moema para Zona Norte (Santana)", tempo: "Aprox. 45-60 min", valor: "R$ 48,00", badge: "Longa Distância" },
    { rota: "Moema para Zona Leste (Tatuapé)", tempo: "Aprox. 45-60 min", valor: "R$ 45,00", badge: "Longa Distância" },
    { rota: "Moema para Alphaville / Tamboré", tempo: "Aprox. 60-80 min", valor: "R$ 75,00 + pedágio", badge: "Fora da Capital" },
  ];

  const corporativoPlans = [
    {
      name: "Mensal Esporádico (Faturado)",
      price: "Sob Consulta",
      desc: "Ideal para empresas com fluxo variável de entregas mas que preferem faturamento mensal centralizado.",
      features: [
        "Faturamento quinzenal ou mensal",
        "Relatório completo de corridas executadas",
        "Sem taxa de adesão ou mensalidade fixa",
        "Atendimento com prioridade média",
        "Suporte em horário comercial",
      ],
      cta: "Solicitar Contrato B2B",
      popular: false,
    },
    {
      name: "Motoboy Dedicado (Meio Período)",
      price: "R$ 2.600",
      period: "/mês",
      desc: "Excelente para escritórios e lojas com demandas constantes em um período do dia.",
      features: [
        "Motoboy exclusivo por 4 horas diárias",
        "De segunda a sexta-feira",
        "Substituição imediata em caso de falta/quebra",
        "Contrato de prestação de serviços (sem vínculo CLT)",
        "Seguro de carga simples incluso",
      ],
      cta: "Contratar Meio Período",
      popular: true,
    },
    {
      name: "Motoboy Dedicado (Período Integral)",
      price: "R$ 4.400",
      period: "/mês",
      desc: "A solução ideal para e-commerces, restaurantes, autopeças e indústrias com alto volume.",
      features: [
        "Motoboy exclusivo por 8 horas diárias",
        "De segunda a sexta-feira",
        "Suporte para entregas urgentes aos sábados",
        "Gestão e substituição de motoboy inclusa",
        "Quilometragem livre dentro de SP capital",
      ],
      cta: "Contratar Período Integral",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue-light uppercase mb-2">Tabela de Preços</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Tarifas transparentes para as suas entregas
          </p>
          <p className="text-slate-500 mt-3 text-sm md:text-base">
            Selecione a modalidade ideal para a sua necessidade: chamadas avulsas ou planos corporativos mensais.
          </p>
          <div className="h-1 w-20 bg-brand-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center shadow-inner border border-slate-200/50">
            <button
              onClick={() => setBillingType('esporadico')}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
                billingType === 'esporadico'
                  ? 'bg-white text-slate-900 shadow'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Corridas Avulsas
            </button>
            <button
              onClick={() => setBillingType('corporativo')}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 cursor-pointer ${
                billingType === 'corporativo'
                  ? 'bg-white text-slate-900 shadow'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Contratos Mensais (B2B)
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="min-h-[450px]">
          <AnimatePresence mode="wait">
            {billingType === 'esporadico' ? (
              <motion.div
                key="esporadico"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="max-w-4xl mx-auto"
              >
                {/* Table Info Alert */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start space-x-3 text-left mb-8">
                  <Info className="h-5 w-5 text-brand-blue-light mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-800 text-sm">Atenção sobre os valores informados:</span>
                    <span className="text-xs text-slate-600">
                      As tarifas listadas abaixo são demonstrativas com ponto de partida em <strong>Moema/SP</strong>. Para coletas em outras regiões, fins de semana, horários especiais (noite/madrugada) ou transporte de volumes grandes, solicite um orçamento rápido pelo nosso WhatsApp.
                    </span>
                  </div>
                </div>

                {/* Grid Table */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  <div className="grid grid-cols-1 divide-y divide-slate-100">
                    
                    {/* Header Row */}
                    <div className="hidden sm:grid grid-cols-3 bg-slate-50 px-6 py-4 text-left font-bold text-slate-700 text-sm">
                      <div>Destino (saindo de Moema)</div>
                      <div>Tempo Estimado</div>
                      <div className="text-right">Valor Estimado</div>
                    </div>

                    {/* Data Rows */}
                    {esporadicoTarifs.map((tarif, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 px-6 py-4 text-left items-center text-sm hover:bg-slate-50/50 transition-colors">
                        <div className="flex items-center justify-between sm:justify-start space-x-2 font-medium text-slate-800 py-1 sm:py-0">
                          <span className="sm:hidden text-xs text-slate-400 font-normal">Destino:</span>
                          <span className="flex items-center">
                            {tarif.rota}
                            {tarif.badge === "Mais Solicitada" && (
                              <span className="ml-2 bg-blue-100 text-brand-blue-light text-[9px] font-bold px-1.5 py-0.5 rounded">
                                POPULAR
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center justify-between sm:justify-start py-1 sm:py-0 text-slate-500">
                          <span className="sm:hidden text-xs text-slate-400">Tempo:</span>
                          <span>{tarif.tempo}</span>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end py-1 sm:py-0 text-right font-bold text-brand-red text-base">
                          <span className="sm:hidden text-xs text-slate-400 font-normal">Valor:</span>
                          <span>{tarif.valor}</span>
                        </div>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Callout */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      const el = document.getElementById('contact');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-brand-blue-light hover:bg-brand-blue-primary text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow transition-colors cursor-pointer flex items-center space-x-2"
                  >
                    <Calculator className="h-4 w-4" />
                    <span>Calcular Outra Rota</span>
                  </button>
                  <a
                    href="https://wa.me/551150523563"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow transition-colors cursor-pointer flex items-center space-x-2"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Solicitar por WhatsApp</span>
                  </a>
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="corporativo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
              >
                {corporativoPlans.map((plan, idx) => (
                  <div
                    key={idx}
                    className={`bg-white rounded-3xl p-8 flex flex-col border transition-all duration-300 relative ${
                      plan.popular
                        ? 'border-brand-blue-light shadow-xl md:-translate-y-2'
                        : 'border-slate-100 shadow-md hover:shadow-lg'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-blue-light text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                        Mais Recomendado
                      </span>
                    )}

                    <h3 className="text-xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                    <p className="text-xs text-slate-400 mb-6 leading-relaxed min-h-[40px]">{plan.desc}</p>
                    
                    <div className="flex items-baseline mb-6 border-b border-slate-100 pb-6">
                      <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                      {plan.period && <span className="text-sm font-semibold text-slate-400 ml-1">{plan.period}</span>}
                    </div>

                    <ul className="space-y-3.5 text-left mb-8 flex-grow">
                      {plan.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start text-xs text-slate-600">
                          <Check className="h-4 w-4 text-green-500 mr-2.5 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => {
                        const el = document.getElementById('contact');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                        plan.popular
                          ? 'bg-brand-blue-light hover:bg-brand-blue-primary text-white shadow-md'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
