// All portfolio copy, taken from the CV. Edit here; both languages share the same shape.

export const links = {
  email: "jjgutierrezlasso@gmail.com",
  github: "https://github.com/juanjosegl",
  linkedin: "https://www.linkedin.com/in/juanjosegl",
  phone: "+57 322 636 6467",
  whatsapp: "https://wa.me/573226366467",
  siteRepo: "https://github.com/juanjosegl/juanjosegl.github.io",
};

// Render free tier sleeps after ~15 min idle; the hero pings these so demos are awake when opened.
export const apis = [
  { id: "asistente", name: "Asistente laboral", url: "https://asistente-laboral.onrender.com/api/salud" },
  { id: "projectflow", name: "ProjectFlow", url: "https://projectflow-api-iyet.onrender.com/api/v1/health" },
  { id: "amshop", name: "AM Shop", url: "https://am-shop-backend.onrender.com/health" },
  { id: "rednexus", name: "RedNexus", url: "https://rednexus-api.onrender.com/api/health" },
] as const;

const projectLinks: Record<string, { demo: string; docs: string; frontend: string; backend: string; platform?: string; evals?: string }> = {
  asistente: {
    demo: "https://asistente-laboral.onrender.com",
    docs: "https://asistente-laboral.onrender.com/docs",
    frontend: "https://github.com/juanjosegl/asistente-laboral/tree/main/frontend",
    backend: "https://github.com/juanjosegl/asistente-laboral/tree/main/backend",
    evals: "https://github.com/juanjosegl/asistente-laboral#resultados",
  },
  radar: {
    demo: "https://d2hm7z6t1rqhcq.cloudfront.net/",
    docs: "https://github.com/juanjosegl/radar-empleo#arquitectura",
    frontend: "https://github.com/juanjosegl/radar-empleo/tree/main/frontend",
    backend: "https://github.com/juanjosegl/radar-empleo/tree/main/backend",
  },
  projectflow: {
    demo: "https://projectflow-web-rho.vercel.app",
    docs: "https://projectflow-api-iyet.onrender.com/api/docs",
    frontend: "https://github.com/juanjosegl/projectflow-web",
    backend: "https://github.com/juanjosegl/projectflow-api",
  },
  amshop: {
    demo: "https://ecommerce-frontend-ivory-nu.vercel.app",
    docs: "https://am-shop-backend.onrender.com/api-docs",
    frontend: "https://github.com/juanjosegl/ecommerce-frontend",
    backend: "https://github.com/juanjosegl/ecommerce-backend",
  },
  rednexus: {
    demo: "https://rednexus-web.onrender.com",
    docs: "https://rednexus-api.onrender.com/api/docs",
    frontend: "https://github.com/juanjosegl/RedNexus-Frontend",
    backend: "https://github.com/juanjosegl/RedNexus-Backend",
    platform: "https://github.com/juanjosegl/RedNexus-Platform",
  },
};

const es = {
  lang: "es",
  meta: {
    title: "Juan José Gutiérrez Lasso · Ingeniero de Sistemas · Desarrollador Full Stack",
    description:
      "Ingeniero de Sistemas y desarrollador Full Stack con 6 años construyendo software web y de escritorio: Vue.js, React, NestJS, Laravel, PostgreSQL, AWS serverless, QA automatizado e IA. Proyectos en vivo, experiencia y contacto.",
  },
  nav: { projects: "Proyectos", experience: "Experiencia", contact: "Contacto", switchLabel: "English", switchHref: "/en/" },
  hero: {
    name: "Juan José Gutiérrez Lasso",
    role: "Ingeniero de Sistemas · Desarrollador Full Stack",
    intro:
      "Llevo 6 años construyendo software web y de escritorio y trabajo como desarrollador desde 2022: como freelance desarrollo aplicaciones por encargo, y trabajé más de un año en remoto para EE. UU., donde fui el único desarrollador frontend de una plataforma creada desde cero. Diseño APIs seguras con NestJS y Laravel, despliego servicios serverless en AWS, automatizo pruebas con Playwright y k6, y construyo automatizaciones con IA. Vivo en Popayán, Colombia, y busco un equipo donde asumir retos grandes, en remoto o presencial: tengo disponibilidad para trasladarme.",
    cv: "Descargar CV",
    cvFile: "/cv/CV-Juan-Jose-Gutierrez-Lasso.pdf",
    email: "Escribirme",
  },
  status: {
    title: "Demos en vivo",
    note: "Mis APIs corren en un plan gratuito que se apaga cuando nadie las usa. Las estoy despertando ahora para que las demos respondan cuando las abras.",
    waking: "despertando",
    readyNow: "lista",
    ready: "lista en",
    failed: "no respondió, recarga la página",
    seconds: "s",
  },
  projectsTitle: "Proyectos",
  projectLabels: { demo: "Abrir demo", docs: "Documentación de la API", frontend: "Código del frontend", backend: "Código del backend", platform: "Código de la plataforma", evals: "Resultados de la evaluación", project: "Proyecto", extras: "Construido sobre" },
  projects: [
    {
      id: "asistente",
      name: "Asistente laboral",
      tagline: "Agente de IA que responde sobre derecho laboral citando la ley",
      summary:
        "Preguntas con tus palabras, por ejemplo cuánto te deben si te despiden, y responde con el artículo del Código Sustantivo del Trabajo de Colombia abierto al lado. Si la ley no responde la pregunta, lo dice en vez de inventar. Orienta, pero no reemplaza a un abogado.",
      image: "/projects/asistente-laboral-respuesta.jpg",
      imageAlt: "Asistente laboral responde cuánto se debe por un despido sin justa causa, con el monto calculado y el artículo 64 de la ley resaltado al lado",
      points: [
        "Agente en LangGraph con Gemini que decide cuándo buscar en la ley y cuándo calcular, recuerda la conversación y muestra en vivo cada paso.",
        "RAG sobre 408 artículos: embeddings en PostgreSQL con pgvector. Los artículos largos se indexan por partes, pero el agente los recibe completos.",
        "Controles contra respuestas inventadas: el código verifica que cada artículo citado salga de la búsqueda; si no, el agente corrige una vez o se abstiene. La indemnización la calcula una función con pruebas, no el modelo.",
        "Evaluado con preguntas en lenguaje cotidiano: el artículo correcto queda entre los 5 primeros en 44 de 44, el monto es exacto en 14 de 15 intentos y se abstiene en 6 de 6 preguntas que la ley no responde.",
        "Servidor MCP con las mismas herramientas para Claude o Cursor, y 66 pruebas automáticas que GitHub Actions corre en cada push.",
      ],
      stack: ["Python", "LangGraph", "Gemini", "RAG", "Embeddings", "pgvector", "MCP", "FastAPI", "React", "TypeScript", "Docker", "GitHub Actions"],
      links: projectLinks.asistente,
    },
    {
      id: "radar",
      name: "Radar de empleo",
      tagline: "Buscador de empleo serverless en AWS, con IA",
      summary:
        "Busca ofertas por mí: cada 2 horas revisa las nuevas, las puntúa contra mi perfil y me avisa por Telegram de las que encajan. El panel es público: cualquiera puede cargar su CV y ver las ofertas puntuadas con su propio perfil.",
      image: "/projects/radar-empleo-panel.jpg",
      imageAlt: "Panel de Radar de empleo con las ofertas activas, las que superan el umbral y un radar que ubica cada oferta según su puntaje",
      points: [
        "Arquitectura serverless definida con AWS SAM: EventBridge Scheduler, Lambdas en Node.js, una API en NestJS sobre Lambda detrás de API Gateway, DynamoDB de tabla única, Cognito, S3 privado con CloudFront y alarmas de CloudWatch con SNS.",
        "Revisa unas 960 ofertas en 12 segundos y las puntúa con reglas que explican cada punto. Las que superan el umbral llegan por Telegram.",
        "Quien carga su CV lo procesa en su propio navegador con el mismo motor de puntaje de la Lambda y, si lo pide, una IA de embeddings (multilingual-e5-small) mide la afinidad con cada oferta. El CV nunca sale de su equipo.",
        "CI/CD con GitHub Actions y OIDC, sin claves de AWS guardadas, y 53 pruebas automáticas. Costo 0 USD dentro de la capa gratuita, con alerta de presupuesto en 1 USD.",
      ],
      stack: ["AWS Lambda", "DynamoDB", "API Gateway", "CloudFront", "Cognito", "AWS SAM", "NestJS", "React", "TypeScript", "Embeddings", "GitHub Actions"],
      links: projectLinks.radar,
    },
    {
      id: "projectflow",
      name: "ProjectFlow",
      tagline: "Gestor de proyectos para equipos",
      summary:
        "Tableros kanban, roles, invitaciones y notificaciones. Entras con un equipo de demostración en un clic, sin registrarte.",
      image: "/projects/projectflow-dashboard.jpg",
      imageAlt: "Dashboard de ProjectFlow con tareas por estado y actividad reciente",
      points: [
        "API REST en NestJS con 7 módulos (kanban, invitaciones, notificaciones) y permisos por rol validados en el servidor.",
        "Sesiones con JWT y refresh token rotativo en cookie httpOnly, guardado como hash, y Google OAuth 2.0.",
        "CI en GitHub Actions con pruebas unitarias en Jest y una prueba end-to-end contra PostgreSQL real en cada push.",
      ],
      stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Jest", "GitHub Actions"],
      links: projectLinks.projectflow,
      extras: [
        {
          title: "Asistente con IA y servidor MCP (tool calling)",
          summary:
            "Un asistente en español que responde preguntas sobre los proyectos y hace cambios en ProjectFlow llamando a su API. Las mismas herramientas se exponen como servidor MCP para Claude Desktop u otros clientes.",
          points: [
            "8 herramientas (5 de consulta y 3 de cambio) que reciben nombres y resuelven los ids en código. Ningún cambio se ejecuta sin la confirmación del usuario y no hay herramientas para borrar.",
            "Entra con la sesión del propio usuario, así la API aplica sus permisos por rol: alguien fuera del equipo no ve nada y recibe 403.",
            "Evaluado con 30 preguntas: elige la herramienta correcta en el 97 % de los casos y también los argumentos en el 90 %, con un LLM local (Ollama, qwen2.5:7b) en CPU.",
            "18 pruebas unitarias y 3 de integración contra la API real y el servidor MCP, que GitHub Actions corre en cada push.",
          ],
          stack: ["TypeScript", "MCP", "Tool calling", "Ollama", "LLM", "node:test", "GitHub Actions"],
          links: [
            { label: "Código y documentación", href: "https://github.com/juanjosegl/projectflow-assistant" },
            { label: "Resultados de la evaluación", href: "https://github.com/juanjosegl/projectflow-assistant/blob/main/eval/RESULTADOS.md" },
          ],
        },
      ],
    },
    {
      id: "amshop",
      name: "AM Shop",
      tagline: "Tienda en línea con panel de administración",
      summary:
        "Catálogo, carrito y checkout sobre una API que cuida el inventario. La página de inicio de sesión trae cuentas de prueba de cliente y de administrador.",
      image: "/projects/amshop-catalog.jpg",
      imageAlt: "Catálogo de AM Shop con filtros por categoría y productos",
      points: [
        "Cada pedido se crea en una transacción con movimientos de inventario auditables, sin sobreventa aunque compren varios a la vez.",
        "El ciclo de vida del pedido es una máquina de estados, y un cron cancela los pedidos abandonados.",
        "Caché en Redis con respaldo a la base de datos, roles y permisos, y login con email o Google con fusión de cuentas.",
      ],
      stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker", "Cloudinary"],
      links: projectLinks.amshop,
      extras: [
        {
          title: "Facturas de proveedores con IA (n8n)",
          summary:
            "Un flujo de n8n que pasa al inventario las facturas de los proveedores: se sube el PDF, una IA local lo lee y el stock queda sumado. Si algo no cuadra, una persona lo aprueba antes de tocar el inventario.",
          points: [
            "Un LLM local (Ollama con qwen2.5) transcribe la factura a JSON con un esquema fijo. El código valida las cuentas, busca cada línea en el catálogo por SKU y decide si se aplica sola o pasa a revisión.",
            "Evaluado con 20 facturas de 3 proveedores con formatos distintos y errores a propósito: el 98,8 % de los campos leídos bien, 18 de 20 decisiones correctas (las otras 2 pidieron revisión de más) y ninguna factura con errores sumó stock sin revisión.",
            "Página de revisión que propone el producto para las líneas sin código, aviso por Telegram, bloqueo de facturas duplicadas y reporte de las líneas que fallen.",
            "16 pruebas automáticas de la lógica en GitHub Actions. El modelo se cambia por cualquier API compatible con OpenAI desde variables de entorno.",
          ],
          stack: ["n8n", "Ollama", "LLM", "JSON Schema", "Telegram Bot API", "Docker", "JavaScript"],
          links: [
            { label: "Código y documentación", href: "https://github.com/juanjosegl/amshop-n8n" },
            { label: "Resultados de la evaluación", href: "https://github.com/juanjosegl/amshop-n8n/blob/main/eval/RESULTADOS.md" },
          ],
        },
        {
        title: "QA automatizado de AM Shop",
        summary:
          "Le hice a la tienda un ciclo completo de QA, como lo haría un equipo de calidad: plan de pruebas, automatización en tres niveles, pruebas de carga y reporte de defectos.",
        points: [
          "35 escenarios end-to-end en Playwright, en escritorio y móvil: registro, login, carrito, checkout y panel de administración. Page Object Model, selectores accesibles y datos propios por prueba.",
          "95 pruebas de API con Jest y Supertest contra PostgreSQL y Redis reales, y pruebas de carga con k6: 0 errores en 15.600 peticiones y p95 por debajo de 250 ms con 170 usuarios concurrentes.",
          "Encontré, documenté y corregí 10 defectos (2 de severidad alta), con pasos para reproducirlos, evidencia, causa raíz y solución. Cada uno tiene su prueba de regresión.",
          "Plan de pruebas e informe de resultados con técnicas ISTQB. GitHub Actions corre todo en cada push y publica los informes.",
        ],
        stack: ["Playwright", "Jest", "Supertest", "k6", "GitHub Actions", "ISTQB"],
        links: [
          { label: "Informe E2E (Playwright)", href: "https://juanjosegl.github.io/ecommerce-frontend/" },
          { label: "Informes de API y carga", href: "https://juanjosegl.github.io/ecommerce-backend/" },
          { label: "Plan de pruebas y defectos", href: "https://github.com/juanjosegl/ecommerce-frontend/tree/main/docs/qa" },
        ],
        },
      ],
    },
    {
      id: "rednexus",
      name: "RedNexus",
      tagline: "Red de apoyo académico con IA · Lideré un equipo de 5 personas",
      summary:
        "Proyecto en equipo de 5 personas que lideré de principio a fin. Un estudiante publica una duda por texto o nota de voz y una IA local propone a los 3 compañeros que mejor pueden ayudar, explicando por qué. La demo usa la IA de respaldo; entra con laura.demo@rednexus.dev y la contraseña demo12345.",
      image: "/projects/rednexus-candidates.jpg",
      imageAlt: "Tres compañeros propuestos por la IA de RedNexus, cada uno con su puntaje y una frase que explica por qué puede ayudar",
      points: [
        "Diseñé la arquitectura e implementé todo el worker de IA: una cola BullMQ que transcribe notas de voz con whisper.cpp, clasifica la duda con un LLM local (Ollama), busca por significado con pgvector y explica cada recomendación.",
        "Si el LLM no responde, el worker no falla: reintenta, empareja por etiquetas y explica con una plantilla. El audio se descarta al transcribirlo (Ley 1581).",
        "39 experimentos en MLflow sobre 100 solicitudes sintéticas: el compañero correcto queda entre los 3 propuestos en el 94 % de los casos, frente al 81 % de la configuración inicial. También armé un asistente de soporte con RAG que acierta el 83,3 % de 60 casos.",
        "Plataforma: Kubernetes, GitOps con Argo CD, imágenes escaneadas y firmadas que Kyverno verifica, OpenTofu y trazas con OpenTelemetry y Grafana para un SLO de 30 s.",
      ],
      stack: ["NestJS", "Vue.js", "TypeScript", "PostgreSQL", "pgvector", "BullMQ", "Ollama", "whisper.cpp", "MLflow", "Kubernetes", "Argo CD"],
      links: projectLinks.rednexus,
    },
  ],
  experienceTitle: "Experiencia",
  job: {
    role: "Full Stack Developer",
    company: "ASAP Temporary Staffing",
    where: "Remoto para EE. UU.",
    when: "Agosto 2025 – diciembre 2026",
    parts: [
      {
        name: "Plataforma de delivery, creada desde cero",
        stack: ["Vue.js", "NestJS", "TypeScript"],
        points: [
          "Desarrollé el 100 % del frontend web como único desarrollador frontend, en unos 6 meses: paneles para los roles Restaurante, Soporte y Administrador. Quedó en pruebas internas antes del lanzamiento.",
          "Implementé permisos configurables: el administrador activa o desactiva módulos por rol sin tocar código.",
          "Amplié el backend en NestJS con endpoints para la web y la app móvil, incluida toda la lógica de delivery.",
        ],
      },
      {
        name: "Atenas, sistema de gestión empresarial con más de 100 usuarios semanales",
        stack: ["Vue.js", "Laravel", "PHP", "MySQL"],
        points: [
          "Construí el módulo de control de horario: entrada, salida y pausas, calendario de asistencia por empleado, horas extra, ausencias y reportes exportables a Excel.",
          "Resolví 66 tickets y completé unas 50 tareas y más de 100 subtareas en un año: documentos PDF, nuevas funcionalidades y corrección de incidencias en producción.",
          "Despliegues en Linux por SSH y Git con pull requests. El código y el producto están en inglés.",
        ],
      },
    ],
  },
  freelance: {
    role: "Desarrollador Full Stack Freelance",
    company: "Clientes particulares",
    where: "Remoto",
    when: "2022 – hoy",
    points: [
      "Desarrollo por encargo aplicaciones web completas de principio a fin: modelo de base de datos, CRUD, autenticación con OAuth 2.0 e interfaz.",
      "Acuerdo el alcance, el plazo y la entrega con cada cliente y trabajo de forma remota y autónoma.",
    ],
  },
  skillsTitle: "Habilidades",
  skills: [
    { group: "Lenguajes", items: "TypeScript, JavaScript, PHP, Java, C#, Python, SQL, HTML5, CSS3" },
    { group: "Frontend", items: "Vue.js, React, Next.js, Angular, Tailwind CSS" },
    { group: "Backend", items: "NestJS, Node.js, FastAPI, Laravel, Spring Boot, ASP.NET, APIs REST, microservicios, Prisma, Swagger/OpenAPI" },
    { group: "Bases de datos", items: "PostgreSQL, MySQL, SQL Server, Redis, MongoDB, pgvector" },
    { group: "QA y pruebas", items: "Playwright, Selenium, JMeter, Jest, Supertest, Postman, k6, pruebas E2E, de API y de carga, pruebas funcionales y de regresión, casos y planes de prueba y reporte de defectos (ISTQB)" },
    { group: "Automatización e IA", items: "LangGraph, Gemini, n8n, Ollama, APIs de LLM compatibles con OpenAI, tool calling, servidores MCP, salidas estructuradas con JSON Schema, RAG, embeddings, pgvector, Telegram Bot API" },
    { group: "DevOps y nube", items: "AWS (Lambda, DynamoDB, API Gateway, S3, CloudFront, Cognito, EventBridge, CloudWatch), AWS SAM / CloudFormation, Docker, Kubernetes, Argo CD, CI/CD con GitHub Actions, Git, Scrum, Linux, SSH, Vercel, Render" },
    { group: "Escritorio", items: "Aplicaciones de escritorio y videojuegos con Java, C# / .NET y Unity" },
    { group: "Idiomas", items: "Español nativo · Inglés técnico de uso diario en código y documentación; conversación A2" },
  ],
  educationTitle: "Formación",
  education: [
    { name: "Ingeniería de Sistemas", place: "Corporación Universitaria Comfacauca – Unicomfacauca", when: "2020 – 2026 · terminado, título en trámite" },
    { name: "Diplomado CloudForge AI 5.0: Cloud Native, DevSecOps, Kubernetes y MLOps", place: "Opción de grado", when: "2026" },
    { name: "Bachiller Técnico en Desarrollo de Software", place: "Colegio Técnico Comfacauca", when: "2019" },
    {
      name: "28 cursos en Código Facilito",
      place: "Node.js, React, TypeScript, PHP 8, Laravel, Docker, Git, arquitectura de software, pruebas (QA), Spring Boot y Machine Learning",
      when: "2024 – 2025",
    },
  ],
  contact: {
    title: "Contacto",
    text: "¿Tienes una vacante, remota o presencial, o un proyecto en mente? Escríbeme por correo o WhatsApp y te respondo pronto.",
    email: "Correo",
    whatsapp: "WhatsApp",
  },
  footer: { built: "Sitio hecho con Next.js y publicado en GitHub Pages.", source: "Ver el código" },
};

type Content = typeof es;

const en: Content = {
  lang: "en",
  meta: {
    title: "Juan José Gutiérrez Lasso · Systems Engineer · Full Stack Developer",
    description: "Systems Engineer and Full Stack Developer with 6 years building web and desktop software: Vue.js, React, NestJS, Laravel, PostgreSQL, AWS serverless, QA automation and AI. Live projects, experience and contact.",
  },
  nav: { projects: "Projects", experience: "Experience", contact: "Contact", switchLabel: "Español", switchHref: "/" },
  hero: {
    name: "Juan José Gutiérrez Lasso",
    role: "Systems Engineer · Full Stack Developer",
    intro:
      "I've been building web and desktop software for 6 years and working as a developer since 2022: as a freelancer I build custom applications, and for over a year I worked remotely for a US company, where I was the sole frontend developer of a platform built from scratch. I design secure APIs with NestJS and Laravel, deploy serverless services on AWS, automate testing with Playwright and k6, and build AI automations. I live in Popayán, Colombia, and I'm looking for a team where I can take on big challenges, remote or on-site: I'm open to relocating.",
    cv: "Download CV",
    cvFile: "/cv/CV-Juan-Jose-Gutierrez-Lasso-EN.pdf",
    email: "Email me",
  },
  status: {
    title: "Live demos",
    note: "My APIs run on a free plan that sleeps when idle. I'm waking them up right now so the demos respond when you open them.",
    waking: "waking up",
    readyNow: "ready",
    ready: "ready in",
    failed: "no response, reload the page",
    seconds: "s",
  },
  projectsTitle: "Projects",
  projectLabels: { demo: "Open demo", docs: "API docs", frontend: "Frontend code", backend: "Backend code", platform: "Platform code", evals: "Evaluation results", project: "Project", extras: "Built on top of" },
  projects: [
    {
      ...es.projects[0],
      name: "Labor Law Assistant",
      tagline: "AI agent that answers labor law questions by citing the law",
      summary:
        "Ask in your own words, for example how much you are owed if you get fired, and it answers with the relevant article of Colombia's Labor Code open alongside. If the law doesn't answer the question, it says so instead of making something up. It gives guidance, not legal advice. The app is in Spanish.",
      imageAlt: "Labor Law Assistant answering how much is owed for a dismissal without just cause, with the calculated amount and article 64 of the law highlighted alongside",
      points: [
        "LangGraph agent with Gemini that decides when to search the law and when to calculate, remembers the conversation and shows each step live.",
        "RAG over 408 articles: embeddings in PostgreSQL with pgvector. Long articles are indexed in parts, but the agent receives them in full.",
        "Guardrails against made-up answers: code checks that every cited article came from the search; if not, the agent corrects itself once or abstains. Severance is calculated by a tested function, not by the model.",
        "Evaluated on everyday-language questions: the right article is in the top 5 in 44 of 44, the amount is exact in 14 of 15 attempts, and it abstains on 6 of 6 questions the law doesn't answer.",
        "MCP server with the same tools for Claude or Cursor, and 66 automated tests run by GitHub Actions on every push.",
      ],
    },
    {
      ...es.projects[1],
      name: "Job Radar",
      tagline: "Serverless job finder on AWS, with AI",
      summary:
        "It looks for jobs for me: every 2 hours it checks new listings, scores them against my profile and sends me the ones that fit on Telegram. The dashboard is public: anyone can load their CV and see the listings scored against their own profile.",
      imageAlt: "Job Radar dashboard with active listings, the ones above the threshold and a radar that places each listing by its score",
      points: [
        "Serverless architecture defined with AWS SAM: EventBridge Scheduler, Node.js Lambdas, a NestJS API on Lambda behind API Gateway, single-table DynamoDB, Cognito, a private S3 bucket behind CloudFront, and CloudWatch alarms with SNS.",
        "It reviews about 960 listings in 12 seconds and scores them with rules that explain every point. The ones above the threshold arrive on Telegram.",
        "A visitor's CV is processed in their own browser with the same scoring engine the Lambda uses and, if they ask, an embeddings model (multilingual-e5-small) measures how well it matches each listing. The CV never leaves their device.",
        "CI/CD with GitHub Actions and OIDC, no AWS keys stored, and 53 automated tests. Zero cost within the AWS free tier, with a budget alert at 1 USD.",
      ],
    },
    {
      ...es.projects[2],
      tagline: "Project manager for teams",
      summary: "Kanban boards, roles, invitations and notifications. You get into a demo team with one click, no sign-up.",
      imageAlt: "ProjectFlow dashboard with tasks by status and recent activity",
      points: [
        "NestJS REST API with 7 modules (kanban, invitations, notifications) and role permissions enforced on the server.",
        "JWT sessions with a rotating refresh token in an httpOnly cookie, stored as a hash, plus Google OAuth 2.0.",
        "CI on GitHub Actions with Jest unit tests and an end-to-end test against a real PostgreSQL database on every push.",
      ],
      extras: [
        {
          title: "AI assistant and MCP server (tool calling)",
          summary:
            "A Spanish-speaking assistant that answers questions about projects and makes changes in ProjectFlow by calling its API. The same tools are exposed as an MCP server for Claude Desktop or other clients.",
          points: [
            "8 tools (5 reads, 3 writes) that take names and resolve ids in code. No change runs without the user's confirmation, and there are no delete tools.",
            "It signs in as the user, so the API enforces their role permissions: someone outside the team sees nothing and gets a 403.",
            "Evaluated on 30 questions: it picks the right tool 97% of the time and the right arguments too 90% of the time, with a local LLM (Ollama, qwen2.5:7b) on CPU.",
            "18 unit tests and 3 integration tests against the real API and the MCP server, run by GitHub Actions on every push.",
          ],
          stack: ["TypeScript", "MCP", "Tool calling", "Ollama", "LLM", "node:test", "GitHub Actions"],
          links: [
            { label: "Code and docs", href: "https://github.com/juanjosegl/projectflow-assistant" },
            { label: "Evaluation results", href: "https://github.com/juanjosegl/projectflow-assistant/blob/main/eval/RESULTADOS.md" },
          ],
        },
      ],
    },
    {
      ...es.projects[3],
      tagline: "Online store with an admin panel",
      summary:
        "Catalog, cart and checkout on top of an API that protects stock. The sign-in page includes test accounts for a customer and an admin.",
      imageAlt: "AM Shop catalog with category filters and products",
      points: [
        "Each order is created in one transaction with auditable stock movements, with no overselling under concurrent purchases.",
        "The order lifecycle is a state machine, and a cron job cancels abandoned orders.",
        "Redis caching with database fallback, roles and permissions, and email or Google sign-in with account merging.",
      ],
      extras: [
        {
          title: "AI-powered supplier invoices (n8n)",
          summary:
            "An n8n workflow that loads supplier invoices into inventory: upload the PDF, a local AI reads it and the stock is added. If anything doesn't add up, a person approves it before inventory changes.",
          points: [
            "A local LLM (Ollama with qwen2.5) transcribes the invoice into JSON with a fixed schema. Code checks the math, matches each line to the catalog by SKU and decides whether to apply it or send it to review.",
            "Evaluated on 20 invoices from 3 suppliers with different layouts and planted errors: 98.8% of fields read correctly, 18 of 20 correct decisions (the other 2 asked for review unnecessarily), and no faulty invoice added stock without review.",
            "Review page that suggests the product for lines without a code, Telegram notifications, duplicate-invoice protection and a report of any lines that fail.",
            "16 automated tests of the logic on GitHub Actions. The model can be swapped for any OpenAI-compatible API through environment variables.",
          ],
          stack: ["n8n", "Ollama", "LLM", "JSON Schema", "Telegram Bot API", "Docker", "JavaScript"],
          links: [
            { label: "Code and docs", href: "https://github.com/juanjosegl/amshop-n8n" },
            { label: "Evaluation results", href: "https://github.com/juanjosegl/amshop-n8n/blob/main/eval/RESULTADOS.md" },
          ],
        },
        {
        title: "Automated QA for AM Shop",
        summary:
          "I ran a full QA cycle on the store, the way a quality team would: a test plan, automation at three levels, load testing and defect reports.",
        points: [
          "35 Playwright end-to-end scenarios on desktop and mobile: sign-up, login, cart, checkout and the admin panel. Page Object Model, accessible selectors and per-test data.",
          "95 API tests with Jest and Supertest against real PostgreSQL and Redis, plus k6 load tests: 0 errors across 15,600 requests and p95 under 250 ms with 170 concurrent users.",
          "Found, documented and fixed 10 defects (2 high severity), with steps to reproduce, evidence, root cause and fix. Each one has its own regression test.",
          "Test plan and test summary report using ISTQB techniques. GitHub Actions runs everything on every push and publishes the reports.",
        ],
        stack: ["Playwright", "Jest", "Supertest", "k6", "GitHub Actions", "ISTQB"],
        links: [
          { label: "E2E report (Playwright)", href: "https://juanjosegl.github.io/ecommerce-frontend/" },
          { label: "API and load-test reports", href: "https://juanjosegl.github.io/ecommerce-backend/" },
          { label: "Test plan and defects", href: "https://github.com/juanjosegl/ecommerce-frontend/tree/main/docs/qa" },
        ],
        },
      ],
    },
    {
      ...es.projects[4],
      tagline: "AI-powered peer tutoring network · Led a 5-person team",
      summary:
        "A 5-person team project that I led from start to finish. A student posts a question as text or a voice note, and a local AI suggests the 3 classmates best able to help, explaining why. The demo runs the fallback AI; sign in with laura.demo@rednexus.dev and the password demo12345.",
      imageAlt: "Three classmates suggested by the RedNexus AI, each with a score and a sentence explaining why they can help",
      points: [
        "Designed the architecture and built the entire AI worker: a BullMQ queue that transcribes voice notes with whisper.cpp, classifies the question with a local LLM (Ollama), searches by meaning with pgvector and explains each recommendation.",
        "If the LLM is down, the worker doesn't fail: it retries, matches by tags and explains with a template. Audio is discarded once transcribed (Colombian data protection law).",
        "39 MLflow experiments on 100 synthetic requests: the right helper lands in the top 3 in 94% of cases, up from 81% with the initial setup. I also built a RAG support assistant that answers 83.3% of 60 test cases correctly.",
        "Platform: Kubernetes, GitOps with Argo CD, scanned and signed images verified by Kyverno, OpenTofu, and OpenTelemetry tracing with Grafana for a 30 s SLO.",
      ],
    },
  ],
  experienceTitle: "Experience",
  job: {
    role: "Full Stack Developer",
    company: "ASAP Temporary Staffing",
    where: "Remote, US-based",
    when: "August 2025 – December 2026",
    parts: [
      {
        ...es.job.parts[0],
        name: "Delivery platform, built from scratch",
        points: [
          "Built 100% of the web frontend as the sole frontend developer in about 6 months: dashboards for the Restaurant, Support and Admin roles. It was in internal testing before launch when I left.",
          "Implemented configurable permissions: admins turn modules on or off per role without code changes.",
          "Extended the NestJS backend with endpoints for the web and mobile apps, including all delivery logic.",
        ],
      },
      {
        ...es.job.parts[1],
        name: "Atenas, a business management system with 100+ weekly users",
        points: [
          "Built the time-tracking module: clock in/out and breaks, per-employee attendance calendar, overtime, absences and Excel reports.",
          "Closed 66 tickets and about 50 tasks and 100+ subtasks in a year: PDF documents, new features and production fixes.",
          "Deployments on Linux over SSH and Git with pull requests. Code and product are in English.",
        ],
      },
    ],
  },
  freelance: {
    role: "Freelance Full Stack Developer",
    company: "Private clients",
    where: "Remote",
    when: "2022 – present",
    points: [
      "Build complete custom web applications end to end: database model, CRUD, OAuth 2.0 authentication and user interface.",
      "Agree scope, deadline and delivery with each client, working remotely and independently.",
    ],
  },
  skillsTitle: "Skills",
  skills: [
    { group: "Languages", items: "TypeScript, JavaScript, PHP, Java, C#, Python, SQL, HTML5, CSS3" },
    { group: "Frontend", items: "Vue.js, React, Next.js, Angular, Tailwind CSS" },
    { group: "Backend", items: "NestJS, Node.js, FastAPI, Laravel, Spring Boot, ASP.NET, REST APIs, microservices, Prisma, Swagger/OpenAPI" },
    { group: "Databases", items: "PostgreSQL, MySQL, SQL Server, Redis, MongoDB, pgvector" },
    { group: "QA and testing", items: "Playwright, Selenium, JMeter, Jest, Supertest, Postman, k6, E2E, API and load testing, functional and regression testing, test cases, test plans and defect reports (ISTQB)" },
    { group: "Automation and AI", items: "LangGraph, Gemini, n8n, Ollama, OpenAI-compatible LLM APIs, tool calling, MCP servers, structured outputs with JSON Schema, RAG, embeddings, pgvector, Telegram Bot API" },
    { group: "DevOps and cloud", items: "AWS (Lambda, DynamoDB, API Gateway, S3, CloudFront, Cognito, EventBridge, CloudWatch), AWS SAM / CloudFormation, Docker, Kubernetes, Argo CD, CI/CD with GitHub Actions, Git, Scrum, Linux, SSH, Vercel, Render" },
    { group: "Desktop", items: "Desktop applications and games with Java, C# / .NET and Unity" },
    { group: "Spoken languages", items: "Spanish (native) · Daily technical English in code and documentation; conversation A2" },
  ],
  educationTitle: "Education",
  education: [
    { name: "B.S. in Systems Engineering", place: "Corporación Universitaria Comfacauca – Unicomfacauca", when: "2020 – 2026 · completed, degree in process" },
    { name: "CloudForge AI 5.0 Diploma: Cloud Native, DevSecOps, Kubernetes and MLOps", place: "Degree requirement", when: "2026" },
    { name: "Technical High School Diploma in Software Development", place: "Colegio Técnico Comfacauca", when: "2019" },
    {
      name: "28 courses on Código Facilito",
      place: "Node.js, React, TypeScript, PHP 8, Laravel, Docker, Git, software architecture, QA testing, Spring Boot and Machine Learning",
      when: "2024 – 2025",
    },
  ],
  contact: {
    title: "Contact",
    text: "Have a role, remote or on-site, or a project in mind? Email me or message me on WhatsApp and I'll get back to you soon.",
    email: "Email",
    whatsapp: "WhatsApp",
  },
  footer: { built: "Built with Next.js and hosted on GitHub Pages.", source: "View source" },
};

export const content = { es, en };
export type { Content };
