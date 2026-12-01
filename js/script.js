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

    'k-xp': "Where I've worked", 't-xp': 'Experience',
    'xp-sm-t': 'Social Media Student Worker', 'xp-sm-d': 'Nov 2026 – Present',
    'xp-sm-p': "Create and schedule content highlighting the School of Liberal Arts and Sciences' students, faculty and events across its social media channels to increase engagement with the PBA community.",
    'xp-web-t': 'Web Designer &amp; Developer', 'xp-web-d': 'Aug 2025 – Present',
    'xp-web-p': 'Build and maintain university websites in WordPress, HTML and CSS, partnering with departments across campus. Built a Python/Flask tool that streamlines web change requests: it checks each requested edit against the live page, validates deadlines, and routes requests to the web team. I also write articles for PBA News.',
    'xp-inter-t': 'AI &amp; Software Engineering Intern', 'xp-inter-d': 'May – Aug 2026',
    'xp-inter-p': 'Developed an internal AI agent that lets teams query operational and product metrics in natural language, and worked on LLM-based applications.',
    'xp-wcoc-t': 'Web Developer &amp; Event Manager', 'xp-wcoc-d': 'Aug – Dec 2025',
    'xp-wcoc-p': 'Designed and maintained the official Beautyman Cup website. Managed event logistics, registrations, and coordination to support a successful charity tennis tournament that promotes health and longevity.',
    'xp-eng-t': 'Computer Science Intern', 'xp-eng-d': 'Jul – Sep 2025',
    'xp-eng-p': "Developed AI-powered features for the company's website and app, and debugged and deployed Python code.",
    'xp-ritz-t': 'Business Intern', 'xp-ritz-loc': 'Remote', 'xp-ritz-d': 'Jun – Aug 2025',
    'xp-ritz-p': 'Supported business administration and digital initiatives by contributing to brand design, improving the website, managing social media accounts, and editing multilingual video content to increase audience reach and engagement.',
    'xp-cga-t': 'Pickleball Instructor', 'xp-cga-d': 'Apr – Jul 2023',
    'xp-cga-p': "Provided high-quality lessons to players of all skill levels, organized tournaments for adults and children, and maintained a positive and engaging learning environment. Also designed and built the arena's website.",
    'xp-pv-t': 'Business Administrator', 'xp-pv-d': 'Jan 2020 – Present',
    'xp-pv-p': 'Manage operations for 40+ rental properties, increasing occupancy by 19.5% through financial analysis, marketing, contract management, and customer communication.',
    'xp-cc-t': 'Tennis Coach',
    'xp-cc-p': 'Trained players of various ages and skill levels, focusing on technical development, physical conditioning, and match strategy.',
    'xp-ds-t': 'Dog Sitter',
    'xp-ds-p': 'Provided reliable pet care services, including feeding, playing, and walking, while ensuring animal safety and building trust with pet owners through clear communication and responsibility.',

    'k-projects': "Things I've built", 't-projects': 'Projects',
    'proj-btn': 'View on GitHub', 'proj-ss-note': 'Source private · showcase repo',
    'proj-ss-p': 'Turns spreadsheets and bank statements into interactive financial dashboards. The AI never calculates numbers: all math runs in pandas.',
    'proj-loc-p': 'Full-stack line-of-credit tracker with daily interest accrual, a balance chart and a branch map, on a Node/Express + MySQL REST API with bcrypt auth.',
    'proj-ten-p': 'Relational database for ATP tennis analytics (2015–2024): one schema in MySQL 8.0 and Microsoft Access, a Python ETL and 16 analytical SQL views.',
    'proj-sol-p': 'Real-time 3D solar system with GLSL shaders, Phong lighting, textured planets, a procedural starfield and elliptical orbits.',

    'k-skills': 'What I work with', 't-skills': 'Skills',
    'sk-lang': 'Languages', 'sk-fw': 'Frameworks &amp; Libraries', 'sk-ai': 'AI &amp; Data',
    'sk-cloud': 'Cloud &amp; DevOps', 'sk-db': 'Databases', 'sk-web': 'Web &amp; Graphics', 'sk-genai': 'Generative AI / LLMs',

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

    'k-about': 'Who I am', 't-about': 'About Me',
    'about-p1': "I'm originally from Belo Horizonte, Brazil, and live in West Palm Beach, Florida. I completed my B.S. in Computer Science with a minor in Business Administration at Palm Beach Atlantic University in three years, graduating Summa Cum Laude, and I'm now pursuing an M.S. in Computer Science (AI) there.",
    'about-p2': 'I have a strong passion for technology, statistics, and machine learning, which has driven my academic and professional pursuits in the field of computer science. Growing up in a family-owned real estate business also sparked my interest in business operations, marketing, and management.',
    'about-p3': "Outside the classroom, I'm the captain of PBA's NCAA Division II women's tennis team. I enjoy staying active through tennis, skiing, and many outdoor activities. In my free time, I also enjoy traveling, cooking, and spending quality time with family, friends, and animals.",
    'about-p4': "I'm looking for full-time Software Engineering, AI/ML, and Data roles starting July 2027.",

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

    'k-xp': 'Onde já trabalhei', 't-xp': 'Experiência',
    'xp-sm-t': 'Assistente de Mídias Sociais', 'xp-sm-d': 'nov 2026 – atual',
    'xp-sm-p': 'Crio e programo conteúdos que destacam os estudantes, professores e eventos da School of Liberal Arts and Sciences em seus canais de mídias sociais, para aumentar o engajamento com a comunidade da PBA.',
    'xp-web-t': 'Web Designer &amp; Desenvolvedora', 'xp-web-d': 'ago 2025 – atual',
    'xp-web-p': 'Desenvolvo e mantenho sites da universidade em WordPress, HTML e CSS, em parceria com departamentos de todo o campus. Criei uma ferramenta em Python/Flask que agiliza as solicitações de alteração no site: ela compara cada edição solicitada com a página publicada, valida os prazos e encaminha as solicitações para a equipe web. Também escrevo artigos para o PBA News.',
    'xp-inter-t': 'Estagiária de Engenharia de Software e IA', 'xp-inter-d': 'mai – ago 2026',
    'xp-inter-p': 'Desenvolvi um agente de IA interno que permite às equipes consultar métricas operacionais e de produto em linguagem natural, e trabalhei em aplicações baseadas em LLMs.',
    'xp-wcoc-t': 'Desenvolvedora Web &amp; Organizadora de Eventos', 'xp-wcoc-d': 'ago – dez 2025',
    'xp-wcoc-p': 'Criei e mantive o site oficial da Beautyman Cup. Gerenciei logística, inscrições e coordenação para apoiar um torneio beneficente de tênis que promove saúde e longevidade.',
    'xp-eng-t': 'Estagiária de Ciência da Computação', 'xp-eng-d': 'jul – set 2025',
    'xp-eng-p': 'Desenvolvi recursos com IA para o site e o aplicativo da empresa, além de depurar e implantar código Python.',
    'xp-ritz-t': 'Estagiária de Negócios', 'xp-ritz-loc': 'Remoto', 'xp-ritz-d': 'jun – ago 2025',
    'xp-ritz-p': 'Apoiei a administração de negócios e iniciativas digitais contribuindo com o design da marca, melhorando o site, gerenciando redes sociais e editando vídeos multilíngues para aumentar o alcance e o engajamento do público.',
    'xp-cga-t': 'Instrutora de Pickleball', 'xp-cga-d': 'abr – jul 2023',
    'xp-cga-p': 'Ministrei aulas de alta qualidade para jogadores de todos os níveis, organizei torneios para adultos e crianças e mantive um ambiente de aprendizado positivo e envolvente. Também criei e desenvolvi o site da arena.',
    'xp-pv-t': 'Administradora de Empresas', 'xp-pv-d': 'jan 2020 – atual',
    'xp-pv-p': 'Gerencio as operações de mais de 40 imóveis para locação, aumentando a ocupação em 19,5% por meio de análise financeira, marketing, gestão de contratos e comunicação com clientes.',
    'xp-cc-t': 'Professora de Tênis',
    'xp-cc-p': 'Treinei jogadores de diversas idades e níveis, com foco em desenvolvimento técnico, preparo físico e estratégia de jogo.',
    'xp-ds-t': 'Dog Sitter',
    'xp-ds-p': 'Prestei serviços confiáveis de cuidado de pets, incluindo alimentação, brincadeiras e passeios, garantindo a segurança dos animais e construindo confiança com os tutores por meio de comunicação clara e responsabilidade.',

    'k-projects': 'O que já construí', 't-projects': 'Projetos',
    'proj-btn': 'Ver no GitHub', 'proj-ss-note': 'Código privado · repositório de apresentação',
    'proj-ss-p': 'Transforma planilhas e extratos bancários em dashboards financeiros interativos. A IA nunca calcula números: toda a matemática roda em pandas.',
    'proj-loc-p': 'Sistema full-stack de controle de linha de crédito com juros diários, gráfico de saldo e mapa de agências, sobre uma API REST em Node/Express + MySQL com autenticação bcrypt.',
    'proj-ten-p': 'Banco de dados relacional para análise do tênis profissional da ATP (2015–2024): um mesmo esquema em MySQL 8.0 e Microsoft Access, ETL em Python e 16 views SQL analíticas.',
    'proj-sol-p': 'Sistema solar 3D em tempo real com shaders GLSL, iluminação Phong, planetas texturizados, céu estrelado procedural e órbitas elípticas.',

    'k-skills': 'Com o que trabalho', 't-skills': 'Habilidades',
    'sk-lang': 'Linguagens', 'sk-fw': 'Frameworks e Bibliotecas', 'sk-ai': 'IA e Dados',
    'sk-cloud': 'Nuvem e DevOps', 'sk-db': 'Bancos de Dados', 'sk-web': 'Web e Computação Gráfica', 'sk-genai': 'IA Generativa / LLMs',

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

    'k-about': 'Quem eu sou', 't-about': 'Sobre Mim',
    'about-p1': 'Sou de Belo Horizonte, Brasil, e moro em West Palm Beach, Flórida. Concluí meu Bacharelado em Ciência da Computação com Minor em Administração de Empresas na Palm Beach Atlantic University em três anos, com Summa Cum Laude, e agora curso o Mestrado em Ciência da Computação (IA) na mesma universidade.',
    'about-p2': 'Tenho grande paixão por tecnologia, estatística e machine learning, o que impulsiona minha trajetória acadêmica e profissional na área de ciência da computação. Crescer em uma empresa familiar do setor imobiliário também despertou meu interesse por operações de negócios, marketing e gestão.',
    'about-p3': 'Fora da sala de aula, sou capitã da equipe feminina de tênis da PBA na NCAA Divisão II. Gosto de me manter ativa com tênis, esqui e atividades ao ar livre. No tempo livre, também adoro viajar, cozinhar e passar bons momentos com família, amigos e animais.',
    'about-p4': 'Estou em busca de vagas full-time em Engenharia de Software, IA/ML e Dados a partir de julho de 2027.',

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

    'k-xp': 'Dónde he trabajado', 't-xp': 'Experiencia',
    'xp-sm-t': 'Asistente de Redes Sociales', 'xp-sm-d': 'nov 2026 – actualidad',
    'xp-sm-p': 'Creo y programo contenido que destaca a los estudiantes, profesores y eventos de la School of Liberal Arts and Sciences en sus redes sociales, para aumentar la participación de la comunidad de PBA.',
    'xp-web-t': 'Diseñadora y Desarrolladora Web', 'xp-web-d': 'ago 2025 – actualidad',
    'xp-web-p': 'Desarrollo y mantengo los sitios web de la universidad en WordPress, HTML y CSS, en colaboración con departamentos de todo el campus. Creé una herramienta en Python/Flask que agiliza las solicitudes de cambios web: compara cada edición solicitada con la página publicada, valida los plazos y deriva las solicitudes al equipo web. También escribo artículos para PBA News.',
    'xp-inter-t': 'Pasante de Ingeniería de Software e IA', 'xp-inter-d': 'may – ago 2026',
    'xp-inter-p': 'Desarrollé un agente de IA interno que permite a los equipos consultar métricas operativas y de producto en lenguaje natural, y trabajé en aplicaciones basadas en LLMs.',
    'xp-wcoc-t': 'Desarrolladora Web y Organizadora de Eventos', 'xp-wcoc-d': 'ago – dic 2025',
    'xp-wcoc-p': 'Diseñé y mantuve el sitio web oficial de la Beautyman Cup. Gestioné la logística, las inscripciones y la coordinación para apoyar un torneo benéfico de tenis que promueve la salud y la longevidad.',
    'xp-eng-t': 'Pasante de Ciencias de la Computación', 'xp-eng-d': 'jul – sep 2025',
    'xp-eng-p': 'Desarrollé funciones con IA para el sitio web y la aplicación de la empresa, y depuré y desplegué código Python.',
    'xp-ritz-t': 'Pasante de Negocios', 'xp-ritz-loc': 'Remoto', 'xp-ritz-d': 'jun – ago 2025',
    'xp-ritz-p': 'Apoyé la administración del negocio e iniciativas digitales contribuyendo al diseño de marca, mejorando el sitio web, gestionando redes sociales y editando videos multilingües para aumentar el alcance y la participación de la audiencia.',
    'xp-cga-t': 'Instructora de Pickleball', 'xp-cga-d': 'abr – jul 2023',
    'xp-cga-p': 'Impartí clases de alta calidad a jugadores de todos los niveles, organicé torneos para adultos y niños y mantuve un ambiente de aprendizaje positivo y motivador. También diseñé y desarrollé el sitio web de la arena.',
    'xp-pv-t': 'Administradora de Empresas', 'xp-pv-d': 'ene 2020 – actualidad',
    'xp-pv-p': 'Gestiono las operaciones de más de 40 propiedades en alquiler, aumentando la ocupación en un 19,5% mediante análisis financiero, marketing, gestión de contratos y comunicación con clientes.',
    'xp-cc-t': 'Entrenadora de Tenis',
    'xp-cc-p': 'Entrené a jugadores de distintas edades y niveles, con enfoque en desarrollo técnico, preparación física y estrategia de partido.',
    'xp-ds-t': 'Cuidadora de Perros',
    'xp-ds-p': 'Ofrecí servicios confiables de cuidado de mascotas, incluyendo alimentación, juegos y paseos, garantizando la seguridad de los animales y generando confianza con los dueños mediante una comunicación clara y responsabilidad.',

    'k-projects': 'Lo que he creado', 't-projects': 'Proyectos',
    'proj-btn': 'Ver en GitHub', 'proj-ss-note': 'Código privado · repositorio de presentación',
    'proj-ss-p': 'Convierte hojas de cálculo y extractos bancarios en dashboards financieros interactivos. La IA nunca calcula números: todas las cuentas se hacen en pandas.',
    'proj-loc-p': 'Gestor full-stack de líneas de crédito con interés diario, gráfico de saldo y mapa de sucursales, sobre una API REST en Node/Express + MySQL con autenticación bcrypt.',
    'proj-ten-p': 'Base de datos relacional para análisis del tenis profesional de la ATP (2015–2024): un mismo esquema en MySQL 8.0 y Microsoft Access, ETL en Python y 16 vistas SQL analíticas.',
    'proj-sol-p': 'Sistema solar 3D en tiempo real con shaders GLSL, iluminación Phong, planetas texturizados, cielo estrellado procedural y órbitas elípticas.',

    'k-skills': 'Con qué trabajo', 't-skills': 'Habilidades',
    'sk-lang': 'Lenguajes', 'sk-fw': 'Frameworks y Bibliotecas', 'sk-ai': 'IA y Datos',
    'sk-cloud': 'Nube y DevOps', 'sk-db': 'Bases de Datos', 'sk-web': 'Web y Gráficos', 'sk-genai': 'IA Generativa / LLMs',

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

    'k-about': 'Quién soy', 't-about': 'Sobre Mí',
    'about-p1': 'Soy de Belo Horizonte, Brasil, y vivo en West Palm Beach, Florida. Completé mi Grado en Ciencias de la Computación con Minor en Administración de Empresas en Palm Beach Atlantic University en tres años, con Summa Cum Laude, y ahora curso el Máster en Ciencias de la Computación (IA) en la misma universidad.',
    'about-p2': 'Siento una gran pasión por la tecnología, la estadística y el machine learning, lo que impulsa mi trayectoria académica y profesional en el campo de la computación. Crecer en una empresa familiar del sector inmobiliario también despertó mi interés por las operaciones de negocio, el marketing y la gestión.',
    'about-p3': 'Fuera del aula, soy capitana del equipo femenino de tenis de PBA en la División II de la NCAA. Me gusta mantenerme activa con el tenis, el esquí y actividades al aire libre. En mi tiempo libre también disfruto viajar, cocinar y pasar tiempo de calidad con mi familia, amigos y animales.',
    'about-p4': 'Busco puestos full-time en Ingeniería de Software, IA/ML y Datos a partir de julio de 2027.',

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
