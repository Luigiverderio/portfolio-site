const NASCIMENTO = new Date(2006, 10, 27)
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`

function idadeAtual() {
  const hoje = new Date()
  let anos = hoje.getFullYear() - NASCIMENTO.getFullYear()
  const mesesAte = hoje.getMonth() - NASCIMENTO.getMonth()
  if (mesesAte < 0 || (mesesAte === 0 && hoje.getDate() < NASCIMENTO.getDate())) anos -= 1
  return anos
}

export const IDIOMAS = ['en', 'pt']

const comum = {
  name: 'Luigi Verdério',
  firstName: 'Luigi',
  email: 'luigiverderio@hotmail.com',
  phone: '+55 16 99764-2411',
  links: {
    github: 'https://github.com/Luigiverderio',
    linkedin: 'https://www.linkedin.com/in/luigiverderio',
  },
}

export const conteudo = {
  pt: {
    profile: {
      ...comum,
      introduction: 'Entrego soluções web modernas, atualizadas e sob medida para cada projeto.',
      aboutLead: 'Estudante de Ciência da Computação no Insper, com bolsa integral.',
      aboutParagraphs: [
        `Tenho ${idadeAtual()} anos e iniciei a graduação em 2026. Divido meu tempo entre o desenvolvimento de sistemas web e a pesquisa acadêmica sobre os efeitos da inteligência artificial no aprendizado de programação.`,
        'Minha iniciação científica, aprovada no programa PIBIC-Tech, investiga como a IA generativa afeta estudantes que estão aprendendo a programar. O ponto de partida foi a minha própria experiência: resolvi exercícios com auxílio de IA acreditando ter compreendido o conteúdo e, ao tentar refazê-los sem apoio, percebi que não havia aprendido. Passei a observar o mesmo padrão entre colegas de turma.',
        'Atuo também no InsperSEC, grupo de segurança da faculdade. Comecei no Red Team, voltado à ofensiva, e hoje integro o Blue Team, responsável pela defesa. O que me motiva nessa área é a consequência prática das falhas: quando um sistema é mal construído, quem arca com o prejuízo é o usuário final.',
        'Sou cofundador, ao lado de outros dois sócios, de um projeto voltado à moradia estudantil. A iniciativa nasceu de uma dificuldade que enfrentei ao me mudar do interior para estudar em São Paulo, quando percebi como é trabalhoso encontrar boas opções de moradia próximas ao campus.',
      ],
    },

    ui: {
      idioma: { rotulo: 'Trocar para inglês', curto: 'EN' },
      brand: 'Voltar ao início',
      navAria: 'Navegação principal',
      railAria: 'Navegação por seção',
      nav: { sobre: 'Sobre', pesquisa: 'Pesquisa', projetos: 'Projetos', atuacao: 'Atuação', cta: 'Vamos conversar' },
      rail: {
        inicio: 'Início',
        sobre: 'Sobre',
        pesquisa: 'Pesquisa',
        projetos: 'Projetos',
        atuacao: 'Atuação',
        skills: 'Skills',
        contato: 'Contato',
      },
      hero: {
        saudacao: 'Olá, eu sou',
        frase: 'Eu construo para a web.',
        verProjetos: 'Ver projetos',
        contato: 'Entrar em contato',
        explore: 'Explore',
        fotoAlt: 'Foto de Luigi Verdério',
      },
      secoes: {
        sobre: { label: 'Quem eu sou', title: 'Sobre Mim' },
        pesquisa: { label: 'Iniciação científica', title: 'Pesquisa' },
        projetos: { label: 'Trabalhos selecionados', title: 'Projetos' },
        atuacao: { label: 'Insper e além', title: 'Atuação' },
        skills: { label: 'Ferramentas e idiomas', title: 'Skills' },
      },
      rotulos: {
        trajetoria: 'Trajetória',
        idiomas: 'Idiomas',
        honras: 'Honras e certificações',
        linguagens: 'Linguagens',
        ferramentas: 'Frameworks e ferramentas',
        interesses: 'Áreas de interesse',
        tecnologias: 'Tecnologias',
        verGithub: 'Ver no GitHub',
        ampliar: 'Ampliar',
        fechar: 'Fechar',
        certificado: 'Certificado',
      },
      contato: { label: 'Contato', linha1: 'Tem uma vaga,', destaque: 'projeto ou ideia?' },
    },

    timeline: [
      {
        year: '2023 – 2024',
        place: 'Monte Alto',
        title: 'Primeiros trabalhos',
        description: 'Ajudante de fotógrafo e ajudante em restaurante durante o ensino médio.',
      },
      {
        year: '2023 – 2024',
        place: 'SENAI',
        title: 'Técnico em Desenvolvimento de Sistemas',
        description: 'Primeiro contato formal com programação, entre front-end e back-end.',
      },
      {
        year: '2025',
        place: 'Estratégia Militares',
        title: 'Cursinho, turma ITA',
        description: 'Ano dedicado à preparação para o vestibular do ITA, na turma voltada para o instituto.',
      },
      {
        year: '2026 – 2029',
        place: 'Insper',
        title: 'Bacharelado em Ciência da Computação',
        description: 'Aprovado com bolsa integral no processo seletivo.',
      },
      {
        year: '2026 – 2027',
        place: 'PIBIC-Tech',
        title: 'Bolsa de iniciação científica',
        description: 'Projeto aprovado para medir os impactos da IA generativa no aprendizado de programação.',
        current: true,
      },
    ],

    research: {
      title: 'Impactos da IA Generativa no Aprendizado de Programação',
      org: 'Insper',
      badge: 'Bolsa de iniciação científica (PIBIC-Tech) · ciclo 2026–2027',
      description:
        'Medindo como a IA generativa afeta programadores iniciantes, com foco na "ilusão de competência" relatada entre calouros de Ciência da Computação. Análise de dados do CodeBench, uma plataforma de ensino de programação, em Python, para identificar padrões de comportamento em como iniciantes escrevem e depuram seus primeiros programas.',
    },

    projects: [
      {
        title: 'Auditoria Cidadã dos Ônibus de SP',
        year: '2026',
        featured: true,
        description:
          'Plataforma pública que coleta a posição de todos os ônibus de São Paulo a cada 30 segundos e mostra se as linhas cumprem a programação oficial. Feita para o gabinete da vereadora Renata Falzoni, em equipe de cinco pessoas, na Sprint 26.2 do Insper.',
        overview: [
          'Os dados do transporte de São Paulo já são públicos, mas ficam espalhados e sem histórico. A plataforma grava a posição de toda a frota pela API Olho Vivo da SPTrans, guarda cada versão da programação oficial (GTFS) e cruza as duas coisas para calcular, por linha e em janelas de 15 minutos, quantas viagens foram cumpridas e quantas saíram no horário. O Núcleo de Dados do gabinete da vereadora Renata Falzoni usa esses números na fiscalização do serviço, e o gabinete gostou bastante do resultado.',
          'Fui o Scrum Master do time. Organizei o quadro com limites de WIP e medi toda semana o WIP, o lead time e o cycle time: foram 131 entregas em três semanas, com lead time mediano de 1,7 dia. As métricas mostraram um gargalo na revisão de código, que chegou a 12 cards na fila, e a conclusão foi colocar mais gente revisando. No código, construí a detecção diária de anomalias nos dados e coloquei a plataforma em produção na AWS.',
        ],
        highlights: [
          'Coleta da posição de toda a frota a cada 30 s, com histórico e dados brutos abertos em Parquet',
          'Indicadores de cumprimento de viagens e pontualidade por linha, com nível de confiança',
          'Detecção diária de 9 tipos de anomalia nos dados, calibrada com dados reais',
          'Deploy na AWS com HTTPS, backup diário com restauração testada e alertas',
          'Scrum Master: 131 entregas em 3 semanas, com WIP, lead time e cycle time medidos',
        ],
        images: [
          { src: assetUrl('onibus/auditoria-do-dia.jpg'), alt: 'Auditoria de um dia da linha 1036-10, com ICV e IPP', caption: 'Auditoria do dia: cada partida programada conferida' },
          { src: assetUrl('onibus/mapa-ao-vivo.jpg'), alt: 'Mapa ao vivo com os ônibus da linha 106A-10', caption: 'Mapa ao vivo da frota' },
          { src: assetUrl('onibus/time.jpg'), alt: 'Time do projeto na apresentação final', caption: 'Time do projeto na apresentação final' },
        ],
        tags: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'React', 'TypeScript', 'AWS', 'Docker'],
        link: '#',
      },
      {
        title: 'Origin Health — dashboard CONITEC',
        year: '2026',
        featured: true,
        description:
          'Plataforma que transforma a base da CONITEC em dashboards navegáveis, com análise assistida por IA. Entregue para a Origin Health em equipe de cinco pessoas.',
        overview: [
          'Plataforma que transforma a base da CONITEC — a comissão que avalia a incorporação de tecnologias no SUS — em dashboards navegáveis, com análise assistida por IA e rastreabilidade de uso. Entregue para a Origin Health, consultoria da área da saúde, em equipe de cinco pessoas.',
          'Atuei como Product Owner: era eu quem falava com o cliente e traduzia o que ele pedia para o time, ajudando a direcionar o trabalho no dia a dia. Todo mundo pegou um pouco de cada parte do código, e fui o principal responsável por colocar a aplicação no ar.',
        ],
        highlights: [
          'Dashboards por tema: impacto orçamentário, prazos, avaliações econômicas, consultas públicas e evidências científicas',
          'Upload de planilhas com validação e histórico de importação',
          'Chat de IA conectado ao vocabulário e aos dados da aplicação',
          'Autenticação com perfis de acesso e recortes por área da saúde',
          'Painel administrativo com gestão de usuários e análises de uso',
        ],
        images: [
          { src: assetUrl('origin/logo.png'), alt: 'Logo da Origin Health', caption: 'Origin Health, cliente do projeto' },
          { src: assetUrl('origin/01-login.png'), alt: 'Tela de entrada da plataforma', caption: 'Tela de entrada da plataforma' },
          { src: assetUrl('origin/Foto%20Time%20Origin%201.JPEG'), alt: 'Time do projeto Origin Health', caption: 'Time do projeto' },
          {
            src: assetUrl('origin/foto-cliente-origin-apresentacao.JPEG'),
            alt: 'Apresentação final do projeto Origin Health',
            caption: 'Apresentação final',
            fit: 'contain',
          },
        ],
        tags: ['React', 'FastAPI', 'PostgreSQL', 'pandas', 'Recharts'],
        link: '#',
      },
      {
        title: 'StoneTag',
        year: '2026',
        featured: true,
        description:
          'Aplicativo desktop que lê a etiqueta técnica de um bloco de rocha, corrige a orientação da foto e extrai o código do lote automaticamente. Construído sozinho para um cliente externo do setor.',
        overview: [
          'Aplicativo desktop construído sozinho para um cliente externo do setor de rochas: ele fotografa a etiqueta técnica de um bloco ou chapa, e o sistema corrige a orientação da imagem, extrai o código do lote via OCR e renomeia o arquivo automaticamente — substituindo um processo que antes era manual.',
          'A arquitetura separa responsabilidades em três partes: um worker local que faz OCR e correção de orientação, um servidor em FastAPI que cuida de autenticação, cotas de uso e integração com a LlamaCloud, e uma interface desktop — hoje em PySide6, com uma nova versão em React e Tauri em desenvolvimento. Também desenhei os fluxos de processamento para minimizar o uso de tokens de LLM, já que a extração cobra por chamada.',
        ],
        highlights: [
          'Correção automática da orientação da foto',
          'Extração do código do lote via OCR (Tesseract + LlamaCloud)',
          'Renomeação automática dos arquivos processados',
          'Servidor com autenticação e controle de cotas de uso',
          'Fluxo de processamento desenhado para reduzir o custo de tokens de LLM',
        ],
        images: [],
        tags: ['FastAPI', 'PySide6', 'Tesseract', 'LlamaCloud'],
        link: 'https://github.com/Luigiverderio/StoneTag',
      },
      {
        title: 'Ensina+',
        year: '2023 – 2024',
        featured: true,
        description:
          'Plataforma de estudos para vestibular criada como TCC no SESI/SENAI, em equipe, para a rede de alunos do SESI-SP.',
        overview: [
          'Plataforma de estudos para vestibular criada como trabalho de conclusão de curso no SESI/SENAI, ainda no ensino médio, em equipe com colegas dos cursos técnicos de Desenvolvimento de Sistemas e de Multimídia.',
          'O projeto partiu de um problema concreto: os alunos do SESI dependiam de plataformas externas para estudar por fora da escola. O Ensina+ traz isso para dentro da própria rede — videoaulas por disciplina, fórum entre alunos e professores, correção de redação, acompanhamento individual de desempenho e um painel de gestão para professores e coordenação.',
        ],
        highlights: [
          'Videoaulas organizadas por disciplina',
          'Fórum entre alunos e professores',
          'Correção de redação com devolutiva estruturada',
          'Acompanhamento individual de desempenho',
          'Painel de gestão para professores e coordenação',
        ],
        images: [
          { src: assetUrl('ensina/home.jpg'), alt: 'Home do aluno no Ensina+', caption: 'Home do aluno, com acompanhamento de progresso' },
          { src: assetUrl('ensina/login.jpg'), alt: 'Tela de login do Ensina+', caption: 'Página de login' },
          { src: assetUrl('ensina/disciplinas.jpg'), alt: 'Tela de disciplinas do Ensina+', caption: 'Disciplinas por área de conhecimento' },
          { src: assetUrl('ensina/painel.jpg'), alt: 'Painel administrativo do Ensina+', caption: 'Painel administrativo' },
        ],
        tags: ['Laravel', 'Blade', 'Filament', 'MySQL', 'Tailwind'],
        link: 'https://github.com/Luigiverderio/ensina-mais',
      },
    ],

    leadership: [
      {
        title: 'Líder de sala, eleito dois semestres seguidos',
        org: 'Insper',
        period: '2026 – atual',
        highlight: true,
        description:
          'A turma me elegeu no primeiro semestre e me reelegeu no segundo. Sou o canal entre os alunos e a faculdade em tudo que é acadêmico e administrativo.',
      },
      {
        title: 'InsperSEC — grupo de segurança estudantil',
        org: 'Insper',
        period: '2026 – atual',
        description:
          'Atualmente no Blue Team (defesa), anteriormente no Red Team (ofensiva). Conduziu um estudo de injeção de SQL em ambiente controlado — reconhecimento, exploração e escalonamento de privilégios — e redigiu o relatório formal.',
      },
      {
        title: 'Diretório Acadêmico',
        org: 'Insper',
        period: '2026 – atual',
        description: 'Representando os interesses dos estudantes perante a instituição.',
      },
      {
        title: 'Cofundador, startup em estágio inicial',
        org: 'Projeto próprio',
        period: '2026 – atual',
        description:
          'Construindo soluções de moradia para estudantes que se mudam para perto do campus, com mais dois sócios.',
      },
    ],

    skills: {
      languages: ['Python', 'JavaScript', 'PHP', 'SQL', 'HTML', 'CSS'],
      tools: ['FastAPI', 'React', 'Laravel', 'Tailwind', 'PostgreSQL', 'pandas', 'LlamaParse', 'Git & GitHub', 'Figma'],
      interests: ['IA na educação', 'Análise de dados', 'Cibersegurança'],
      languagesSpoken: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'B2' },
        { name: 'Francês', level: 'A1' },
      ],
    },

    honors: [
      { title: 'Olimpíada Brasileira de Geografia (OBG)', placement: '2º lugar', detail: 'Estado de São Paulo', year: '2024' },
      { title: 'Olimpíada Brasileira de Robótica (OBR)', placement: '4º em SP', detail: 'Equipe SESI T-Rex · 22º no Brasil', year: '2023' },
      { title: 'Olimpíada Nacional de História do Brasil (ONHB)', placement: '3ª fase', detail: 'Classificado', year: '2024' },
      { title: 'Técnico em Desenvolvimento de Sistemas', detail: 'SENAI', year: '2024' },
      { title: 'Formação Avançada em Power BI', detail: 'SENAI', year: '2023' },
    ],
  },

  en: {
    profile: {
      ...comum,
      introduction: 'I deliver modern, up-to-date web solutions tailored to each project.',
      aboutLead: 'Computer Science student at Insper, on a full scholarship.',
      aboutParagraphs: [
        `I am ${idadeAtual()} years old and started my degree in 2026. I split my time between building web systems and academic research on how artificial intelligence affects the way people learn to program.`,
        'My undergraduate research, approved under the PIBIC-Tech programme, investigates how generative AI affects students who are learning to program. The starting point was my own experience: I solved exercises with the help of AI believing I had understood the content and, when I tried to redo them unaided, realised I had not learned it. I then began to notice the same pattern among classmates.',
        'I am also part of InsperSEC, the university security group. I started on the Red Team, focused on offence, and today I am on the Blue Team, responsible for defence. What motivates me in this field is the practical consequence of failures: when a system is poorly built, the person who bears the cost is the end user.',
        'Alongside two other partners, I am co-founding a student housing project. The initiative came from a difficulty I faced when moving from the countryside to study in São Paulo, when I saw how hard it is to find good housing close to campus.',
      ],
    },

    ui: {
      idioma: { rotulo: 'Switch to Portuguese', curto: 'PT' },
      brand: 'Back to top',
      navAria: 'Main navigation',
      railAria: 'Section navigation',
      nav: { sobre: 'About', pesquisa: 'Research', projetos: 'Projects', atuacao: 'Involvement', cta: "Let's talk" },
      rail: {
        inicio: 'Home',
        sobre: 'About',
        pesquisa: 'Research',
        projetos: 'Projects',
        atuacao: 'Involvement',
        skills: 'Skills',
        contato: 'Contact',
      },
      hero: {
        saudacao: "Hi, I'm",
        frase: 'I build for the web.',
        verProjetos: 'See projects',
        contato: 'Get in touch',
        explore: 'Explore',
        fotoAlt: 'Photo of Luigi Verdério',
      },
      secoes: {
        sobre: { label: 'Who I am', title: 'About Me' },
        pesquisa: { label: 'Undergraduate research', title: 'Research' },
        projetos: { label: 'Selected work', title: 'Projects' },
        atuacao: { label: 'Insper and beyond', title: 'Involvement' },
        skills: { label: 'Tools and languages', title: 'Skills' },
      },
      rotulos: {
        trajetoria: 'Path',
        idiomas: 'Languages',
        honras: 'Honours and certifications',
        linguagens: 'Programming languages',
        ferramentas: 'Frameworks and tools',
        interesses: 'Areas of interest',
        tecnologias: 'Technologies',
        verGithub: 'View on GitHub',
        ampliar: 'Enlarge',
        fechar: 'Close',
        certificado: 'Certificate',
      },
      contato: { label: 'Contact', linha1: 'Got a role,', destaque: 'project or idea?' },
    },

    timeline: [
      {
        year: '2023 – 2024',
        place: 'Monte Alto',
        title: 'First jobs',
        description: "Photographer's assistant and restaurant helper during secondary school.",
      },
      {
        year: '2023 – 2024',
        place: 'SENAI',
        title: 'Technical degree in Systems Development',
        description: 'First formal contact with programming, across front end and back end.',
      },
      {
        year: '2025',
        place: 'Estratégia Militares',
        title: 'Prep course, ITA track',
        description: 'A year dedicated to preparing for the ITA entrance exam, in the class focused on the institute.',
      },
      {
        year: '2026 – 2029',
        place: 'Insper',
        title: 'BSc in Computer Science',
        description: 'Admitted with a full scholarship.',
      },
      {
        year: '2026 – 2027',
        place: 'PIBIC-Tech',
        title: 'Undergraduate research grant',
        description: 'Project approved to measure the impact of generative AI on learning to program.',
        current: true,
      },
    ],

    research: {
      title: 'Impacts of Generative AI on Learning to Program',
      org: 'Insper',
      badge: 'Undergraduate research grant (PIBIC-Tech) · 2026–2027 cycle',
      description:
        'Measuring how generative AI affects novice programmers, centred on the illusion of competence reported among first-year Computer Science students. Analysing data from CodeBench, a programming-learning platform, in Python, to find behavioural patterns in how beginners write and debug their first programs.',
    },

    projects: [
      {
        title: 'Citizen Audit of São Paulo Buses',
        year: '2026',
        featured: true,
        description:
          "A public platform that records the position of every bus in São Paulo every 30 seconds and shows whether each line keeps to the official schedule. Built for city councillor Renata Falzoni's office by a five-person team during Insper's Sprint 26.2.",
        overview: [
          "São Paulo's transport data is already public, but it is scattered and has no history. The platform stores the position of the whole fleet through SPTrans's Olho Vivo API, keeps every version of the official schedule (GTFS) and matches the two to calculate, per line and in 15-minute windows, how many trips were run and how many left on time. The data team in councillor Renata Falzoni's office uses these figures to oversee the service, and the office was very pleased with the result.",
          'I was the Scrum Master. I set up the board with WIP limits and tracked WIP, lead time and cycle time every week: 131 deliveries in three weeks, with a median lead time of 1.7 days. The metrics exposed a code review bottleneck, with the review queue reaching 12 cards, and the takeaway was to put more people on review. In the code, I built the daily data anomaly detection and deployed the platform to AWS.',
        ],
        highlights: [
          'Fleet positions collected every 30 s, with history and open raw data in Parquet',
          'Trip completion and punctuality indicators per line, each with a confidence level',
          'Daily detection of 9 types of data anomaly, calibrated against real data',
          'AWS deployment with HTTPS, daily backups with a tested restore, and alerts',
          'Scrum Master: 131 deliveries in 3 weeks, with WIP, lead time and cycle time tracked',
        ],
        images: [
          { src: assetUrl('onibus/auditoria-do-dia.jpg'), alt: 'Daily audit of line 1036-10, with trip completion and punctuality', caption: 'Daily audit: every scheduled departure checked' },
          { src: assetUrl('onibus/mapa-ao-vivo.jpg'), alt: 'Live map with the buses of line 106A-10', caption: 'Live fleet map' },
          { src: assetUrl('onibus/time.jpg'), alt: 'Project team at the final presentation', caption: 'The team at the final presentation' },
        ],
        tags: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'React', 'TypeScript', 'AWS', 'Docker'],
        link: '#',
      },
      {
        title: 'Origin Health — CONITEC dashboard',
        year: '2026',
        featured: true,
        description:
          "A platform that turns CONITEC's database into navigable dashboards with AI-assisted analysis. Delivered to Origin Health by a five-person team.",
        overview: [
          "A platform that turns the database of CONITEC — the commission that evaluates the incorporation of technologies into Brazil's public health system — into navigable dashboards, with AI-assisted analysis and usage traceability. Delivered to Origin Health, a healthcare consultancy, by a five-person team.",
          'I acted as Product Owner: I was the one talking to the client and translating their requests to the team, helping steer the day-to-day work. Everyone touched a bit of every part of the code, and I was the person mainly responsible for getting the application deployed.',
        ],
        highlights: [
          'Dashboards by theme: budget impact, timelines, economic evaluations, public consultations and scientific evidence',
          'Spreadsheet upload with validation and import history',
          "AI chat connected to the application's vocabulary and data",
          'Authentication with access profiles and filtering by health area',
          'Admin panel with user management and usage analytics',
        ],
        images: [
          { src: assetUrl('origin/logo.png'), alt: 'Origin Health logo', caption: 'Origin Health, the project client' },
          { src: assetUrl('origin/01-login.png'), alt: 'Platform sign-in screen', caption: 'Platform sign-in screen' },
          { src: assetUrl('origin/Foto%20Time%20Origin%201.JPEG'), alt: 'Origin Health project team', caption: 'The project team' },
          {
            src: assetUrl('origin/foto-cliente-origin-apresentacao.JPEG'),
            alt: 'Final presentation of the Origin Health project',
            caption: 'Final presentation',
            fit: 'contain',
          },
        ],
        tags: ['React', 'FastAPI', 'PostgreSQL', 'pandas', 'Recharts'],
        link: '#',
      },
      {
        title: 'StoneTag',
        year: '2026',
        featured: true,
        description:
          'A desktop application that reads the technical label on a stone block, corrects the photo orientation and extracts the batch code automatically. Built on my own for an external client.',
        overview: [
          'A desktop application I built on my own for an external client in the stone industry: they photograph the technical label of a block or slab, and the system corrects the image orientation, extracts the batch code via OCR and renames the file automatically — replacing what used to be a manual process.',
          'The architecture splits responsibilities into three parts: a local worker that handles OCR and orientation correction, a FastAPI server that takes care of authentication, usage quotas and LlamaCloud integration, and a desktop interface — currently in PySide6, with a new version in React and Tauri under development. I also designed the processing flows to minimise LLM token usage, since extraction is charged per call.',
        ],
        highlights: [
          'Automatic correction of photo orientation',
          'Batch code extraction via OCR (Tesseract + LlamaCloud)',
          'Automatic renaming of processed files',
          'Server with authentication and usage quota control',
          'Processing flow designed to reduce LLM token cost',
        ],
        images: [],
        tags: ['FastAPI', 'PySide6', 'Tesseract', 'LlamaCloud'],
        link: 'https://github.com/Luigiverderio/StoneTag',
      },
      {
        title: 'Ensina+',
        year: '2023 – 2024',
        featured: true,
        description:
          'An exam-prep platform built as a capstone project at SESI/SENAI, in a team, for the SESI-SP student network.',
        overview: [
          'An exam-prep platform built as a capstone project at SESI/SENAI, while still in secondary school, in a team with classmates from the Systems Development and Multimedia technical courses.',
          'The project started from a concrete problem: SESI students relied on external platforms to study outside school. Ensina+ brings that inside the network — video lessons by subject, a forum between students and teachers, essay review, individual progress tracking and a management panel for teachers and coordinators.',
        ],
        highlights: [
          'Video lessons organised by subject',
          'Forum between students and teachers',
          'Essay review with structured feedback',
          'Individual progress tracking',
          'Management panel for teachers and coordinators',
        ],
        images: [
          { src: assetUrl('ensina/home.jpg'), alt: 'Ensina+ student home', caption: 'Student home, with progress tracking' },
          { src: assetUrl('ensina/login.jpg'), alt: 'Ensina+ login screen', caption: 'Login page' },
          { src: assetUrl('ensina/disciplinas.jpg'), alt: 'Ensina+ subjects screen', caption: 'Subjects by field of knowledge' },
          { src: assetUrl('ensina/painel.jpg'), alt: 'Ensina+ admin panel', caption: 'Admin panel' },
        ],
        tags: ['Laravel', 'Blade', 'Filament', 'MySQL', 'Tailwind'],
        link: 'https://github.com/Luigiverderio/ensina-mais',
      },
    ],

    leadership: [
      {
        title: 'Class representative, elected two terms in a row',
        org: 'Insper',
        period: '2026 – present',
        highlight: true,
        description:
          'My cohort elected me in the first term and re-elected me in the second. I am the channel between students and the faculty on everything academic and administrative.',
      },
      {
        title: 'InsperSEC — student security group',
        org: 'Insper',
        period: '2026 – present',
        description:
          'Currently on the Blue Team (defence), previously on the Red Team (offence). Ran a SQL injection study in a controlled environment — reconnaissance, exploitation and privilege escalation — and wrote the formal report.',
      },
      {
        title: 'Student union',
        org: 'Insper',
        period: '2026 – present',
        description: 'Representing student interests to the institution.',
      },
      {
        title: 'Co-founder, early-stage venture',
        org: 'Own project',
        period: '2026 – present',
        description:
          'Building housing solutions for students who move near campus, with two other partners.',
      },
    ],

    skills: {
      languages: ['Python', 'JavaScript', 'PHP', 'SQL', 'HTML', 'CSS'],
      tools: ['FastAPI', 'React', 'Laravel', 'Tailwind', 'PostgreSQL', 'pandas', 'LlamaParse', 'Git & GitHub', 'Figma'],
      interests: ['AI in education', 'Data analysis', 'Cybersecurity'],
      languagesSpoken: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'B2' },
        { name: 'French', level: 'A1' },
      ],
    },

    honors: [
      { title: 'Brazilian Geography Olympiad (OBG)', placement: '2nd place', detail: 'State of São Paulo', year: '2024' },
      { title: 'Brazilian Robotics Olympiad (OBR)', placement: '4th in SP', detail: 'SESI T-Rex team · 22nd nationally', year: '2023' },
      { title: 'Brazilian National History Olympiad (ONHB)', placement: 'Round 3', detail: 'Qualified', year: '2024' },
      { title: 'Technical degree in Systems Development', detail: 'SENAI', year: '2024' },
      { title: 'Advanced Training in Power BI', detail: 'SENAI', year: '2023' },
    ],
  },
}
