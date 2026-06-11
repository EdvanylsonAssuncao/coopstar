import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface FormState {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  assunto?: string;
  mensagem?: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    nome: '',
    email: '',
    assunto: '',
    mensagem: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.nome.trim()) tempErrors.nome = "Por favor, digite seu nome.";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Por favor, digite seu e-mail.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Por favor, digite um e-mail válido.";
    }

    if (!formData.assunto.trim()) tempErrors.assunto = "Por favor, digite o assunto.";
    if (!formData.mensagem.trim()) tempErrors.mensagem = "Por favor, digite sua mensagem.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on type
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
        name: formData.nome,
        email: formData.email,
        subject: formData.assunto,
        message: formData.mensagem
      })
    })
    .then(async (response) => {
      setIsSubmitting(false);
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitSuccess(true);
        setFormData({
          nome: '',
          email: '',
          assunto: '',
          mensagem: '',
        });
      } else {
        if (data && data.message) {
          setSubmitError(data.message);
        } else {
          setSubmitError("Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.");
        }
      }
    })
    .catch(() => {
      setIsSubmitting(false);
      setSubmitError("Erro de conexão. Verifique sua rede e tente novamente.");
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-blue-light uppercase mb-2">Fale Conosco</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Contato e Localização
          </p>
          <p className="text-slate-500 mt-3 text-sm md:text-base">
            Entre em contato para contratar frotas, tirar dúvidas ou pedir moto frete urgente.
          </p>
          <div className="h-1 w-20 bg-brand-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form (7 columns) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Envie uma Mensagem</h3>
            
            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                  <h4 className="text-2xl font-bold text-slate-800 mb-2">Mensagem Enviada!</h4>
                  <p className="text-sm text-slate-500 max-w-md mb-6">
                    Agradecemos seu contato. Nossa equipe analisará sua mensagem e responderá o mais breve possível.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="bg-brand-blue-light hover:bg-brand-blue-primary text-white text-xs font-semibold px-6 py-3 rounded-xl shadow transition-colors cursor-pointer"
                  >
                    Enviar Nova Mensagem
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {/* Nome */}
                  <div className="text-left">
                    <label htmlFor="nome" className="block text-xs font-semibold text-slate-700 mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.nome
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue-light focus:ring-blue-100/50'
                      }`}
                      placeholder="Ex: Carlos Silva"
                    />
                    {errors.nome && (
                      <span className="flex items-center text-xs text-brand-red mt-1.5 font-medium">
                        <AlertCircle className="h-3.5 w-3.5 mr-1" />
                        {errors.nome}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="text-left">
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-2">
                      Endereço de E-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue-light focus:ring-blue-100/50'
                      }`}
                      placeholder="Ex: carlos@empresa.com.br"
                    />
                    {errors.email && (
                      <span className="flex items-center text-xs text-brand-red mt-1.5 font-medium">
                        <AlertCircle className="h-3.5 w-3.5 mr-1" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Assunto */}
                  <div className="text-left">
                    <label htmlFor="assunto" className="block text-xs font-semibold text-slate-700 mb-2">
                      Assunto
                    </label>
                    <input
                      type="text"
                      id="assunto"
                      name="assunto"
                      value={formData.assunto}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.assunto
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue-light focus:ring-blue-100/50'
                      }`}
                      placeholder="Ex: Solicitação de orçamento fixo"
                    />
                    {errors.assunto && (
                      <span className="flex items-center text-xs text-brand-red mt-1.5 font-medium">
                        <AlertCircle className="h-3.5 w-3.5 mr-1" />
                        {errors.assunto}
                      </span>
                    )}
                  </div>

                  {/* Mensagem */}
                  <div className="text-left">
                    <label htmlFor="mensagem" className="block text-xs font-semibold text-slate-700 mb-2">
                      Mensagem / Detalhes do Serviço
                    </label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleInputChange}
                      rows={4}
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 resize-none ${
                        errors.mensagem
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-200 focus:border-brand-blue-light focus:ring-blue-100/50'
                      }`}
                      placeholder="Escreva os detalhes da sua necessidade aqui..."
                    />
                    {errors.mensagem && (
                      <span className="flex items-center text-xs text-brand-red mt-1.5 font-medium">
                        <AlertCircle className="h-3.5 w-3.5 mr-1" />
                        {errors.mensagem}
                      </span>
                    )}
                  </div>

                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start space-x-2 text-left"
                    >
                      <AlertCircle className="h-5 w-5 text-brand-red flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-brand-red font-medium">{submitError}</span>
                    </motion.div>
                  )}

                  {/* Buttons */}
                  <div className="flex space-x-3 pt-2">
                    <button
                      type="reset"
                      onClick={() => {
                        setFormData({ nome: '', email: '', assunto: '', mensagem: '' });
                        setSubmitError(null);
                      }}
                      className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-3.5 rounded-xl transition-colors cursor-pointer"
                    >
                      Limpar
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-2/3 bg-brand-blue-light hover:bg-brand-blue-primary disabled:bg-blue-300 text-white text-sm font-semibold py-3.5 rounded-xl shadow transition-colors cursor-pointer flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <span>Enviando...</span>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Enviar Mensagem</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact info & Maps (5 columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-8 text-left">
            
            {/* Info Cards */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex flex-col space-y-6">
              <h3 className="text-xl font-bold text-slate-800 border-b border-slate-100 pb-3">Canais de Atendimento</h3>
              
              {/* Telefone */}
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 text-brand-blue-light p-3 rounded-2xl">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Telefones</span>
                  <a href="tel:1150523563" className="block text-base font-bold text-slate-800 hover:text-brand-blue-light transition-colors">
                    (11) 5052-3563
                  </a>
                  <a href="tel:1150514442" className="block text-base font-bold text-slate-800 hover:text-brand-blue-light transition-colors">
                    (11) 5051-4442
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="bg-red-50 text-brand-red p-3 rounded-2xl">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">E-mail</span>
                  <a href="mailto:coopstar_express@hotmail.com" className="block text-sm font-bold text-slate-800 hover:text-brand-blue-light transition-colors">
                    coopstar_express@hotmail.com
                  </a>
                </div>
              </div>

              {/* Endereço */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-50 text-green-600 p-3 rounded-2xl">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Escritório Central</span>
                  <span className="block text-sm font-bold text-slate-800">
                    Av. Jurucê, 898 - Moema
                  </span>
                  <span className="block text-xs text-slate-500">
                    São Paulo - SP | CEP: 04080-013
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps */}
            <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-sm overflow-hidden h-72 lg:flex-grow relative">
              <iframe
                title="Localização da Coopstar Express no Google Maps em Moema"
                src="https://maps.google.com.br/maps?f=q&amp;source=s_q&amp;hl=pt-BR&amp;geocode=&amp;q=Av.+Juruc%C3%AA,+898+-+Moema+-+S%C3%A3o+Paulo+-+SP&amp;aq=&amp;sll=-14.239424,-53.186502&amp;sspn=68.463707,114.169922&amp;ie=UTF8&amp;hq=&amp;hnear=Av.+Juruc%C3%AA,+898+-+Moema,+S%C3%A3o+Paulo,+04080-013&amp;ll=-23.611724,-46.658195&amp;spn=0.008386,0.013937&amp;z=14&amp;output=embed"
                className="w-full h-full rounded-2xl border-0"
                allowFullScreen={false}
                loading="lazy"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
