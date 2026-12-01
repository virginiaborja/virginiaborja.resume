const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function store(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}
function recall(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

// ===== Theme toggle =====
const themeToggle = document.getElementById('themeToggle');

function syncThemeButton() {
  themeToggle.setAttribute('aria-pressed', String(root.getAttribute('data-theme') === 'dark'));
}
syncThemeButton();

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  store('theme', next);
  syncThemeButton();
});

// ===== Translations =====
const I18N = {
  en: {
    title: 'Virginia Borja — Résumé',
    'theme-label': 'Toggle dark mode',
    skip: 'Skip to content',
    'nav-xp': 'Experience', 'nav-projects': 'Projects', 'nav-skills': 'Skills', 'nav-edu': 'Education',
    'nav-courses': 'Courses', 'nav-lang': 'Languages', 'nav-awards': 'Awards', 'nav-about': 'About Me', 'nav-contact': 'Contact',
    avail: 'Open to full-time Software Engineering, AI/ML &amp; Data roles from July 2027',
    'stat1-t': "Bachelor's", 'stat1-s': 'Computer Science &amp; Business',
    'stat2-t': "Master's", 'stat2-s': 'Computer Science &amp; AI',
    'stat4-s': "D2 Women's Tennis Captain",
    'cta-email': 'Email me', 'cta-pdf': 'Download résumé (PDF)',
    roles: ['AI & Software Engineering', 'M.S. Computer Science (AI) Student', 'Web Designer & Developer', 'NCAA D2 Tennis Captain'],

    'k-xp': "Where I've worked", 't-xp': "Experience",
    'k-projects': "Things I've built", 't-projects': "Projects",
    'k-skills': "What I work with", 't-skills': "Skills",
    "et-pt": "Part-time",
    "et-int": "Internship",
    "et-sea": "Seasonal",
    "wm-onsite": "On-site",
    "wm-hybrid": "Hybrid",
    "wm-remote": "Remote",
    "loc-bh": "Belo Horizonte, Brazil",
    "loc-ls": "Lagoa Santa, Brazil",
    "xp-sm-t": "Social Media Student Worker",
    "xp-sm-d": "Nov 2026 – Present",
    "xp-sm-p": "Create and schedule content that highlights the School of Liberal Arts and Sciences' students, faculty, and events, sharing the School's stories across its social media channels to increase engagement and connect with the PBA community.",
    "xp-web-t": "Web Designer &amp; Developer",
    "xp-web-d": "Aug 2025 – Present",
    "xp-web-p": "Create, edit, and maintain university websites on WordPress using HTML and CSS, collaborating with departments across campus to improve the user experience. Built a Python/Flask tool that streamlines incoming web change requests: it guides staff through the request, checks the requested edit against the live page, validates deadlines, and routes finished requests to the web team. Also write news articles for PBA's website, turning campus stories into published web content.",
    "xp-pv-t": "Business Administrator",
    "xp-pv-d": "Jan 2020 – Present",
    "xp-pv-p": "Manage operations for 40+ rental properties, increasing rental occupancy by 19.5% through financial analysis, marketing improvements, and contract management. Prepare financial reports, draft contracts, handle banking matters, design marketing websites, and communicate directly with tenants and clients.",
    "xp-inter-t": "AI &amp; Software Engineering Intern",
    "xp-inter-d": "May 2026 – Aug 2026",
    "xp-inter-p": "Worked with the Product Engineering International team at the Miami office in Brickell Key as part of Inter &amp; Co's Summer Experience Program. Developed an internal AI agent that lets teams query operational and product metrics in natural language, using Python/FastAPI, Trino, Data Lake, and New Relic, with a React/Streamlit interface, deployed on AWS with GitLab CI/CD. Also built LLM-based applications and helped improve web applications through development, testing, and debugging with cross-functional teams.",
    "xp-wcoc-t": "Web Developer &amp; Event Manager",
    "xp-wcoc-d": "Aug 2025 – Dec 2025",
    "xp-wcoc-p": "Designed the official Beautyman Cup website while managing event logistics, registrations, and coordination to ensure a successful tennis tournament that promotes health and longevity.",
    "xp-eng-t": "Computer Science Intern",
    "xp-eng-d": "Jul 2025 – Sep 2025",
    "xp-eng-p": "Helped build and support AI-powered features for the company's website and app. Debugged and deployed Python code and managed infrastructure on AWS, GitHub, and Render to improve system functionality and performance.",
    "xp-ritz-t": "Business Intern",
    "xp-ritz-d": "Jun 2025 – Aug 2025",
    "xp-ritz-p": "Assisted in the administration of the business for Chris Como by contributing to brand design (including logo creation), improving the website, managing social media accounts, and editing videos into multiple languages to increase audience reach and engagement.",
    "xp-cga-t": "Pickleball Instructor",
    "xp-cga-d": "Apr 2023 – Jul 2023",
    "xp-cga-p": "Provided high-quality lessons to players of all skill levels, organized tournaments for adults and children, and maintained a positive and engaging learning environment. Also designed and developed the arena's website, giving the business its online presence.",
    "proj-btn": "View on GitHub",
    "proj-article": "Read the article",
    "proj-internal": "Internal tool",
    "proj-ss-d": "2026 – Present",
    "proj-ss-p": "Full-stack web app that turns spreadsheets and bank statements into interactive financial dashboards: nine templates, per-institution bank and broker parsers, PDF/PowerPoint export, and English/Portuguese support. Built with FastAPI, pandas and React/Vite. The AI never computes a number; all math is done in pandas. Source code is private.",
    "proj-ten-d": "Aug – Dec 2026",
    "proj-ten-p": "Final project for CSC 5023 Advanced Database Systems: a relational database for ATP tennis analytics (2015–2024). Designed one 3NF schema (13 tables, 16 relationships) and implemented it in both MySQL 8.0 and Microsoft Access, loaded 191,411 rows and wrote 16 analytical queries that return identical results on both platforms.",
    "proj-pba-d": "Aug 2025 – May 2026",
    "proj-pba-p": "Python/Flask web app that streamlines website change requests for PBA's web team. It guides staff through each request, checks the requested edit against the live page (BeautifulSoup), validates deadlines and emails, stores conversations in PostgreSQL, and routes finished requests to the team's Asana board.",
    "proj-sol-d": "Jan – May 2026",
    "proj-sol-p": "Real-time 3D solar system simulation in C++ and OpenGL, built for CSC 3503 Graphics Programming. Features GLSL shaders, Phong lighting, texture-mapped planets, a procedural starfield skybox, elliptical orbits based on NASA data, Saturn's rings, and free-fly and focus camera controls.",
    "proj-cat-h": "PBA's Code-a-thon",
    "proj-cat-d": "Mar 2026",
    "proj-cat-p": "Collaborated with a team of 13 students to redesign a live website used by 600+ users for a local outreach event, focusing on UI/UX, mobile responsiveness, and user experience.",
    "tag-resp": "Responsive design",
    "proj-loc-d": "Aug – Dec 2025",
    "proj-loc-p": "Full-stack app for managing a revolving line of credit, built for CSC 4303 Mobile Applications Development. JavaScript single-page app with daily interest accrual, a balance chart drawn on HTML Canvas, utilization recommendations and a Leaflet map. Node.js/Express + MySQL REST API with bcrypt password hashing and server-side login. Packaged as an Android app with Apache Cordova.",
    "sk-lang": "Languages",
    "sk-fw": "Frameworks &amp; Libraries",
    "sk-ai": "AI &amp; Data",
    "sk-cloud": "Cloud &amp; DevOps",
    "sk-db": "Databases",
    "sk-web": "Web &amp; Graphics",
    "sk-genai": "Generative AI / LLMs",
    "sk-rest": "REST APIs",
    "sk-dataviz": "Data Visualization",

    "tg-smm": "Social Media Marketing",
    "tg-content": "Content Writing",
    "tg-finan": "Financial Analysis",
    "tg-contract": "Contract Management",
    "tg-finrep": "Financial Reporting",
    "tg-webdesign": "Web Design",
    "tg-eventmgmt": "Event Management",
    "tg-eventplan": "Event Planning",
    "tg-debug": "Debugging",
    "tg-brand": "Brand Design",
    "tg-logo": "Logo Design",
    "tg-smmgmt": "Social Media Management",
    "tg-video": "Video Editing",
    "tg-webdev": "Web Development",

    'k-edu': "Where I've studied", 't-edu': 'Education',
    'edu-ms-b1': 'Expected May 2027',
    'edu-ms-h': 'M.S. in Computer Science (Artificial Intelligence)',
    'edu-ms-p': "Master of Science in Computer Science with a focus on Artificial Intelligence, pursued while competing in NCAA Division II women's tennis.",
    'edu-ms-f1': '<strong>Dates:</strong> May 2026 – May 2027 (expected)',
    'edu-bs-b3': 'Completed in 3 years',
    'edu-bs-h': 'B.S. in Computer Science, Minor in Business Administration',
    'edu-bs-p': "Completed the degree in three years with highest honors (Summa Cum Laude, gold) while competing as an NCAA Division II student-athlete on the women's tennis team.",
    'edu-bs-f1': '<strong>Major:</strong> Computer Science', 'edu-bs-f2': '<strong>Minor:</strong> Business Administration',
    'edu-bs-f3': '<strong>Dates:</strong> August 2023 – May 2026',

    'k-courses': "What I've taken", 't-courses': 'Courses',
    'tab-ug': 'Undergraduate', 'tab-g': 'Graduate',
    'sem1-n': 'Fall 2023', 'sem1-c': '8 courses', 'sem2-n': 'Spring 2024', 'sem2-c': '8 courses',
    'sem3-n': 'Fall 2024', 'sem3-c': '8 courses', 'sem4-n': 'Spring 2025', 'sem4-c': '9 courses',
    'sem5-n': 'Summer 2025', 'sem5-c': '6 courses', 'sem6-n': 'Fall 2025', 'sem6-c': '10 courses',
    'sem7-n': 'Spring 2026', 'sem7-c': '8 courses',
    'gsem1-n': 'Summer 2026', 'gsem1-c': '2 courses', 'gsem2-n': 'Fall 2026', 'gsem2-c': '4 courses',
    'gsem3-n': 'Spring 2027', 'gsem3-c': '4 courses',

    'k-lang': 'How I communicate', 't-lang': 'Languages',
    'lang1-n': 'Portuguese', 'lang1-l': 'Native', 'lang2-n': 'English', 'lang2-l': 'Fluent',
    'lang3-n': 'Spanish', 'lang3-l': 'Intermediate',

    'k-awards': "What I've earned", 't-awards': 'Awards',

    'k-about': "Who I am", 't-about': "About Me",
    "about-p1": "I'm originally from Brazil, now living in West Palm Beach, FL, and I speak Portuguese, English, and Spanish.",
    "about-p2": "I'm currently pursuing a Master of Science in Computer Science at Palm Beach Atlantic University, specializing in Artificial Intelligence, with an expected graduation in May 2027 (4.0 GPA). I also completed my Bachelor's in Computer Science with a minor in Business Administration at PBA in three years, graduating Summa Cum Laude (3.98 GPA).",
    "about-p3": "Through internships and professional experience, I've built a strong foundation in software engineering, artificial intelligence, and web development, along with business management experience. This summer at Inter &amp; Co, I developed an internal AI agent that answers questions about operational metrics in plain language and built LLM-based applications for the Product Engineering International team. At PBA, I build and maintain university websites and created a Python tool that streamlines web change requests, validating them against the live site and routing them to the web team.",
    "about-p4": "As an NCAA Division II tennis athlete and team captain, I've developed strong teamwork, leadership, discipline, and time management skills, qualities I bring into both academic and professional environments.",
    "about-p5": "I'm looking for full-time roles in software engineering, AI/ML, or data science starting July 2027, ideally in South Florida and open to relocation.",

    'k-contact': "Let's talk", 't-contact': 'Contact',
    'contact-intro': "Hiring for a full-time Software Engineering, AI/ML, or Data role starting July 2027? I'd love to hear from you.",
    'contact-phone-h': 'Phone', 'contact-email-h': 'Email',
    footer: '&copy; 2026 Virginia Borja. All rights reserved. Designed and built by <a href="https://virginiaborja.github.io/webdeveloper/">Virginia Borja</a>'
  },

  pt: {
    title: 'Virginia Borja — Currículo',
    'theme-label': 'Alternar modo escuro',
    skip: 'Pular para o conteúdo',
    'nav-xp': 'Experiência', 'nav-projects': 'Projetos', 'nav-skills': 'Habilidades', 'nav-edu': 'Formação',
    'nav-courses': 'Disciplinas', 'nav-lang': 'Idiomas', 'nav-awards': 'Prêmios', 'nav-about': 'Sobre Mim', 'nav-contact': 'Contato',
    avail: 'Disponível para vagas full-time em Engenharia de Software, IA/ML e Dados a partir de julho de 2027',
    'stat1-t': 'Bacharelado', 'stat1-s': 'Ciência da Computação &amp; Administração',
    'stat2-t': 'Mestrado', 'stat2-s': 'Ciência da Computação &amp; IA',
    'stat4-s': 'Capitã do Tênis Feminino D2',
    'cta-email': 'Enviar e-mail', 'cta-pdf': 'Baixar currículo (PDF)',
    roles: ['Engenharia de Software e IA', 'Mestranda em Ciência da Computação (IA)', 'Web Designer & Desenvolvedora', 'Capitã de Tênis NCAA D2'],

    'k-xp': "Onde já trabalhei", 't-xp': "Experiência",
    'k-projects': "O que já construí", 't-projects': "Projetos",
    'k-skills': "Com o que trabalho", 't-skills': "Habilidades",
    "et-pt": "Meio período",
    "et-int": "Estágio",
    "et-sea": "Temporário",
    "wm-onsite": "Presencial",
    "wm-hybrid": "Híbrido",
    "wm-remote": "Remoto",
    "loc-bh": "Belo Horizonte, Brasil",
    "loc-ls": "Lagoa Santa, Brasil",
    "xp-sm-t": "Assistente de Mídias Sociais",
    "xp-sm-d": "nov 2026 – atual",
    "xp-sm-p": "Crio e programo conteúdos que destacam os estudantes, professores e eventos da School of Liberal Arts and Sciences, compartilhando as histórias da escola em seus canais de mídias sociais para aumentar o engajamento e aproximá-la da comunidade da PBA.",
    "xp-web-t": "Web Designer &amp; Desenvolvedora",
    "xp-web-d": "ago 2025 – atual",
    "xp-web-p": "Crio, edito e mantenho sites da universidade em WordPress usando HTML e CSS, em colaboração com departamentos de todo o campus para melhorar a experiência do usuário. Desenvolvi uma ferramenta em Python/Flask que agiliza as solicitações de alteração no site: ela orienta os funcionários durante a solicitação, compara a edição pedida com a página publicada, valida os prazos e encaminha as solicitações concluídas para a equipe web. Também escrevo notícias para o site da PBA, transformando histórias do campus em conteúdo publicado.",
    "xp-pv-t": "Administradora de Empresas",
    "xp-pv-d": "jan 2020 – atual",
    "xp-pv-p": "Gerencio as operações de mais de 40 imóveis para locação, aumentando a taxa de ocupação em 19,5% por meio de análise financeira, melhorias de marketing e gestão de contratos. Elaboro relatórios financeiros, redijo contratos, cuido de questões bancárias, crio sites de marketing e me comunico diretamente com inquilinos e clientes.",
    "xp-inter-t": "Estagiária de Engenharia de Software e IA",
    "xp-inter-d": "mai 2026 – ago 2026",
    "xp-inter-p": "Trabalhei com a equipe de Product Engineering International no escritório de Miami, em Brickell Key, como parte do Summer Experience Program do Inter &amp; Co. Desenvolvi um agente de IA interno que permite às equipes consultar métricas operacionais e de produto em linguagem natural, usando Python/FastAPI, Trino, Data Lake e New Relic, com interface em React/Streamlit, implantado na AWS com GitLab CI/CD. Também criei aplicações baseadas em LLMs e ajudei a melhorar aplicações web com desenvolvimento, testes e depuração junto a equipes multifuncionais.",
    "xp-wcoc-t": "Desenvolvedora Web &amp; Organizadora de Eventos",
    "xp-wcoc-d": "ago 2025 – dez 2025",
    "xp-wcoc-p": "Criei o site oficial da Beautyman Cup e gerenciei logística, inscrições e coordenação do evento para garantir o sucesso de um torneio de tênis que promove saúde e longevidade.",
    "xp-eng-t": "Estagiária de Ciência da Computação",
    "xp-eng-d": "jul 2025 – set 2025",
    "xp-eng-p": "Ajudei a desenvolver e dar suporte a recursos com IA para o site e o aplicativo da empresa. Depurei e implantei código Python e gerenciei a infraestrutura na AWS, no GitHub e no Render para melhorar a funcionalidade e o desempenho do sistema.",
    "xp-ritz-t": "Estagiária de Negócios",
    "xp-ritz-d": "jun 2025 – ago 2025",
    "xp-ritz-p": "Auxiliei na administração dos negócios de Chris Como, contribuindo com o design da marca (incluindo a criação do logotipo), melhorando o site, gerenciando redes sociais e editando vídeos em vários idiomas para aumentar o alcance e o engajamento do público.",
    "xp-cga-t": "Instrutora de Pickleball",
    "xp-cga-d": "abr 2023 – jul 2023",
    "xp-cga-p": "Ministrei aulas de alta qualidade para jogadores de todos os níveis, organizei torneios para adultos e crianças e mantive um ambiente de aprendizado positivo e envolvente. Também criei e desenvolvi o site da arena, dando presença online ao negócio.",
    "proj-btn": "Ver no GitHub",
    "proj-article": "Ler o artigo",
    "proj-internal": "Ferramenta interna",
    "proj-ss-d": "2026 – atual",
    "proj-ss-p": "Aplicação web full-stack que transforma planilhas e extratos bancários em dashboards financeiros interativos: nove templates, parsers específicos por banco e corretora, exportação para PDF/PowerPoint e suporte a inglês e português. Desenvolvida com FastAPI, pandas e React/Vite. A IA nunca calcula nenhum número; toda a matemática é feita em pandas. O código-fonte é privado.",
    "proj-ten-d": "ago – dez 2026",
    "proj-ten-p": "Projeto final de CSC 5023 Advanced Database Systems: um banco de dados relacional para análise do tênis da ATP (2015–2024). Projetei um esquema único em 3FN (13 tabelas, 16 relacionamentos) e o implementei em MySQL 8.0 e Microsoft Access, carreguei 191.411 linhas e escrevi 16 consultas analíticas que retornam resultados idênticos nas duas plataformas.",
    "proj-pba-d": "ago 2025 – mai 2026",
    "proj-pba-p": "Aplicação web em Python/Flask que agiliza as solicitações de alteração no site para a equipe web da PBA. Ela orienta os funcionários em cada solicitação, compara a edição pedida com a página publicada (BeautifulSoup), valida prazos e e-mails, armazena as conversas em PostgreSQL e encaminha as solicitações concluídas para o quadro da equipe no Asana.",
    "proj-sol-d": "jan – mai 2026",
    "proj-sol-p": "Simulação 3D em tempo real do sistema solar em C++ e OpenGL, desenvolvida para CSC 3503 Graphics Programming. Inclui shaders GLSL, iluminação Phong, planetas com mapeamento de textura, skybox estrelado procedural, órbitas elípticas baseadas em dados da NASA, os anéis de Saturno e câmeras de voo livre e de foco.",
    "proj-cat-h": "Code-a-thon da PBA",
    "proj-cat-d": "mar 2026",
    "proj-cat-p": "Colaborei com uma equipe de 13 estudantes para redesenhar um site ativo usado por mais de 600 usuários em um evento comunitário, com foco em UI/UX, responsividade mobile e experiência do usuário.",
    "tag-resp": "Design responsivo",
    "proj-loc-d": "ago – dez 2025",
    "proj-loc-p": "Aplicação full-stack para gerenciar uma linha de crédito rotativo, desenvolvida para CSC 4303 Mobile Applications Development. Aplicação JavaScript de página única com juros diários, gráfico de saldo desenhado em HTML Canvas, recomendações de utilização e mapa com Leaflet. API REST em Node.js/Express + MySQL com hash de senhas em bcrypt e login no servidor. Empacotada como aplicativo Android com Apache Cordova.",
    "sk-lang": "Linguagens",
    "sk-fw": "Frameworks e Bibliotecas",
    "sk-ai": "IA e Dados",
    "sk-cloud": "Nuvem e DevOps",
    "sk-db": "Bancos de Dados",
    "sk-web": "Web e Computação Gráfica",
    "sk-genai": "IA Generativa / LLMs",
    "sk-rest": "APIs REST",
    "sk-dataviz": "Visualização de Dados",

    "tg-smm": "Marketing em Mídias Sociais",
    "tg-content": "Redação de Conteúdo",
    "tg-finan": "Análise Financeira",
    "tg-contract": "Gestão de Contratos",
    "tg-finrep": "Relatórios Financeiros",
    "tg-webdesign": "Web Design",
    "tg-eventmgmt": "Gestão de Eventos",
    "tg-eventplan": "Planejamento de Eventos",
    "tg-debug": "Depuração",
    "tg-brand": "Design de Marca",
    "tg-logo": "Design de Logotipo",
    "tg-smmgmt": "Gestão de Mídias Sociais",
    "tg-video": "Edição de Vídeo",
    "tg-webdev": "Desenvolvimento Web",

    'k-edu': 'Onde estudei', 't-edu': 'Formação',
    'edu-ms-b1': 'Previsão: maio de 2027',
    'edu-ms-h': 'Mestrado em Ciência da Computação (Inteligência Artificial)',
    'edu-ms-p': 'Mestrado em Ciência da Computação com foco em Inteligência Artificial, cursado enquanto compito no tênis feminino da NCAA Divisão II.',
    'edu-ms-f1': '<strong>Período:</strong> maio 2026 – maio 2027 (previsto)',
    'edu-bs-b3': 'Concluído em 3 anos',
    'edu-bs-h': 'Bacharelado em Ciência da Computação, Minor em Administração de Empresas',
    'edu-bs-p': 'Concluí o curso em três anos com a mais alta honraria (Summa Cum Laude, ouro) enquanto competia como atleta universitária da NCAA Divisão II na equipe feminina de tênis.',
    'edu-bs-f1': '<strong>Curso:</strong> Ciência da Computação', 'edu-bs-f2': '<strong>Minor:</strong> Administração de Empresas',
    'edu-bs-f3': '<strong>Período:</strong> agosto 2023 – maio 2026',

    'k-courses': 'O que já cursei', 't-courses': 'Disciplinas',
    'tab-ug': 'Graduação', 'tab-g': 'Pós-Graduação',
    'sem1-n': 'Outono 2023', 'sem1-c': '8 disciplinas', 'sem2-n': 'Primavera 2024', 'sem2-c': '8 disciplinas',
    'sem3-n': 'Outono 2024', 'sem3-c': '8 disciplinas', 'sem4-n': 'Primavera 2025', 'sem4-c': '9 disciplinas',
    'sem5-n': 'Verão 2025', 'sem5-c': '6 disciplinas', 'sem6-n': 'Outono 2025', 'sem6-c': '10 disciplinas',
    'sem7-n': 'Primavera 2026', 'sem7-c': '8 disciplinas',
    'gsem1-n': 'Verão 2026', 'gsem1-c': '2 disciplinas', 'gsem2-n': 'Outono 2026', 'gsem2-c': '4 disciplinas',
    'gsem3-n': 'Primavera 2027', 'gsem3-c': '4 disciplinas',

    'k-lang': 'Como me comunico', 't-lang': 'Idiomas',
    'lang1-n': 'Português', 'lang1-l': 'Nativo', 'lang2-n': 'Inglês', 'lang2-l': 'Fluente',
    'lang3-n': 'Espanhol', 'lang3-l': 'Intermediário',

    'k-awards': 'O que conquistei', 't-awards': 'Prêmios',

    'k-about': "Quem eu sou", 't-about': "Sobre Mim",
    "about-p1": "Sou do Brasil, moro em West Palm Beach, FL, e falo português, inglês e espanhol.",
    "about-p2": "Atualmente curso o Mestrado em Ciência da Computação na Palm Beach Atlantic University, com especialização em Inteligência Artificial e conclusão prevista para maio de 2027 (GPA 4.0). Também concluí meu Bacharelado em Ciência da Computação com Minor em Administração de Empresas na PBA em três anos, com Summa Cum Laude (GPA 3.98).",
    "about-p3": "Por meio de estágios e experiência profissional, construí uma base sólida em engenharia de software, inteligência artificial e desenvolvimento web, além de experiência em gestão de negócios. Neste verão, no Inter &amp; Co, desenvolvi um agente de IA interno que responde perguntas sobre métricas operacionais em linguagem simples e criei aplicações baseadas em LLMs para a equipe de Product Engineering International. Na PBA, desenvolvo e mantenho os sites da universidade e criei uma ferramenta em Python que agiliza as solicitações de alteração no site, validando-as em relação ao site publicado e encaminhando-as para a equipe web.",
    "about-p4": "Como atleta de tênis da NCAA Divisão II e capitã da equipe, desenvolvi fortes habilidades de trabalho em equipe, liderança, disciplina e gestão do tempo, qualidades que levo tanto para o ambiente acadêmico quanto para o profissional.",
    "about-p5": "Busco vagas full-time em engenharia de software, IA/ML ou ciência de dados a partir de julho de 2027, preferencialmente no sul da Flórida e com disponibilidade para mudança.",

    'k-contact': 'Vamos conversar', 't-contact': 'Contato',
    'contact-intro': 'Contratando para uma vaga full-time em Engenharia de Software, IA/ML ou Dados a partir de julho de 2027? Vou adorar conversar.',
    'contact-phone-h': 'Telefone', 'contact-email-h': 'E-mail',
    footer: '&copy; 2026 Virginia Borja. Todos os direitos reservados. Desenvolvido por <a href="https://virginiaborja.github.io/webdeveloper/index-pt.html">Virginia Borja</a>'
  },

  es: {
    title: 'Virginia Borja — Currículum',
    'theme-label': 'Cambiar modo oscuro',
    skip: 'Saltar al contenido',
    'nav-xp': 'Experiencia', 'nav-projects': 'Proyectos', 'nav-skills': 'Habilidades', 'nav-edu': 'Educación',
    'nav-courses': 'Asignaturas', 'nav-lang': 'Idiomas', 'nav-awards': 'Premios', 'nav-about': 'Sobre Mí', 'nav-contact': 'Contacto',
    avail: 'Disponible para puestos full-time en Ingeniería de Software, IA/ML y Datos desde julio de 2027',
    'stat1-t': 'Grado', 'stat1-s': 'Ciencias de la Computación y Administración',
    'stat2-t': 'Máster', 'stat2-s': 'Ciencias de la Computación e IA',
    'stat4-s': 'Capitana de Tenis Femenino D2',
    'cta-email': 'Enviar correo', 'cta-pdf': 'Descargar currículum (PDF)',
    roles: ['Ingeniería de Software e IA', 'Estudiante de Máster en Computación (IA)', 'Diseñadora y Desarrolladora Web', 'Capitana de Tenis NCAA D2'],

    'k-xp': "Dónde he trabajado", 't-xp': "Experiencia",
    'k-projects': "Lo que he creado", 't-projects': "Proyectos",
    'k-skills': "Con qué trabajo", 't-skills': "Habilidades",
    "et-pt": "Medio tiempo",
    "et-int": "Pasantía",
    "et-sea": "Temporal",
    "wm-onsite": "Presencial",
    "wm-hybrid": "Híbrido",
    "wm-remote": "Remoto",
    "loc-bh": "Belo Horizonte, Brasil",
    "loc-ls": "Lagoa Santa, Brasil",
    "xp-sm-t": "Asistente de Redes Sociales",
    "xp-sm-d": "nov 2026 – actualidad",
    "xp-sm-p": "Creo y programo contenido que destaca a los estudiantes, profesores y eventos de la School of Liberal Arts and Sciences, compartiendo las historias de la escuela en sus redes sociales para aumentar la participación y conectar con la comunidad de PBA.",
    "xp-web-t": "Diseñadora y Desarrolladora Web",
    "xp-web-d": "ago 2025 – actualidad",
    "xp-web-p": "Creo, edito y mantengo los sitios web de la universidad en WordPress con HTML y CSS, en colaboración con departamentos de todo el campus para mejorar la experiencia del usuario. Desarrollé una herramienta en Python/Flask que agiliza las solicitudes de cambios web: guía al personal durante la solicitud, compara la edición solicitada con la página publicada, valida los plazos y deriva las solicitudes completas al equipo web. También escribo noticias para el sitio web de PBA, convirtiendo historias del campus en contenido publicado.",
    "xp-pv-t": "Administradora de Empresas",
    "xp-pv-d": "ene 2020 – actualidad",
    "xp-pv-p": "Gestiono las operaciones de más de 40 propiedades en alquiler, aumentando la ocupación en un 19,5% mediante análisis financiero, mejoras de marketing y gestión de contratos. Preparo informes financieros, redacto contratos, gestiono asuntos bancarios, diseño sitios web de marketing y me comunico directamente con inquilinos y clientes.",
    "xp-inter-t": "Pasante de Ingeniería de Software e IA",
    "xp-inter-d": "may 2026 – ago 2026",
    "xp-inter-p": "Trabajé con el equipo de Product Engineering International en la oficina de Miami, en Brickell Key, como parte del Summer Experience Program de Inter &amp; Co. Desarrollé un agente de IA interno que permite a los equipos consultar métricas operativas y de producto en lenguaje natural, con Python/FastAPI, Trino, Data Lake y New Relic, una interfaz en React/Streamlit y despliegue en AWS con GitLab CI/CD. También creé aplicaciones basadas en LLMs y ayudé a mejorar aplicaciones web mediante desarrollo, pruebas y depuración con equipos multifuncionales.",
    "xp-wcoc-t": "Desarrolladora Web y Organizadora de Eventos",
    "xp-wcoc-d": "ago 2025 – dic 2025",
    "xp-wcoc-p": "Diseñé el sitio web oficial de la Beautyman Cup y gestioné la logística, las inscripciones y la coordinación del evento para asegurar el éxito de un torneo de tenis que promueve la salud y la longevidad.",
    "xp-eng-t": "Pasante de Ciencias de la Computación",
    "xp-eng-d": "jul 2025 – sep 2025",
    "xp-eng-p": "Ayudé a desarrollar y dar soporte a funciones con IA para el sitio web y la aplicación de la empresa. Depuré y desplegué código Python y gestioné la infraestructura en AWS, GitHub y Render para mejorar la funcionalidad y el rendimiento del sistema.",
    "xp-ritz-t": "Pasante de Negocios",
    "xp-ritz-d": "jun 2025 – ago 2025",
    "xp-ritz-p": "Colaboré en la administración del negocio de Chris Como, contribuyendo al diseño de marca (incluida la creación del logotipo), mejorando el sitio web, gestionando redes sociales y editando videos en varios idiomas para aumentar el alcance y la participación de la audiencia.",
    "xp-cga-t": "Instructora de Pickleball",
    "xp-cga-d": "abr 2023 – jul 2023",
    "xp-cga-p": "Impartí clases de alta calidad a jugadores de todos los niveles, organicé torneos para adultos y niños y mantuve un ambiente de aprendizaje positivo y motivador. También diseñé y desarrollé el sitio web de la arena, dándole presencia en línea al negocio.",
    "proj-btn": "Ver en GitHub",
    "proj-article": "Leer el artículo",
    "proj-internal": "Herramienta interna",
    "proj-ss-d": "2026 – actualidad",
    "proj-ss-p": "Aplicación web full-stack que convierte hojas de cálculo y extractos bancarios en dashboards financieros interactivos: nueve plantillas, parsers por banco y bróker, exportación a PDF/PowerPoint y soporte en inglés y portugués. Desarrollada con FastAPI, pandas y React/Vite. La IA nunca calcula ningún número; todas las cuentas se hacen en pandas. El código fuente es privado.",
    "proj-ten-d": "ago – dic 2026",
    "proj-ten-p": "Proyecto final de CSC 5023 Advanced Database Systems: una base de datos relacional para análisis del tenis de la ATP (2015–2024). Diseñé un único esquema en 3FN (13 tablas, 16 relaciones) y lo implementé en MySQL 8.0 y Microsoft Access, cargué 191.411 filas y escribí 16 consultas analíticas que devuelven resultados idénticos en ambas plataformas.",
    "proj-pba-d": "ago 2025 – may 2026",
    "proj-pba-p": "Aplicación web en Python/Flask que agiliza las solicitudes de cambios del sitio web para el equipo web de PBA. Guía al personal en cada solicitud, compara la edición solicitada con la página publicada (BeautifulSoup), valida plazos y correos electrónicos, guarda las conversaciones en PostgreSQL y deriva las solicitudes completas al tablero de Asana del equipo.",
    "proj-sol-d": "ene – may 2026",
    "proj-sol-p": "Simulación 3D en tiempo real del sistema solar en C++ y OpenGL, desarrollada para CSC 3503 Graphics Programming. Incluye shaders GLSL, iluminación Phong, planetas con mapeo de texturas, un skybox estrellado procedural, órbitas elípticas basadas en datos de la NASA, los anillos de Saturno y controles de cámara libre y de enfoque.",
    "proj-cat-h": "Code-a-thon de PBA",
    "proj-cat-d": "mar 2026",
    "proj-cat-p": "Colaboré con un equipo de 13 estudiantes para rediseñar un sitio web activo usado por más de 600 usuarios en un evento comunitario, con enfoque en UI/UX, adaptabilidad móvil y experiencia de usuario.",
    "tag-resp": "Diseño responsivo",
    "proj-loc-d": "ago – dic 2025",
    "proj-loc-p": "Aplicación full-stack para gestionar una línea de crédito rotativa, desarrollada para CSC 4303 Mobile Applications Development. Aplicación JavaScript de una sola página con interés diario, un gráfico de saldo dibujado en HTML Canvas, recomendaciones de uso y un mapa con Leaflet. API REST en Node.js/Express + MySQL con hash de contraseñas bcrypt e inicio de sesión en el servidor. Empaquetada como app Android con Apache Cordova.",
    "sk-lang": "Lenguajes",
    "sk-fw": "Frameworks y Bibliotecas",
    "sk-ai": "IA y Datos",
    "sk-cloud": "Nube y DevOps",
    "sk-db": "Bases de Datos",
    "sk-web": "Web y Gráficos",
    "sk-genai": "IA Generativa / LLMs",
    "sk-rest": "APIs REST",
    "sk-dataviz": "Visualización de Datos",

    "tg-smm": "Marketing en Redes Sociales",
    "tg-content": "Redacción de Contenido",
    "tg-finan": "Análisis Financiero",
    "tg-contract": "Gestión de Contratos",
    "tg-finrep": "Informes Financieros",
    "tg-webdesign": "Diseño Web",
    "tg-eventmgmt": "Gestión de Eventos",
    "tg-eventplan": "Planificación de Eventos",
    "tg-debug": "Depuración",
    "tg-brand": "Diseño de Marca",
    "tg-logo": "Diseño de Logotipos",
    "tg-smmgmt": "Gestión de Redes Sociales",
    "tg-video": "Edición de Video",
    "tg-webdev": "Desarrollo Web",

    'k-edu': 'Dónde he estudiado', 't-edu': 'Educación',
    'edu-ms-b1': 'Previsto: mayo de 2027',
    'edu-ms-h': 'Máster en Ciencias de la Computación (Inteligencia Artificial)',
    'edu-ms-p': 'Máster en Ciencias de la Computación con enfoque en Inteligencia Artificial, cursado mientras compito en el tenis femenino de la División II de la NCAA.',
    'edu-ms-f1': '<strong>Fechas:</strong> mayo 2026 – mayo 2027 (previsto)',
    'edu-bs-b3': 'Completado en 3 años',
    'edu-bs-h': 'Grado en Ciencias de la Computación, Minor en Administración de Empresas',
    'edu-bs-p': 'Completé la carrera en tres años con los más altos honores (Summa Cum Laude, oro) mientras competía como atleta de la División II de la NCAA en el equipo femenino de tenis.',
    'edu-bs-f1': '<strong>Carrera:</strong> Ciencias de la Computación', 'edu-bs-f2': '<strong>Minor:</strong> Administración de Empresas',
    'edu-bs-f3': '<strong>Fechas:</strong> agosto 2023 – mayo 2026',

    'k-courses': 'Lo que he cursado', 't-courses': 'Asignaturas',
    'tab-ug': 'Grado', 'tab-g': 'Posgrado',
    'sem1-n': 'Otoño 2023', 'sem1-c': '8 asignaturas', 'sem2-n': 'Primavera 2024', 'sem2-c': '8 asignaturas',
    'sem3-n': 'Otoño 2024', 'sem3-c': '8 asignaturas', 'sem4-n': 'Primavera 2025', 'sem4-c': '9 asignaturas',
    'sem5-n': 'Verano 2025', 'sem5-c': '6 asignaturas', 'sem6-n': 'Otoño 2025', 'sem6-c': '10 asignaturas',
    'sem7-n': 'Primavera 2026', 'sem7-c': '8 asignaturas',
    'gsem1-n': 'Verano 2026', 'gsem1-c': '2 asignaturas', 'gsem2-n': 'Otoño 2026', 'gsem2-c': '4 asignaturas',
    'gsem3-n': 'Primavera 2027', 'gsem3-c': '4 asignaturas',

    'k-lang': 'Cómo me comunico', 't-lang': 'Idiomas',
    'lang1-n': 'Portugués', 'lang1-l': 'Nativo', 'lang2-n': 'Inglés', 'lang2-l': 'Fluido',
    'lang3-n': 'Español', 'lang3-l': 'Intermedio',

    'k-awards': 'Lo que he logrado', 't-awards': 'Premios',

    'k-about': "Quién soy", 't-about': "Sobre Mí",
    "about-p1": "Soy de Brasil, vivo en West Palm Beach, FL, y hablo portugués, inglés y español.",
    "about-p2": "Actualmente curso el Máster en Ciencias de la Computación en Palm Beach Atlantic University, con especialización en Inteligencia Artificial y graduación prevista para mayo de 2027 (GPA 4.0). También completé mi Grado en Ciencias de la Computación con Minor en Administración de Empresas en PBA en tres años, con Summa Cum Laude (GPA 3.98).",
    "about-p3": "A través de pasantías y experiencia profesional, he construido una base sólida en ingeniería de software, inteligencia artificial y desarrollo web, además de experiencia en gestión empresarial. Este verano, en Inter &amp; Co, desarrollé un agente de IA interno que responde preguntas sobre métricas operativas en lenguaje sencillo y creé aplicaciones basadas en LLMs para el equipo de Product Engineering International. En PBA, desarrollo y mantengo los sitios web de la universidad y creé una herramienta en Python que agiliza las solicitudes de cambios web, validándolas con el sitio publicado y derivándolas al equipo web.",
    "about-p4": "Como atleta de tenis de la División II de la NCAA y capitana del equipo, he desarrollado sólidas habilidades de trabajo en equipo, liderazgo, disciplina y gestión del tiempo, cualidades que aplico tanto en el ámbito académico como en el profesional.",
    "about-p5": "Busco puestos full-time en ingeniería de software, IA/ML o ciencia de datos a partir de julio de 2027, preferiblemente en el sur de Florida y con disponibilidad para reubicarme.",

    'k-contact': 'Hablemos', 't-contact': 'Contacto',
    'contact-intro': '¿Buscas cubrir un puesto full-time en Ingeniería de Software, IA/ML o Datos a partir de julio de 2027? Me encantará conversar.',
    'contact-phone-h': 'Teléfono', 'contact-email-h': 'Correo',
    footer: '&copy; 2026 Virginia Borja. Todos los derechos reservados. Diseñado y desarrollado por <a href="https://virginiaborja.github.io/webdeveloper/">Virginia Borja</a>'
  }
};

// ===== Typewriter tagline =====
const typewriter = document.getElementById('typewriter');
let roles = I18N.en.roles;
let roleIndex = 0, charIndex = 0, deleting = false, typeTimer = null;

function type() {
  const current = roles[roleIndex];
  typewriter.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    typeTimer = setTimeout(type, 60);
  } else if (!deleting) {
    deleting = true;
    typeTimer = setTimeout(type, 2000);
  } else if (charIndex > 0) {
    charIndex--;
    typeTimer = setTimeout(type, 28);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeTimer = setTimeout(type, 350);
  }
}

function restartTypewriter() {
  clearTimeout(typeTimer);
  if (reduceMotion) { typewriter.textContent = roles[0]; return; }
  roleIndex = 0; charIndex = 0; deleting = false;
  type();
}

// ===== Language switcher =====
const langSwitch = document.getElementById('langSwitch');
const LANG_ATTR = { en: 'en', pt: 'pt-BR', es: 'es' };
let currentLang = I18N[recall('lang')] ? recall('lang') : 'en';

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  root.lang = LANG_ATTR[lang];
  document.title = dict.title;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.innerHTML = val;
  });
  document.querySelector('[data-i18n="roles-sr"]').textContent = dict.roles.join(', ');
  themeToggle.setAttribute('aria-label', dict['theme-label']);
  themeToggle.title = dict['theme-label'];
  langSwitch.querySelectorAll('button').forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  store('lang', lang);
  roles = dict.roles;
  restartTypewriter();
  markExternalLinks();
}

langSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-lang]');
  if (btn && btn.dataset.lang !== currentLang) applyLang(btn.dataset.lang);
});

// ===== External links open in a new tab =====
function markExternalLinks() {
  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
  });
}

applyLang(currentLang);

// ===== Reveal on scroll (staggered) =====
const revealTargets = document.querySelectorAll('.reveal, .lang');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 50}ms`;
    revealObserver.observe(el);
  });
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}

// ===== Scroll-spy: highlight the section in view =====
const navAnchors = document.querySelectorAll('.nav-links a');
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((a) => {
        const on = a.getAttribute('href') === `#${entry.target.id}`;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

navAnchors.forEach((a) => {
  const s = document.querySelector(a.getAttribute('href'));
  if (s) spyObserver.observe(s);
});

// ===== Mobile hamburger =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('show', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => setMenu(!navLinks.classList.contains('show')));
navLinks.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('show')) { setMenu(false); hamburger.focus(); }
});

// ===== Course tabs =====
const tabButtons = document.querySelectorAll('.tab-btn');
function selectTab(btn) {
  tabButtons.forEach((b) => {
    const on = b === btn;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', String(on));
    b.tabIndex = on ? 0 : -1;
    document.getElementById(b.dataset.tab).classList.toggle('active', on);
  });
}
tabButtons.forEach((btn, i) => {
  btn.tabIndex = btn.classList.contains('active') ? 0 : -1;
  btn.addEventListener('click', () => selectTab(btn));
  btn.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabButtons[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length];
    selectTab(next);
    next.focus();
  });
});

// ===== Back to top =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  document.querySelector('.brand').focus({ preventScroll: true });
});
