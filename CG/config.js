/**
 * ============================================
 *  TOUBLE ENGINE — CONFIGURADOR CENTRAL (CG)
 * ============================================
 * 
 * Configure TUDO do site aqui sem mexer no código.
 * Basta alterar os valores abaixo e salvar.
 */

const CG = {

  // ===== IDENTIDADE =====
  site: {
    nome: "Touble Engine",
    slogan: "Solução Digital",
    descricao: "Transformamos ideias em soluções digitais de alto impacto.",
    keywords: "Touble Engine, solução digital, desenvolvimento web, design UI/UX, marketing digital",
    autor: "Touble Engine",
    icone: "assets/img/icon.svg",
    bannerHero: "assets/img/primeiro banner.png",
  },

  // ===== CORES / TEMAS =====
  temaAtivo: "floresta", // "floresta" | "oceano" | "noturno" | "aurora" | "vulcao"

  temas: {
    floresta: {
      nome: "Floresta",
      "--reed-green": "#4E6250",
      "--deep-forest": "#2D392F",
      "--shadow-moss": "#1A201B",
      "--charcoal-green": "#36453B",
      "--midnight-pine": "#121B14",
      "--white": "#FFFFFF",
      "--light-sage": "#d4ddd5",
      "--accent": "#4E6250",
    },
    oceano: {
      nome: "Oceano",
      "--reed-green": "#3A6B8C",
      "--deep-forest": "#1E3A5F",
      "--shadow-moss": "#0F1F33",
      "--charcoal-green": "#2C4F6E",
      "--midnight-pine": "#0A1628",
      "--white": "#FFFFFF",
      "--light-sage": "#C8DDE8",
      "--accent": "#3A8CC7",
    },
    noturno: {
      nome: "Noturno",
      "--reed-green": "#6C5CE7",
      "--deep-forest": "#2D1B69",
      "--shadow-moss": "#1A1040",
      "--charcoal-green": "#3D2D7A",
      "--midnight-pine": "#0D0820",
      "--white": "#FFFFFF",
      "--light-sage": "#D5D0F0",
      "--accent": "#A29BFE",
    },
    aurora: {
      nome: "Aurora",
      "--reed-green": "#00B894",
      "--deep-forest": "#006E5A",
      "--shadow-moss": "#003D32",
      "--charcoal-green": "#00896B",
      "--midnight-pine": "#001F19",
      "--white": "#FFFFFF",
      "--light-sage": "#B8F0E0",
      "--accent": "#00D9A6",
    },
    vulcao: {
      nome: "Vulcão",
      "--reed-green": "#C0392B",
      "--deep-forest": "#7B241C",
      "--shadow-moss": "#4A1410",
      "--charcoal-green": "#922B21",
      "--midnight-pine": "#1A0A08",
      "--white": "#FFFFFF",
      "--light-sage": "#F0CCCC",
      "--accent": "#E74C3C",
    },
  },

  // ===== HERO / BANNER =====
  hero: {
    titulo: "TOUBLE Engine",
    subtitulo: "Transformamos ideias em soluções digitais de alto impacto.",
    textoBotao: "Conheça nossos serviços",
    linkBotao: "pages/servicos.html",
    velocidadeScroll: 60, // segundos para completar o loop do banner
  },

  // ===== SOBRE =====
  sobre: {
    titulo: "Sobre nós",
    subtitulo: "Somos especialistas em criar experiências digitais que conectam marcas ao seu público.",
    textos: [
      'A <strong>Touble Engine</strong> nasceu com a missão de transformar ideias em soluções digitais reais. Combinamos design, tecnologia e estratégia para entregar projetos que geram resultado.',
      'Acreditamos que cada marca tem uma história única — e nossa função é traduzi-la em experiências digitais memoráveis.',
    ],
    estatisticas: [
      { numero: "50+", label: "Projetos entregues" },
      { numero: "30+", label: "Clientes satisfeitos" },
      { numero: "3+", label: "Anos de experiência" },
      { numero: "100%", label: "Comprometimento" },
    ],
  },

  // ===== SERVIÇOS =====
  servicos: {
    titulo: "Nossos Serviços",
    subtitulo: "Soluções completas para sua presença digital.",
    items: [
      {
        icone: "🌐",
        titulo: "Desenvolvimento Web",
        descricao: "Sites e aplicações modernas, responsivas e otimizadas para performance.",
        detalhes: "Criamos sites institucionais, landing pages, e-commerces e aplicações web completas. Utilizamos as tecnologias mais modernas do mercado para garantir velocidade, segurança e escalabilidade.",
      },
      {
        icone: "🎨",
        titulo: "Design UI/UX",
        descricao: "Interfaces intuitivas que proporcionam a melhor experiência ao usuário.",
        detalhes: "Projetamos interfaces que encantam e convertem. Nosso processo inclui pesquisa de usuário, wireframes, protótipos interativos e design systems completos.",
      },
      {
        icone: "📈",
        titulo: "Marketing Digital",
        descricao: "Estratégias para aumentar a visibilidade e o alcance da sua marca.",
        detalhes: "Desenvolvemos estratégias de marketing digital completas: SEO, gestão de redes sociais, tráfego pago, email marketing e análise de métricas.",
      },
      {
        icone: "📱",
        titulo: "Apps Mobile",
        descricao: "Aplicativos nativos e híbridos para iOS e Android.",
        detalhes: "Desenvolvemos aplicativos mobile com foco em performance e experiência do usuário. Desde o design até a publicação nas lojas.",
      },
      {
        icone: "🛡️",
        titulo: "Consultoria Tech",
        descricao: "Análise e planejamento tecnológico para o crescimento do seu negócio.",
        detalhes: "Ajudamos sua empresa a escolher as melhores tecnologias e estratégias digitais para alcançar seus objetivos de negócio.",
      },
      {
        icone: "⚡",
        titulo: "Otimização & SEO",
        descricao: "Performance máxima e visibilidade nos motores de busca.",
        detalhes: "Otimizamos seu site para carregar mais rápido, melhorar a experiência do usuário e aparecer nas primeiras posições do Google.",
      },
    ],
  },

  // ===== VITRINE / PORTFÓLIO =====
  vitrine: {
    titulo: "Nossa Vitrine",
    subtitulo: "Conheça alguns dos projetos que desenvolvemos.",
    projetos: [
      {
        nome: "TechVerde",
        categoria: "Website",
        descricao: "Site institucional completo com design moderno e sistema de blog integrado.",
        tags: ["HTML/CSS", "JavaScript", "UI/UX"],
        imagem: "",
        link: "#",
      },
      {
        nome: "Studio AO",
        categoria: "E-commerce",
        descricao: "Loja virtual com sistema de pagamento integrado e dashboard administrativo.",
        tags: ["React", "Node.js", "Stripe"],
        imagem: "",
        link: "#",
      },
      {
        nome: "DigitalFlow",
        categoria: "App Mobile",
        descricao: "Aplicativo de gestão financeira com dashboard interativo e notificações push.",
        tags: ["React Native", "Firebase", "UI/UX"],
        imagem: "",
        link: "#",
      },
      {
        nome: "GreenMind",
        categoria: "Marketing",
        descricao: "Campanha digital completa com landing page, email marketing e gestão de tráfego.",
        tags: ["SEO", "Google Ads", "Analytics"],
        imagem: "",
        link: "#",
      },
      {
        nome: "NovaTech",
        categoria: "Website",
        descricao: "Portal corporativo com área de clientes e integração com sistemas internos.",
        tags: ["Next.js", "API REST", "AWS"],
        imagem: "",
        link: "#",
      },
      {
        nome: "ArteLab",
        categoria: "Design",
        descricao: "Identidade visual completa com brand book, papelaria e presença digital.",
        tags: ["Branding", "UI/UX", "Design System"],
        imagem: "",
        link: "#",
      },
    ],
    filtros: ["Todos", "Website", "E-commerce", "App Mobile", "Marketing", "Design"],
  },

  // ===== DEPOIMENTOS =====
  depoimentos: {
    titulo: "O que nossos clientes dizem",
    subtitulo: "Feedbacks de quem confiou na Touble Engine.",
    items: [
      {
        texto: "A Touble Engine entregou muito além do esperado. O site ficou incrível e nosso tráfego cresceu 200% em 3 meses.",
        nome: "Marcos Silva",
        cargo: "CEO, TechVerde",
        avatar: "M",
      },
      {
        texto: "Profissionais extremamente competentes. O design ficou moderno e a experiência do usuário é impecável.",
        nome: "Ana Oliveira",
        cargo: "Diretora, Studio AO",
        avatar: "A",
      },
      {
        texto: "Desde que reformulamos nosso site com a Touble, nossas conversões triplicaram. Recomendo de olhos fechados!",
        nome: "Rafael Costa",
        cargo: "Fundador, DigitalFlow",
        avatar: "R",
      },
    ],
    autoplay: 5000, // ms entre slides
  },

  // ===== CONTATO =====
  contato: {
    titulo: "Entre em contato",
    subtitulo: "Vamos conversar sobre o seu projeto.",
    formspreeId: "YOUR_FORM_ID", // Troque pelo seu ID do Formspree
    campos: {
      nome: { label: "Nome", placeholder: "Seu nome", tipo: "text" },
      email: { label: "E-mail", placeholder: "seu@email.com", tipo: "email" },
      assunto: { label: "Assunto", placeholder: "Assunto da mensagem", tipo: "text" },
      mensagem: { label: "Mensagem", placeholder: "Conte-nos sobre seu projeto...", tipo: "textarea" },
    },
    textoBotao: "Enviar mensagem",
  },

  // ===== WHATSAPP =====
  whatsapp: {
    numero: "5511910011136",
    mensagem: "Olá! Gostaria de saber mais sobre os serviços da Touble Engine.",
    ativo: true,
  },

  // ===== NAVEGAÇÃO =====
  navegacao: {
    links: [
      { texto: "Sobre", href: "#sobre" },
      { texto: "Serviços", href: "pages/servicos.html" },
      { texto: "Vitrine", href: "pages/vitrine.html" },
      { texto: "Contato", href: "#contato" },
    ],
    cta: { texto: "Fale Conosco", href: "#contato" },
  },

  // ===== FOOTER =====
  footer: {
    descricao: "Solução digital para empresas que buscam inovação e resultado.",
    links: [
      { texto: "Início", href: "#inicio" },
      { texto: "Sobre", href: "#sobre" },
      { texto: "Serviços", href: "pages/servicos.html" },
      { texto: "Vitrine", href: "pages/vitrine.html" },
      { texto: "Contato", href: "#contato" },
    ],
    copyright: "© 2026 Touble Engine. Todos os direitos reservados.",
  },

  // ===== LOADER =====
  loader: {
    duracao: 1600, // ms
    ativo: true,
  },
};

// Exporta para uso global
if (typeof window !== 'undefined') {
  window.CG = CG;
}
