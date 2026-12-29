// Todo el texto del portafolio vive aquí. Para actualizar un dato, edita este archivo.
import horizonCobranza from "../Extras/horizon-cobranza.webp";
import horizonMatriz from "../Extras/horizon-matriz.webp";
import horizonPrestamo from "../Extras/horizon-prestamo.webp";
import horizonCaja from "../Extras/horizon-caja.webp";
import horizonResumen from "../Extras/horizon-resumen.webp";
import cvEs from "../Extras/CV-Giovanni-Cespedes-ES.pdf";
import cvEn from "../Extras/CV-Giovanni-Cespedes-EN.pdf";
import glamour from "../Extras/glamourglow.webp";
import frutita from "../Extras/lafrutita.webp";
import videogames from "../Extras/videogamesimage.webp";
import pets from "../Extras/petsdesign.webp";

export const profile = {
  name: "Giovanni Céspedes",
  email: "giovanni.cespedes.22@gmail.com",
  phone: "+51 955 804 941",
  whatsapp: "https://wa.me/51955804941",
  linkedin: "https://www.linkedin.com/in/giovannicespedes/",
  github: "https://github.com/XSiriuxX",
  source: "https://github.com/XSiriuxX/MyPortfolio",
};

export const content = {
  es: {
    title: "Giovanni Céspedes | Desarrollador Full Stack Angular y Java",
    nav: {
      menu: "Abrir o cerrar el menú",
      language: "ES, switch to English",
      home: "Inicio",
      experience: "Experiencia",
      skills: "Tecnologías",
      works: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      role: "Desarrollador Full Stack especializado en Angular",
      lead: "Desarrollo y mantengo las aplicaciones del core bancario de la Caja Municipal de Ica: Angular en el frontend, Java con Spring Boot en el backend y SQL Server en los datos.",
      place: "Ica, Perú. Disponible para trabajo remoto o híbrido.",
      contact: "Contáctame",
      resume: "Descargar CV",
      resumeFile: { url: cvEs, name: "CV-Giovanni-Cespedes-ES.pdf" },
      copy: "Copiar correo",
      copied: "Correo copiado",
      photo: "Giovanni Céspedes con los brazos cruzados",
    },
    results: [
      { value: "50–80 %", text: "menos tiempo de carga en varios módulos del core bancario" },
      { value: "20+", text: "endpoints REST entregados con Java y Spring Boot" },
      { value: "3", text: "aplicaciones del core a mi cargo: web, escritorio y móvil" },
    ],
    experience: {
      title: "Experiencia",
      jobs: [
        {
          role: "Desarrollador de Software Full Stack",
          company: "Caja Municipal de Ica",
          date: "Feb. 2025 – Actualidad",
          points: [
            "Reduje entre 50 % y 80 % los tiempos de carga de varios módulos refactorizando componentes Angular y reescribiendo las consultas que los alimentaban.",
            "Aceleré en la misma proporción las consultas críticas del core con nuevos índices y mejores queries en SQL Server.",
            "Desarrollo las tres capas del core: Angular 19 en web, C# y .NET en escritorio y Kotlin en Android.",
            "Atiendo unas 10 incidencias y 2 requerimientos nuevos al mes sin interrumpir el servicio transaccional.",
          ],
          tech: ["Angular 19", "TypeScript", "RxJS", "Java", "Spring Boot", "SQL Server", "C#", "Kotlin"],
        },
        {
          role: "Jefe de Almacén",
          company: "Grupo GARCAS Distribuciones",
          date: "Dic. 2024 – Feb. 2025",
          points: [
            "Bajé de más de 2 horas a 1 hora la preparación de un pedido completo al implementar el módulo de almacén del sistema de gestión que la empresa tenía sin usar.",
          ],
        },
        {
          role: "Analista de TI y Logística",
          company: "Restaurant La Frutita",
          date: "Feb. 2024 – Dic. 2024",
          points: [
            "Implementé el ERP Restaurant.pe en almacén, cocina, logística y finanzas, hasta dejar la operación completa en producción.",
          ],
        },
        {
          role: "Asistente de Cátedra de Programación",
          company: "Academia Henry, remoto",
          date: "Jul. 2023 – Sep. 2023",
          points: [
            "Acompañé cohortes de 18 a 20 estudiantes de desarrollo full stack, revisando su código y resolviendo dudas de JavaScript, React, Node.js y SQL.",
          ],
        },
      ],
    },
    skills: {
      title: "Tecnologías",
      main: "Mi trabajo diario",
      groups: [
        { name: "Backend", items: ["Java", "Spring Boot", "API REST", "Microservicios", "C# y .NET", "Node.js"] },
        { name: "Datos", items: ["SQL Server", "T-SQL", "MySQL", "MongoDB", "Power BI"] },
        { name: "Móvil", items: ["Kotlin", "Android"] },
        { name: "Herramientas", items: ["Git", "Bitbucket", "Jira", "Postman", "Scrum"] },
        { name: "En proyectos propios", items: ["Docker", "GitHub Actions", "Azure", "React", "PostgreSQL", "Figma"] },
      ],
    },
    works: {
      title: "Proyectos",
      note: "El código de Caja Ica es privado. Aquí puedes ver mi proyecto más reciente, una web para un restaurante y los de mi formación.",
      demo: "Ver demo",
      code: "Ver código",
      design: "Ver diseño",
      screens: "Pantallas de HORIZON",
      projects: [
        {
          name: "HORIZON",
          role: "Único desarrollador y diseñador",
          description: "Sistema web que creé desde cero para un negocio de préstamos real, a partir de lo que necesitaban sus administradores. Reemplazó su Excel y hoy lo usan todos los días.",
          points: [
            "Diseñé la interfaz, el modelo de datos y las reglas de negocio.",
            "API de más de 60 endpoints en Java y Spring Boot, con las reglas de dinero en procedimientos de SQL Server.",
            "Acceso con JWT y tres roles, bitácora de movimientos, 97 pruebas unitarias en el frontend y despliegue automático en Azure.",
          ],
          tech: ["Angular 22", "TypeScript", "Java 21", "Spring Boot 4", "SQL Server", "Docker", "GitHub Actions", "Azure"],
          demo: "https://horizon-demo-mu.vercel.app/",
          caption: "Clientes y montos inventados para proteger los datos del negocio. El código es privado.",
          screens: [
            { tab: "Cobranza", img: horizonCobranza, text: "Quién debe pagar hoy, cuánto y quién está atrasado. Cada cobro se registra desde la misma lista." },
            { tab: "Pagos por día", img: horizonMatriz, text: "La semana completa de un vistazo: qué días pagó cada cliente y cuáles no." },
            { tab: "Préstamo", img: horizonPrestamo, text: "Condiciones, cuotas, origen del capital y movimientos de cada préstamo." },
            { tab: "Caja", img: horizonCaja, text: "Cuánto dinero hay para prestar, separado entre capital propio y de inversionistas." },
            { tab: "Resumen", img: horizonResumen, text: "Cartera, mora y ganancia del mes, comparadas con el mes anterior." },
          ],
        },
        {
          name: "La Frutita",
          img: frutita,
          description: "Página web para el restaurante La Frutita, con catálogo de productos, buscador, filtros, carta y carrito. La desarrollé solo, de la interfaz a la API.",
          tech: ["Angular 16", "TypeScript", "Tailwind CSS", "Express", "MongoDB"],
          demo: "https://lafrutita.vercel.app/",
          caption: "Quedó muy avanzada, pero sin terminar: faltaron fotos e información de la empresa.",
        },
        {
          name: "Glamour Glow",
          img: glamour,
          description: "Aplicación web en equipo para encontrar y publicar servicios de belleza, con búsqueda, filtros y valoraciones.",
          tech: ["React", "TypeScript", "Express", "MongoDB"],
          demo: "https://glamour-glow.vercel.app/",
          code: "https://github.com/EderFornero/Glamour-Glow",
        },
        {
          name: "Videogames",
          img: videogames,
          description: "Catálogo de videojuegos con búsqueda, filtros y orden. Proyecto individual, de la base de datos a la interfaz.",
          tech: ["React", "Redux", "Express", "Sequelize", "PostgreSQL"],
          demo: "https://pi-final.vercel.app/",
          code: "https://github.com/XSiriuxX/PI_FINAL",
        },
        {
          name: "Pets",
          img: pets,
          description: "Diseño UX/UI de una app para adoptar mascotas, desde los wireframes hasta el prototipo.",
          tech: ["Figma", "Wireframes", "Prototipo"],
          design: "https://www.figma.com/design/S73jIGJYuikvxmxj2pnRBn/PETS?node-id=0-1",
        },
      ],
    },
    education: {
      title: "Formación",
      items: [
        { name: "Maestría en Administración de Empresas (MBA)", place: "Universidad Nacional de Ingeniería", date: "2026 – En curso" },
        { name: "Bachiller en Ingeniería de Sistemas", place: "Universidad Nacional San Luis Gonzaga", date: "2019 – 2024" },
        { name: "Diseño UX/UI", place: "CoderHouse", date: "2023 – 2024" },
        { name: "Bootcamp Full Stack, 800 horas", place: "Academia Henry", date: "2023" },
        { name: "IT Support Professional Certificate", place: "Google, Coursera", date: "2022" },
      ],
      languages: "Español nativo e inglés B2, para lectura técnica y reuniones de trabajo.",
    },
    contact: {
      title: "Hablemos",
      lead: "¿Buscas un desarrollador para tu equipo o tienes un proyecto? Escríbeme por aquí, por correo o por WhatsApp.",
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando…",
      ok: "Mensaje enviado. Gracias por escribirme.",
      error: "No se pudo enviar. Escríbeme directamente a",
    },
    footer: { source: "Código de este sitio", top: "Volver arriba" },
  },

  en: {
    title: "Giovanni Céspedes | Full Stack Developer, Angular and Java",
    nav: {
      menu: "Open or close the menu",
      language: "EN, cambiar a español",
      home: "Home",
      experience: "Experience",
      skills: "Skills",
      works: "Projects",
      contact: "Contact",
    },
    hero: {
      role: "Full Stack Developer specialized in Angular",
      lead: "I build and maintain the core banking applications of Caja Municipal de Ica, a Peruvian savings bank: Angular on the frontend, Java with Spring Boot on the backend and SQL Server for data.",
      place: "Ica, Peru. Available for remote work.",
      contact: "Contact me",
      resume: "Download CV",
      resumeFile: { url: cvEn, name: "CV-Giovanni-Cespedes-EN.pdf" },
      copy: "Copy email",
      copied: "Email copied",
      photo: "Giovanni Céspedes with arms crossed",
    },
    results: [
      { value: "50–80%", text: "shorter load times across several core banking modules" },
      { value: "20+", text: "REST endpoints delivered with Java and Spring Boot" },
      { value: "3", text: "core applications in my care: web, desktop and mobile" },
    ],
    experience: {
      title: "Experience",
      jobs: [
        {
          role: "Full Stack Software Developer",
          company: "Caja Municipal de Ica",
          date: "Feb 2025 – Present",
          points: [
            "Cut load times of several modules by 50% to 80% by refactoring Angular components and rewriting the queries behind them.",
            "Sped up critical core queries by the same margin with new indexes and better SQL Server queries.",
            "Develop all three layers of the core: Angular 19 on the web, C# and .NET on desktop and Kotlin on Android.",
            "Handle about 10 incidents and 2 new requirements a month without interrupting transactional service.",
          ],
          tech: ["Angular 19", "TypeScript", "RxJS", "Java", "Spring Boot", "SQL Server", "C#", "Kotlin"],
        },
        {
          role: "Warehouse Manager",
          company: "Grupo GARCAS Distribuciones",
          date: "Dec 2024 – Feb 2025",
          points: [
            "Cut full order preparation from over 2 hours to 1 hour by rolling out the warehouse module of a management system the company owned but did not use.",
          ],
        },
        {
          role: "IT and Logistics Analyst",
          company: "Restaurant La Frutita",
          date: "Feb 2024 – Dec 2024",
          points: [
            "Implemented the Restaurant.pe ERP across warehouse, kitchen, logistics and finance, taking the whole operation live.",
          ],
        },
        {
          role: "Programming Teaching Assistant",
          company: "Henry, remote",
          date: "Jul 2023 – Sep 2023",
          points: [
            "Supported cohorts of 18 to 20 full stack students, reviewing their code and answering questions on JavaScript, React, Node.js and SQL.",
          ],
        },
      ],
    },
    skills: {
      title: "Skills",
      main: "My daily work",
      groups: [
        { name: "Backend", items: ["Java", "Spring Boot", "REST APIs", "Microservices", "C# and .NET", "Node.js"] },
        { name: "Data", items: ["SQL Server", "T-SQL", "MySQL", "MongoDB", "Power BI"] },
        { name: "Mobile", items: ["Kotlin", "Android"] },
        { name: "Tools", items: ["Git", "Bitbucket", "Jira", "Postman", "Scrum"] },
        { name: "In my own projects", items: ["Docker", "GitHub Actions", "Azure", "React", "PostgreSQL", "Figma"] },
      ],
    },
    works: {
      title: "Projects",
      note: "The code from Caja Ica is private. Here you can see my latest project, a restaurant website and the ones from my training.",
      demo: "View demo",
      code: "View code",
      design: "View design",
      screens: "HORIZON screens",
      projects: [
        {
          name: "HORIZON",
          role: "Sole developer and designer",
          description: "Web system I built from scratch for a real lending business, based on what its administrators needed. It replaced their spreadsheet and they now use it every day.",
          points: [
            "Designed the interface, the data model and the business rules.",
            "API with more than 60 endpoints in Java and Spring Boot, with the money rules in SQL Server stored procedures.",
            "JWT access with three roles, an audit log, 97 frontend unit tests and automated deployment to Azure.",
          ],
          tech: ["Angular 22", "TypeScript", "Java 21", "Spring Boot 4", "SQL Server", "Docker", "GitHub Actions", "Azure"],
          demo: "https://horizon-demo-mu.vercel.app/",
          caption: "Clients and amounts are made up to protect the business's data. The interface is in Spanish and the code is private.",
          screens: [
            { tab: "Collections", img: horizonCobranza, text: "Who has to pay today, how much, and who is behind. Each payment is recorded from the same list." },
            { tab: "Payments by day", img: horizonMatriz, text: "The whole week at a glance: which days each client paid and which they missed." },
            { tab: "Loan", img: horizonPrestamo, text: "Terms, installments, funding source and activity for each loan." },
            { tab: "Cash", img: horizonCaja, text: "How much money is available to lend, split between own capital and investors." },
            { tab: "Summary", img: horizonResumen, text: "Portfolio, overdue rate and profit for the month, compared with the month before." },
          ],
        },
        {
          name: "La Frutita",
          img: frutita,
          description: "Website for the restaurant La Frutita, with a product catalog, search, filters, menu and cart. I built it on my own, from the interface to the API.",
          tech: ["Angular 16", "TypeScript", "Tailwind CSS", "Express", "MongoDB"],
          demo: "https://lafrutita.vercel.app/",
          caption: "Well advanced but unfinished: the company's photos and information were still missing.",
        },
        {
          name: "Glamour Glow",
          img: glamour,
          description: "Team-built web app to find and publish beauty services, with search, filters and ratings.",
          tech: ["React", "TypeScript", "Express", "MongoDB"],
          demo: "https://glamour-glow.vercel.app/",
          code: "https://github.com/EderFornero/Glamour-Glow",
        },
        {
          name: "Videogames",
          img: videogames,
          description: "Video game catalog with search, filters and sorting. A solo project, from database to interface.",
          tech: ["React", "Redux", "Express", "Sequelize", "PostgreSQL"],
          demo: "https://pi-final.vercel.app/",
          code: "https://github.com/XSiriuxX/PI_FINAL",
        },
        {
          name: "Pets",
          img: pets,
          description: "UX/UI design of a pet adoption app, from wireframes to prototype.",
          tech: ["Figma", "Wireframes", "Prototype"],
          design: "https://www.figma.com/design/S73jIGJYuikvxmxj2pnRBn/PETS?node-id=0-1",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        { name: "Master of Business Administration (MBA)", place: "Universidad Nacional de Ingeniería", date: "2026 – In progress" },
        { name: "Bachelor's degree in Systems Engineering", place: "Universidad Nacional San Luis Gonzaga", date: "2019 – 2024" },
        { name: "UX/UI Design", place: "CoderHouse", date: "2023 – 2024" },
        { name: "Full Stack Bootcamp, 800 hours", place: "Henry", date: "2023" },
        { name: "IT Support Professional Certificate", place: "Google, Coursera", date: "2022" },
      ],
      languages: "Native Spanish and B2 English, for technical reading and work meetings.",
    },
    contact: {
      title: "Let's talk",
      lead: "Looking for a developer for your team, or have a project in mind? Write to me here, by email or on WhatsApp.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      ok: "Message sent. Thanks for writing.",
      error: "The message could not be sent. Please write to",
    },
    footer: { source: "Source code of this site", top: "Back to top" },
  },
};
