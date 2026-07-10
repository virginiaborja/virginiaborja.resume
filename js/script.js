// ===== Theme toggle (remembers choice, follows system preference by default) =====
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

// ===== Translations =====
const I18N = {
  en: {
    'nav-skills': 'Skills', 'nav-xp': 'Experience', 'nav-projects': 'Projects', 'nav-edu': 'Education',
    'nav-courses': 'Courses', 'nav-lang': 'Languages', 'nav-awards': 'Awards', 'nav-about': 'About Me', 'nav-contact': 'Contact',
    'stat1-t': "Bachelor's", 'stat1-s': 'Computer Science &amp; Business',
    'stat2-t': "Master's", 'stat2-s': 'Computer Science &amp; AI',
    'stat4-s': "D2 Women's Tennis",
    'cta-email': '✉️ Email Me',
    'k-skills': 'What I do', 't-skills': 'Skills',
    'skill1-h': 'Programming', 'skill2-h': 'Website Development',
    'skill4-h': 'Business Administration', 'skill4-p': 'Experienced with marketing, management, property rentals, banking operations, and drafting contracts.',
    'skill5-h': 'Data Analysis &amp; Statistics', 'skill5-p': 'Skilled in analyzing data sets, interpreting statistical results, and generating insights.',
    'skill6-h': 'Design &amp; Media Creation', 'skill6-p': 'Proficient with Canva for graphic and logo design, as well as video editing for digital content creation.',
    'skill7-h': 'Time Management', 'skill7-p': 'Efficient in balancing priorities and maintaining a structured schedule as an NCAA student-athlete.',
    'skill8-h': 'Teamwork &amp; Leadership', 'skill8-p': 'Experienced in team collaboration and leading initiatives in athletic, academic, and professional environments.',
    'skill9-h': 'Problem-solving', 'skill9-p': 'Strong ability to resolve complex issues, optimize processes, and find efficient solutions.',
    'k-xp': "Where I've worked", 't-xp': 'Experience',
    'xp1-t': 'Summer Intern', 'xp1-p': "Intern in the Summer Experience Program with the Product Engineering International team at Inter's Miami office, supporting software development and AI-driven initiatives in fintech, including LLM-based applications and digital product solutions.",
    'xp2-t': 'Web Designer &amp; AI Developer', 'xp2-p': 'Developed, edited, and maintained university websites using WordPress as part of the Web Design team. Designed and implemented a Python-based AI solution to automate workflows and improve operational efficiency across university departments.',
    'xp3-t': 'Web Developer &amp; Event Manager', 'xp3-p': 'Designed and maintained the official Beautyman Cup website. Managed event logistics, registrations, and coordination to support a successful charity tennis tournament that promotes health and longevity.',
    'xp4-t': 'Computer Science Intern', 'xp4-p': 'Supported AI-driven web and application features by developing, debugging, and deploying code. Managed cloud infrastructure using AWS, GitHub, and Render, and integrated backend logic with front-end components to improve application reliability and performance.',
    'xp5-t': 'Business Intern', 'xp5-p': 'Supported business administration and digital initiatives by contributing to brand design, improving the website, managing social media accounts, and editing multilingual video content to increase audience reach and engagement.',
    'xp6-t': 'Business Administrator', 'xp6-p': 'Managed operations for 40+ properties, increasing rentals by 19.5% through financial analysis, marketing improvements, contract management, and customer communication while resolving banking and operational matters.',
    'xp7-t': 'Tennis Coach', 'xp7-p': 'Trained players of various ages and skill levels, focusing on technical development, physical conditioning, and match strategy.',
    'xp8-t': 'Pickleball Instructor', 'xp8-p': 'Provided high-quality lessons to players of all skill levels, organized tournaments for adults and children, and maintained a positive and engaging learning environment.',
    'xp9-t': 'Dog Sitter', 'xp9-p': 'Provided reliable pet care services, including feeding, playing, and walking, while ensuring animal safety and building trust with pet owners through clear communication and responsibility.',
    'k-projects': "Things I've built", 't-projects': 'Projects',
    'proj1-h': 'My Artificial Intelligence', 'proj1-p': 'Created and implemented a Python-based AI solution leveraging ChatGPT to analyze and approve web requests using university data, automate decision support, and improve workflow efficiency across university departments.',
    'proj2-h': 'My Website', 'proj2-p': 'Designed and developed responsive, user-focused websites for personal portfolios, professional resumes, brands, and businesses using HTML, CSS, and WordPress.',
    'proj3-p': 'Collaborated with a team of 13 students to redesign a live website used by 600+ users for a local outreach event, focusing on UI/UX, mobile responsiveness, and user experience.',
    'proj3-link': "PBA's Code-a-thon Article →",
    'k-edu': "Where I've studied", 't-edu': 'Education',
    'edu1-h': 'B.S. in Computer Science, Minor in Business Administration — PBA',
    'edu1-p': "Bachelor of Science in Computer Science with a Minor in Business Administration at Palm Beach Atlantic University. Completed the degree in three years with highest honors (Summa Cum Laude, gold) while competing as an NCAA Division II student-athlete on the women's tennis team.",
    'edu1-f1': '<strong>Major:</strong> Computer Science', 'edu1-f2': '<strong>Minor:</strong> Business Administration', 'edu1-f3': '<strong>Dates:</strong> August 2023 – May 2026',
    'edu2-badge': '🎓 In Progress',
    'edu2-h': 'M.S. in Computer Science &amp; Artificial Intelligence — PBA',
    'edu2-p': "Masters of Science in Computer Science and Artificial Intelligence at Palm Beach Atlantic University. Accelerated program designed to be completed in 1.5 years while competing as an NCAA athlete on the women's tennis team.",
    'edu2-f1': '<strong>Masters:</strong> Computer Science', 'edu2-f2': '<strong>Dates:</strong> May 2026 – May 2027',
    'k-courses': "What I've taken", 't-courses': 'Courses',
    'tab-ug': 'Undergraduate', 'tab-g': 'Graduate',
    'sem1-n': 'Fall 2023', 'sem1-c': '8 courses', 'sem2-n': 'Spring 2024', 'sem2-c': '8 courses',
    'sem3-n': 'Fall 2024', 'sem3-c': '8 courses', 'sem4-n': 'Spring 2025', 'sem4-c': '9 courses',
    'sem5-n': 'Summer 2025', 'sem5-c': '6 courses', 'sem6-n': 'Fall 2025', 'sem6-c': '10 courses',
    'sem7-n': 'Spring 2026', 'sem7-c': '8 courses',
    'gsem1-n': 'Summer 2026', 'gsem1-c': '2 courses', 'gsem2-n': 'Fall 2026', 'gsem2-c': '4 courses',
    'gsem3-n': 'Spring 2027', 'gsem3-c': '4 courses',
    'k-lang': 'How I communicate', 't-lang': 'Languages',
    'lang1-n': '🇧🇷 Portuguese', 'lang1-l': 'Native', 'lang2-n': '🇺🇸 English', 'lang2-l': 'Fluent',
    'lang3-n': '🇪🇸 Spanish', 'lang3-l': 'Intermediate',
    'k-awards': "What I've earned", 't-awards': 'Awards',
    'k-about': 'Who I am', 't-about': 'About Me',
    'about-p1': 'I am originally from Belo Horizonte, Brazil, and currently live in West Palm Beach, Florida, where I completed my Bachelor of Science in Computer Science with a minor in Business Administration and am now pursuing an M.S. in Computer Science &amp; Artificial Intelligence at Palm Beach Atlantic University.',
    'about-p2': 'I have a strong passion for technology, statistics, and machine learning, which has driven my academic and professional pursuits in the field of computer science. Growing up in a family-owned real estate business also sparked my interest in business operations, marketing, and management.',
    'about-p3': "Outside of academics, I am an NCAA student-athlete on PBA's women's tennis team. I enjoy staying active through tennis, skiing, and many outdoor activities. In my free time, I also enjoy traveling, cooking, and spending quality time with family, friends, and animals.",
    'k-contact': "Let's talk", 't-contact': 'Contact',
    'contact-phone-h': 'Phone', 'contact-email-h': 'Email',
    'footer': '&copy; 2026 Virginia Borja. All rights reserved. Designed by: <a href="https://virginiaborja.github.io/webdeveloper/">Virginia Borja</a>',
    roles: ['Computer Science Graduate Student', 'AI & Software Developer', 'Web Designer', 'NCAA D2 Student-Athlete']
  },

  pt: {
    'nav-skills': 'Habilidades', 'nav-xp': 'Experiência', 'nav-projects': 'Projetos', 'nav-edu': 'Formação',
    'nav-courses': 'Disciplinas', 'nav-lang': 'Idiomas', 'nav-awards': 'Prêmios', 'nav-about': 'Sobre Mim', 'nav-contact': 'Contato',
    'stat1-t': 'Bacharelado', 'stat1-s': 'Ciência da Computação &amp; Administração',
    'stat2-t': 'Mestrado', 'stat2-s': 'Ciência da Computação &amp; IA',
    'stat4-s': 'Tênis Feminino D2',
    'cta-email': '✉️ Envie um E-mail',
    'k-skills': 'O que eu faço', 't-skills': 'Habilidades',
    'skill1-h': 'Programação', 'skill2-h': 'Desenvolvimento de Sites',
    'skill4-h': 'Administração de Empresas', 'skill4-p': 'Experiência com marketing, gestão, locação de imóveis, operações bancárias e elaboração de contratos.',
    'skill5-h': 'Análise de Dados &amp; Estatística', 'skill5-p': 'Habilidade em analisar conjuntos de dados, interpretar resultados estatísticos e gerar insights.',
    'skill6-h': 'Design &amp; Criação de Mídia', 'skill6-p': 'Proficiente em Canva para design gráfico e de logotipos, além de edição de vídeos para conteúdo digital.',
    'skill7-h': 'Gestão de Tempo', 'skill7-p': 'Eficiente em equilibrar prioridades e manter uma rotina organizada como atleta universitária da NCAA.',
    'skill8-h': 'Trabalho em Equipe &amp; Liderança', 'skill8-p': 'Experiência em colaboração em equipe e liderança de iniciativas em ambientes esportivos, acadêmicos e profissionais.',
    'skill9-h': 'Resolução de Problemas', 'skill9-p': 'Forte capacidade de resolver questões complexas, otimizar processos e encontrar soluções eficientes.',
    'k-xp': 'Onde já trabalhei', 't-xp': 'Experiência',
    'xp1-t': 'Estagiária de Verão', 'xp1-p': 'Estagiária do Summer Experience Program na equipe de Product Engineering International no escritório do Inter em Miami, apoiando o desenvolvimento de software e iniciativas de IA em fintech, incluindo aplicações com LLMs e soluções digitais.',
    'xp2-t': 'Web Designer &amp; Desenvolvedora de IA', 'xp2-p': 'Desenvolvi, editei e mantive sites universitários em WordPress como parte da equipe de Web Design. Projetei e implementei uma solução de IA em Python para automatizar fluxos de trabalho e melhorar a eficiência operacional entre os departamentos da universidade.',
    'xp3-t': 'Desenvolvedora Web &amp; Organizadora de Eventos', 'xp3-p': 'Criei e mantive o site oficial da Beautyman Cup. Gerenciei logística, inscrições e coordenação para apoiar um torneio beneficente de tênis que promove saúde e longevidade.',
    'xp4-t': 'Estagiária de Ciência da Computação', 'xp4-p': 'Apoiei recursos de web e aplicativos baseados em IA desenvolvendo, depurando e implantando código. Gerenciei infraestrutura em nuvem com AWS, GitHub e Render, e integrei lógica de backend com componentes de frontend para melhorar a confiabilidade e o desempenho.',
    'xp5-t': 'Estagiária de Negócios', 'xp5-p': 'Apoiei a administração de negócios e iniciativas digitais contribuindo com o design da marca, melhorando o site, gerenciando redes sociais e editando vídeos multilíngues para aumentar o alcance e o engajamento do público.',
    'xp6-t': 'Administradora de Empresas', 'xp6-p': 'Gerenciei as operações de mais de 40 imóveis, aumentando as locações em 19,5% por meio de análise financeira, melhorias de marketing, gestão de contratos e comunicação com clientes, além de resolver questões bancárias e operacionais.',
    'xp7-t': 'Professora de Tênis', 'xp7-p': 'Treinei jogadores de diversas idades e níveis, com foco em desenvolvimento técnico, preparo físico e estratégia de jogo.',
    'xp8-t': 'Instrutora de Pickleball', 'xp8-p': 'Ministrei aulas de alta qualidade para jogadores de todos os níveis, organizei torneios para adultos e crianças e mantive um ambiente de aprendizado positivo e envolvente.',
    'xp9-t': 'Dog Sitter', 'xp9-p': 'Prestei serviços confiáveis de cuidado de pets, incluindo alimentação, brincadeiras e passeios, garantindo a segurança dos animais e construindo confiança com os tutores por meio de comunicação clara e responsabilidade.',
    'k-projects': 'O que já construí', 't-projects': 'Projetos',
    'proj1-h': 'Minha Inteligência Artificial', 'proj1-p': 'Criei e implementei uma solução de IA em Python utilizando o ChatGPT para analisar e aprovar solicitações web com dados da universidade, automatizar o suporte à decisão e melhorar a eficiência dos fluxos de trabalho entre departamentos.',
    'proj2-h': 'Meu Site', 'proj2-p': 'Projetei e desenvolvi sites responsivos e centrados no usuário para portfólios pessoais, currículos profissionais, marcas e empresas usando HTML, CSS e WordPress.',
    'proj3-p': 'Colaborei com uma equipe de 13 estudantes para redesenhar um site ativo usado por mais de 600 usuários em um evento comunitário, com foco em UI/UX, responsividade mobile e experiência do usuário.',
    'proj3-link': 'Artigo do Code-a-thon da PBA →',
    'k-edu': 'Onde estudei', 't-edu': 'Formação',
    'edu1-h': 'Bacharelado em Ciência da Computação, Minor em Administração — PBA',
    'edu1-p': 'Bacharelado em Ciência da Computação com Minor em Administração de Empresas na Palm Beach Atlantic University. Concluí o curso em três anos com a mais alta honraria (Summa Cum Laude, ouro) enquanto competia como atleta universitária da NCAA Divisão II na equipe feminina de tênis.',
    'edu1-f1': '<strong>Curso:</strong> Ciência da Computação', 'edu1-f2': '<strong>Minor:</strong> Administração de Empresas', 'edu1-f3': '<strong>Período:</strong> Agosto 2023 – Maio 2026',
    'edu2-badge': '🎓 Em Andamento',
    'edu2-h': 'Mestrado em Ciência da Computação &amp; Inteligência Artificial — PBA',
    'edu2-p': 'Mestrado em Ciência da Computação e Inteligência Artificial na Palm Beach Atlantic University. Programa acelerado projetado para ser concluído em 1,5 ano enquanto compito como atleta da NCAA na equipe feminina de tênis.',
    'edu2-f1': '<strong>Mestrado:</strong> Ciência da Computação', 'edu2-f2': '<strong>Período:</strong> Maio 2026 – Maio 2027',
    'k-courses': 'O que já cursei', 't-courses': 'Disciplinas',
    'tab-ug': 'Graduação', 'tab-g': 'Pós-Graduação',
    'sem1-n': 'Outono 2023', 'sem1-c': '8 disciplinas', 'sem2-n': 'Primavera 2024', 'sem2-c': '8 disciplinas',
    'sem3-n': 'Outono 2024', 'sem3-c': '8 disciplinas', 'sem4-n': 'Primavera 2025', 'sem4-c': '9 disciplinas',
    'sem5-n': 'Verão 2025', 'sem5-c': '6 disciplinas', 'sem6-n': 'Outono 2025', 'sem6-c': '10 disciplinas',
    'sem7-n': 'Primavera 2026', 'sem7-c': '8 disciplinas',
    'gsem1-n': 'Verão 2026', 'gsem1-c': '2 disciplinas', 'gsem2-n': 'Outono 2026', 'gsem2-c': '4 disciplinas',
    'gsem3-n': 'Primavera 2027', 'gsem3-c': '4 disciplinas',
    'k-lang': 'Como me comunico', 't-lang': 'Idiomas',
    'lang1-n': '🇧🇷 Português', 'lang1-l': 'Nativo', 'lang2-n': '🇺🇸 Inglês', 'lang2-l': 'Fluente',
    'lang3-n': '🇪🇸 Espanhol', 'lang3-l': 'Intermediário',
    'k-awards': 'O que conquistei', 't-awards': 'Prêmios',
    'k-about': 'Quem eu sou', 't-about': 'Sobre Mim',
    'about-p1': 'Sou de Belo Horizonte, Brasil, e atualmente moro em West Palm Beach, Flórida, onde concluí meu Bacharelado em Ciência da Computação com Minor em Administração de Empresas e agora curso o Mestrado em Ciência da Computação &amp; Inteligência Artificial na Palm Beach Atlantic University.',
    'about-p2': 'Tenho grande paixão por tecnologia, estatística e machine learning, o que impulsiona minha trajetória acadêmica e profissional na área de ciência da computação. Crescer em uma empresa familiar do setor imobiliário também despertou meu interesse por operações de negócios, marketing e gestão.',
    'about-p3': 'Fora da vida acadêmica, sou atleta universitária da NCAA na equipe feminina de tênis da PBA. Gosto de me manter ativa com tênis, esqui e atividades ao ar livre. No tempo livre, também adoro viajar, cozinhar e passar bons momentos com família, amigos e animais.',
    'k-contact': 'Vamos conversar', 't-contact': 'Contato',
    'contact-phone-h': 'Telefone', 'contact-email-h': 'E-mail',
    'footer': '&copy; 2026 Virginia Borja. Todos os direitos reservados. Desenvolvido por: <a href="https://virginiaborja.github.io/webdeveloper/index-pt.html">Virginia Borja</a>',
    roles: ['Mestranda em Ciência da Computação', 'Desenvolvedora de IA & Software', 'Web Designer', 'Atleta Universitária NCAA D2']
  },

  es: {
    'nav-skills': 'Habilidades', 'nav-xp': 'Experiencia', 'nav-projects': 'Proyectos', 'nav-edu': 'Educación',
    'nav-courses': 'Asignaturas', 'nav-lang': 'Idiomas', 'nav-awards': 'Premios', 'nav-about': 'Sobre Mí', 'nav-contact': 'Contacto',
    'stat1-t': 'Grado', 'stat1-s': 'Ciencias de la Computación y Administración',
    'stat2-t': 'Máster', 'stat2-s': 'Ciencias de la Computación e IA',
    'stat4-s': 'Tenis Femenino D2',
    'cta-email': '✉️ Escríbeme',
    'k-skills': 'Lo que hago', 't-skills': 'Habilidades',
    'skill1-h': 'Programación', 'skill2-h': 'Desarrollo Web',
    'skill4-h': 'Administración de Empresas', 'skill4-p': 'Experiencia en marketing, gestión, alquiler de propiedades, operaciones bancarias y redacción de contratos.',
    'skill5-h': 'Análisis de Datos y Estadística', 'skill5-p': 'Habilidad para analizar conjuntos de datos, interpretar resultados estadísticos y generar información valiosa.',
    'skill6-h': 'Diseño y Creación de Medios', 'skill6-p': 'Dominio de Canva para diseño gráfico y de logotipos, además de edición de video para contenido digital.',
    'skill7-h': 'Gestión del Tiempo', 'skill7-p': 'Eficiente en equilibrar prioridades y mantener una agenda estructurada como atleta de la NCAA.',
    'skill8-h': 'Trabajo en Equipo y Liderazgo', 'skill8-p': 'Experiencia en colaboración en equipo y liderazgo de iniciativas en entornos deportivos, académicos y profesionales.',
    'skill9-h': 'Resolución de Problemas', 'skill9-p': 'Gran capacidad para resolver problemas complejos, optimizar procesos y encontrar soluciones eficientes.',
    'k-xp': 'Dónde he trabajado', 't-xp': 'Experiencia',
    'xp1-t': 'Pasante de Verano', 'xp1-p': 'Pasante del Summer Experience Program en el equipo de Product Engineering International en la oficina de Inter en Miami, apoyando el desarrollo de software e iniciativas de IA en fintech, incluyendo aplicaciones con LLMs y soluciones digitales.',
    'xp2-t': 'Diseñadora Web y Desarrolladora de IA', 'xp2-p': 'Desarrollé, edité y mantuve sitios web universitarios en WordPress como parte del equipo de Diseño Web. Diseñé e implementé una solución de IA en Python para automatizar flujos de trabajo y mejorar la eficiencia operativa en los departamentos de la universidad.',
    'xp3-t': 'Desarrolladora Web y Organizadora de Eventos', 'xp3-p': 'Diseñé y mantuve el sitio web oficial de la Beautyman Cup. Gestioné la logística, las inscripciones y la coordinación para apoyar un torneo benéfico de tenis que promueve la salud y la longevidad.',
    'xp4-t': 'Pasante de Ciencias de la Computación', 'xp4-p': 'Apoyé funciones web y de aplicaciones impulsadas por IA desarrollando, depurando y desplegando código. Gestioné infraestructura en la nube con AWS, GitHub y Render, e integré la lógica de backend con componentes de frontend para mejorar la fiabilidad y el rendimiento.',
    'xp5-t': 'Pasante de Negocios', 'xp5-p': 'Apoyé la administración del negocio e iniciativas digitales contribuyendo al diseño de marca, mejorando el sitio web, gestionando redes sociales y editando videos multilingües para aumentar el alcance y la participación de la audiencia.',
    'xp6-t': 'Administradora de Empresas', 'xp6-p': 'Gestioné las operaciones de más de 40 propiedades, aumentando los alquileres en un 19,5% mediante análisis financiero, mejoras de marketing, gestión de contratos y comunicación con clientes, resolviendo además asuntos bancarios y operativos.',
    'xp7-t': 'Entrenadora de Tenis', 'xp7-p': 'Entrené a jugadores de distintas edades y niveles, con enfoque en desarrollo técnico, preparación física y estrategia de partido.',
    'xp8-t': 'Instructora de Pickleball', 'xp8-p': 'Impartí clases de alta calidad a jugadores de todos los niveles, organicé torneos para adultos y niños y mantuve un ambiente de aprendizaje positivo y motivador.',
    'xp9-t': 'Cuidadora de Perros', 'xp9-p': 'Ofrecí servicios confiables de cuidado de mascotas, incluyendo alimentación, juegos y paseos, garantizando la seguridad de los animales y generando confianza con los dueños mediante una comunicación clara y responsabilidad.',
    'k-projects': 'Lo que he creado', 't-projects': 'Proyectos',
    'proj1-h': 'Mi Inteligencia Artificial', 'proj1-p': 'Creé e implementé una solución de IA en Python aprovechando ChatGPT para analizar y aprobar solicitudes web con datos universitarios, automatizar el apoyo a decisiones y mejorar la eficiencia de los flujos de trabajo entre departamentos.',
    'proj2-h': 'Mi Sitio Web', 'proj2-p': 'Diseñé y desarrollé sitios web responsivos y centrados en el usuario para portafolios personales, currículums profesionales, marcas y empresas usando HTML, CSS y WordPress.',
    'proj3-p': 'Colaboré con un equipo de 13 estudiantes para rediseñar un sitio web activo usado por más de 600 usuarios en un evento comunitario, con enfoque en UI/UX, adaptabilidad móvil y experiencia de usuario.',
    'proj3-link': 'Artículo del Code-a-thon de PBA →',
    'k-edu': 'Dónde he estudiado', 't-edu': 'Educación',
    'edu1-h': 'Grado en Ciencias de la Computación, Minor en Administración de Empresas — PBA',
    'edu1-p': 'Grado en Ciencias de la Computación con Minor en Administración de Empresas en Palm Beach Atlantic University. Completé la carrera en tres años con los más altos honores (Summa Cum Laude, oro) mientras competía como atleta de la División II de la NCAA en el equipo femenino de tenis.',
    'edu1-f1': '<strong>Carrera:</strong> Ciencias de la Computación', 'edu1-f2': '<strong>Minor:</strong> Administración de Empresas', 'edu1-f3': '<strong>Fechas:</strong> Agosto 2023 – Mayo 2026',
    'edu2-badge': '🎓 En Curso',
    'edu2-h': 'Máster en Ciencias de la Computación e Inteligencia Artificial — PBA',
    'edu2-p': 'Máster en Ciencias de la Computación e Inteligencia Artificial en Palm Beach Atlantic University. Programa acelerado diseñado para completarse en 1,5 años mientras compito como atleta de la NCAA en el equipo femenino de tenis.',
    'edu2-f1': '<strong>Máster:</strong> Ciencias de la Computación', 'edu2-f2': '<strong>Fechas:</strong> Mayo 2026 – Mayo 2027',
    'k-courses': 'Lo que he cursado', 't-courses': 'Asignaturas',
    'tab-ug': 'Grado', 'tab-g': 'Posgrado',
    'sem1-n': 'Otoño 2023', 'sem1-c': '8 asignaturas', 'sem2-n': 'Primavera 2024', 'sem2-c': '8 asignaturas',
    'sem3-n': 'Otoño 2024', 'sem3-c': '8 asignaturas', 'sem4-n': 'Primavera 2025', 'sem4-c': '9 asignaturas',
    'sem5-n': 'Verano 2025', 'sem5-c': '6 asignaturas', 'sem6-n': 'Otoño 2025', 'sem6-c': '10 asignaturas',
    'sem7-n': 'Primavera 2026', 'sem7-c': '8 asignaturas',
    'gsem1-n': 'Verano 2026', 'gsem1-c': '2 asignaturas', 'gsem2-n': 'Otoño 2026', 'gsem2-c': '4 asignaturas',
    'gsem3-n': 'Primavera 2027', 'gsem3-c': '4 asignaturas',
    'k-lang': 'Cómo me comunico', 't-lang': 'Idiomas',
    'lang1-n': '🇧🇷 Portugués', 'lang1-l': 'Nativo', 'lang2-n': '🇺🇸 Inglés', 'lang2-l': 'Fluido',
    'lang3-n': '🇪🇸 Español', 'lang3-l': 'Intermedio',
    'k-awards': 'Lo que he logrado', 't-awards': 'Premios',
    'k-about': 'Quién soy', 't-about': 'Sobre Mí',
    'about-p1': 'Soy de Belo Horizonte, Brasil, y actualmente vivo en West Palm Beach, Florida, donde completé mi Grado en Ciencias de la Computación con Minor en Administración de Empresas y ahora curso el Máster en Ciencias de la Computación e Inteligencia Artificial en Palm Beach Atlantic University.',
    'about-p2': 'Siento una gran pasión por la tecnología, la estadística y el machine learning, lo que impulsa mi trayectoria académica y profesional en el campo de la computación. Crecer en una empresa familiar del sector inmobiliario también despertó mi interés por las operaciones de negocio, el marketing y la gestión.',
    'about-p3': 'Fuera de lo académico, soy atleta de la NCAA en el equipo femenino de tenis de PBA. Me gusta mantenerme activa con el tenis, el esquí y actividades al aire libre. En mi tiempo libre también disfruto viajar, cocinar y pasar tiempo de calidad con mi familia, amigos y animales.',
    'k-contact': 'Hablemos', 't-contact': 'Contacto',
    'contact-phone-h': 'Teléfono', 'contact-email-h': 'Correo',
    'footer': '&copy; 2026 Virginia Borja. Todos los derechos reservados. Diseñado por: <a href="https://virginiaborja.github.io/webdeveloper/">Virginia Borja</a>',
    roles: ['Estudiante de Maestría en Computación', 'Desarrolladora de IA y Software', 'Diseñadora Web', 'Atleta Universitaria NCAA D2']
  }
};

// ===== Language switcher =====
const langSwitch = document.getElementById('langSwitch');
let currentLang = localStorage.getItem('lang') || 'en';

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang === 'en' ? 'en' : (lang === 'pt' ? 'pt-BR' : 'es');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n];
    if (val !== undefined) el.innerHTML = val;
  });
  langSwitch.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  localStorage.setItem('lang', lang);
  roles = dict.roles;
  restartTypewriter();
}

langSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-lang]');
  if (btn && btn.dataset.lang !== currentLang) applyLang(btn.dataset.lang);
});

// ===== Typewriter tagline =====
const typewriter = document.getElementById('typewriter');
let roles = I18N[currentLang].roles;
let roleIndex = 0, charIndex = 0, deleting = false, typeTimer = null;

function type() {
  const current = roles[roleIndex];
  typewriter.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    typeTimer = setTimeout(type, 65);
  } else if (!deleting) {
    deleting = true;
    typeTimer = setTimeout(type, 1800);
  } else if (charIndex > 0) {
    charIndex--;
    typeTimer = setTimeout(type, 32);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    typeTimer = setTimeout(type, 350);
  }
}

function restartTypewriter() {
  clearTimeout(typeTimer);
  roleIndex = 0; charIndex = 0; deleting = false;
  type();
}

// ===== Initial language =====
applyLang(currentLang);

// ===== Reveal on scroll (staggered) =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .lang').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 6) * 60}ms`;
  revealObserver.observe(el);
});

// ===== Scroll-spy: highlight the section in view =====
const navAnchors = document.querySelectorAll('.nav-links a');
const sections = [...navAnchors].map((a) => document.querySelector(a.getAttribute('href')));

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach((s) => s && spyObserver.observe(s));

// ===== Mobile hamburger =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('show');
});

navLinks.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    hamburger.classList.remove('open');
    navLinks.classList.remove('show');
  }
});

// ===== Course tabs =====
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// ===== Back to top =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
});

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== External links open in a new tab =====
document.querySelectorAll('a[href^="http"]').forEach((link) => {
  link.setAttribute('target', '_blank');
  link.setAttribute('rel', 'noopener noreferrer');
});
