import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Hero Section
      "hero.title.line1": "AUTOMATION",
      "hero.title.line2": "WITH",
      "hero.title.line3": "SERENITY.",
      "hero.subtitle": "Custom AI agents, intelligent pipelines, and modern web platforms that run your operations while you focus on growth. Based in Orlando, FL.",
      "hero.cta": "Let's Talk",
      "hero.secondaryCta": "Explore AI Radar",

      // Navigation
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.caseStudies": "Case Studies",
      "nav.aiRadar": "AI Radar",
      "nav.about": "About",
      "nav.contact": "Contact",

      // Services Section
      "services.title": "SOLUTIONS FOR YOUR VISION.",
      "services.recommended": "Recommended",
      "services.specialOffer": "Need a custom multi-agent architecture? Let's scope your workflow together.",

      // Tier 1: AI Audit & Roadmap
      "services.audit.name": "AI Audit & Roadmap",
      "services.audit.price": "Starting at $450",
      "services.audit.description": "Identify high-ROI bottlenecks in your business before building.",
      "services.audit.feature1": "Process & workflow bottleneck audit",
      "services.audit.feature2": "AI agent architecture blueprint",
      "services.audit.feature3": "Tooling & API stack recommendation (n8n, Gemini, Supabase)",
      "services.audit.feature4": "Clear ROI implementation timeline",
      "services.audit.cta": "Book Audit",

      // Tier 2: Custom AI Agents
      "services.agents.name": "Custom AI Agents",
      "services.agents.price": "Custom Scope",
      "services.agents.description": "Autonomous systems built to handle repetitive operations 24/7.",
      "services.agents.feature1": "Automated data scraping & synthesis pipelines",
      "services.agents.feature2": "Document OCR & smart extraction workflows",
      "services.agents.feature3": "Telegram / WhatsApp / CRM AI bots",
      "services.agents.feature4": "Automated content & publishing engines",
      "services.agents.feature5": "Full documentation & team handoff",
      "services.agents.cta": "Build an Agent",

      // Tier 3: Web + AI Platforms
      "services.platform.name": "Web + AI Platforms",
      "services.platform.price": "Starting at $2,000",
      "services.platform.description": "Full-stack web applications powered by intelligent backends.",
      "services.platform.feature1": "Everything in Custom AI Agents",
      "services.platform.feature2": "Modern Vue/React web portal (Vercel/Supabase)",
      "services.platform.feature3": "User auth, dashboards & role-based access",
      "services.platform.feature4": "Third-party API & webhook integrations",
      "services.platform.feature5": "Priority maintenance & monitoring",
      "services.platform.cta": "Start Project",

      // Case Studies / Selected Work Section
      "work.title": "SELECTED WORK.",
      "work.subtitle": "Production AI pipelines, OCR engines, and autonomous workflows engineered for real-world operations.",
      "work.tibumetrico.title": "Tibumétrico AI Pipeline",
      "work.tibumetrico.category": "Autonomous Media Agent",
      "work.tibumetrico.description": "End-to-end Python & Gemini pipeline that scrapes sports data, analyzes advanced metrics, renders 9:16 vertical videos, and auto-publishes articles via GitHub API & Vercel.",
      "work.fivethirty.title": "FiveThirtyAI (Route & OCR Engine)",
      "work.fivethirty.category": "Full-Stack Web + OCR",
      "work.fivethirty.description": "Route optimization and financial tracking web app built with Vue.js, Supabase, and Google Maps API, featuring automated receipt/route extraction powered by Gemini OCR.",
      "work.outreach.title": "Automated Local Outreach Engine",
      "work.outreach.category": "n8n Workflow Automation",
      "work.outreach.description": "Lead-generation automation using n8n that identifies local businesses without websites, generates custom live demo sites, and triggers automated direct mail campaigns.",

      // AI Automation Radar Section
      "radar.title": "AI AUTOMATION RADAR.",
      "radar.subtitle": "Concise, high-signal briefings on practical AI workflows, agent architectures, and automation opportunities.",
      "radar.whatHappened": "What Happened",
      "radar.businessImpact": "Business Impact",
      "radar.agentIdea": "Agent Blueprint",
      "radar.readSource": "Source",
      "radar.viewAll": "View Full Radar Archive",
      "radar.backHome": "Back to Home",
      "radar.liveProof": "Live Proof: This feed is researched, synthesized, and published automatically by a ZenithWebCraft AI Agent.",

      // Philosophy / About Section
      "philosophy.title": "THE CRAFT.",
      "philosophy.text": "I believe the best systems are born from a place of calm. With over two decades in IT operations and systems engineering, my focus is turning chaotic manual workflows into quiet, reliable, automated pipelines. Less operational noise, more clarity—applied AI engineered to run smoothly while you focus on growth.",
      "philosophy.stats.years": "Years in IT & Systems",
      "philosophy.stats.pipelines": "Custom Pipelines",
      "philosophy.stats.agents": "Autonomous Agents",
      "philosophy.stats.response": "Response Time",
      "philosophy.values.architecture.title": "Systems Architecture",
      "philosophy.values.architecture.desc": "Resilient APIs, clean data models, and fault-tolerant workflows built to scale.",
      "philosophy.values.appliedAi.title": "Applied AI",
      "philosophy.values.appliedAi.desc": "Practical Gemini & LLM agents grounded in real business ROI, not hype.",
      "philosophy.values.reliability.title": "Calm Reliability",
      "philosophy.values.reliability.desc": "Observable, documented pipelines that run quietly in the background 24/7.",
      "philosophy.values.delivery.title": "End-to-End Delivery",
      "philosophy.values.delivery.desc": "From scraping and OCR backends to polished React & Vue interfaces.",

      // Contact Section
      "contact.title": "LET'S TALK.",
      "contact.subtitle": "Have a workflow bottleneck or AI platform in mind? Let's engineer something serene together.",
      "contact.heading": "Get in Touch",
      "contact.description": "Ready to automate your operations? Send me a message and I'll get back to you within 24 hours.",
      "contact.responseTime": "Response Time:",
      "contact.responseTimeValue": "Within 24 hours",
      "contact.location": "Location:",
      "contact.locationValue": "Orlando, FL",
      "contact.availability": "Availability:",
      "contact.availabilityValue": "Monday - Saturday",
      "contact.email": "contact@zenithwebcraft.com",
      "contact.linkedin": "LinkedIn Profile",
      "contact.github": "GitHub Projects",
      "contact.form.name": "Your Name",
      "contact.form.email": "Your Email",
      "contact.form.message": "Tell me about your workflow or project",
      "contact.form.submit": "Send Message",
      "contact.form.sending": "Sending...",
      "contact.form.error": "Error",
      "contact.form.errorEmpty": "Please fill in all fields.",
      "contact.form.errorEmail": "Please enter a valid email address.",
      "contact.form.success": "Message sent!",
      "contact.form.successMessage": "Thank you for reaching out. I'll get back to you soon.",

      // Footer
      "footer.tagline": "Crafting Digital Serenity",
      "footer.subtitle": "Applied AI Agents & Workflow Automation",
      "footer.copyright": "© 2026 ZenithWebCraft. All rights reserved.",
    }
  },
  es: {
    translation: {
      // Hero Section
      "hero.title.line1": "AUTOMATIZACIÓN",
      "hero.title.line2": "CON",
      "hero.title.line3": "SERENIDAD.",
      "hero.subtitle": "Agentes de IA a medida, pipelines inteligentes y plataformas web modernas que operan tu negocio mientras te enfocas en crecer. Basado en Orlando, FL.",
      "hero.cta": "Hablemos",
      "hero.secondaryCta": "Explorar AI Radar",

      // Navigation
      "nav.home": "Inicio",
      "nav.services": "Servicios",
      "nav.caseStudies": "Casos de Éxito",
      "nav.aiRadar": "AI Radar",
      "nav.about": "Acerca de",
      "nav.contact": "Contacto",

      // Services Section
      "services.title": "SOLUCIONES PARA TU VISIÓN.",
      "services.recommended": "Recomendado",
      "services.specialOffer": "¿Necesitas una arquitectura multi-agente a medida? Definamos tu flujo juntos.",

      // Tier 1: AI Audit & Roadmap
      "services.audit.name": "Auditoría IA y Hoja de Ruta",
      "services.audit.price": "Desde $450",
      "services.audit.description": "Identifica cuellos de botella de alto ROI en tu negocio antes de construir.",
      "services.audit.feature1": "Auditoría de procesos y cuellos de botella",
      "services.audit.feature2": "Plano de arquitectura de agentes IA",
      "services.audit.feature3": "Recomendación de herramientas y APIs (n8n, Gemini, Supabase)",
      "services.audit.feature4": "Cronograma claro de implementación y ROI",
      "services.audit.cta": "Agendar Auditoría",

      // Tier 2: Custom AI Agents
      "services.agents.name": "Agentes de IA a Medida",
      "services.agents.price": "Alcance a Medida",
      "services.agents.description": "Sistemas autónomos diseñados para ejecutar operaciones repetitivas 24/7.",
      "services.agents.feature1": "Pipelines automatizados de scraping y síntesis de datos",
      "services.agents.feature2": "Flujos de OCR documental y extracción inteligente",
      "services.agents.feature3": "Bots de IA para Telegram / WhatsApp / CRM",
      "services.agents.feature4": "Motores automatizados de contenido y publicación",
      "services.agents.feature5": "Documentación completa y transferencia al equipo",
      "services.agents.cta": "Crear un Agente",

      // Tier 3: Web + AI Platforms
      "services.platform.name": "Plataformas Web + IA",
      "services.platform.price": "Desde $2,000",
      "services.platform.description": "Aplicaciones web full-stack impulsadas por backends inteligentes.",
      "services.platform.feature1": "Todo lo incluido en Agentes de IA a Medida",
      "services.platform.feature2": "Portal web moderno en Vue/React (Vercel/Supabase)",
      "services.platform.feature3": "Autenticación de usuarios, dashboards y control de roles",
      "services.platform.feature4": "Integraciones con APIs externas y webhooks",
      "services.platform.feature5": "Mantenimiento y monitoreo prioritario",
      "services.platform.cta": "Iniciar Proyecto",

      // Case Studies / Selected Work Section
      "work.title": "CASOS DE ÉXITO.",
      "work.subtitle": "Pipelines de IA en producción, motores OCR y flujos autónomos diseñados para operaciones reales.",
      "work.tibumetrico.title": "Tibumétrico AI Pipeline",
      "work.tibumetrico.category": "Agente Autónomo de Medios",
      "work.tibumetrico.description": "Pipeline integral en Python y Gemini que extrae datos deportivos, analiza métricas avanzadas, renderiza videos verticales 9:16 y publica artículos automáticamente vía GitHub API y Vercel.",
      "work.fivethirty.title": "FiveThirtyAI (Motor de Rutas y OCR)",
      "work.fivethirty.category": "Web Full-Stack + OCR",
      "work.fivethirty.description": "Aplicación web de optimización de rutas y control financiero en Vue.js, Supabase y Google Maps API, con extracción automática de recibos y rutas mediante Gemini OCR.",
      "work.outreach.title": "Motor Automatizado de Prospección Local",
      "work.outreach.category": "Automatización con n8n",
      "work.outreach.description": "Automatización de generación de leads con n8n que identifica negocios locales sin sitio web, genera demos en vivo personalizadas y dispara campañas automáticas de correo directo.",

      // AI Automation Radar Section
      "radar.title": "AI AUTOMATION RADAR.",
      "radar.subtitle": "Briefings concisos y de alto valor sobre flujos prácticos de IA, arquitecturas de agentes y oportunidades de automatización.",
      "radar.whatHappened": "Qué Pasó",
      "radar.businessImpact": "Impacto en el Negocio",
      "radar.agentIdea": "Blueprint del Agente",
      "radar.readSource": "Fuente",
      "radar.viewAll": "Ver Archivo Completo del Radar",
      "radar.backHome": "Volver al Inicio",
      "radar.liveProof": "Prueba en Vivo: Este feed es investigado, sintetizado y publicado automáticamente por un Agente de IA de ZenithWebCraft.",

      // Philosophy / About Section
      "philosophy.title": "EL ARTE.",
      "philosophy.text": "Creo que los mejores sistemas nacen desde un lugar de calma. Con más de dos décadas en operaciones de TI e ingeniería de sistemas, mi enfoque es transformar flujos manuales caóticos en pipelines automatizados, confiables y serenos. Menos ruido operativo, más claridad: IA aplicada diseñada para funcionar sin fricciones.",
      "philosophy.stats.years": "Años en TI y Sistemas",
      "philosophy.stats.pipelines": "Pipelines a Medida",
      "philosophy.stats.agents": "Agentes Autónomos",
      "philosophy.stats.response": "Tiempo de Respuesta",
      "philosophy.values.architecture.title": "Arquitectura de Sistemas",
      "philosophy.values.architecture.desc": "APIs resilientes, modelos de datos limpios y flujos tolerantes a fallos listos para escalar.",
      "philosophy.values.appliedAi.title": "IA Aplicada",
      "philosophy.values.appliedAi.desc": "Agentes prácticos con Gemini y LLMs enfocados en ROI real, no en moda.",
      "philosophy.values.reliability.title": "Confiabilidad Serena",
      "philosophy.values.reliability.desc": "Pipelines observables y documentados que operan silenciosamente 24/7.",
      "philosophy.values.delivery.title": "Entrega Integral",
      "philosophy.values.delivery.desc": "Desde backends de scraping y OCR hasta interfaces pulidas en React y Vue.",

      // Contact Section
      "contact.title": "HABLEMOS.",
      "contact.subtitle": "¿Tienes un cuello de botella operativo o plataforma de IA en mente? Construyamos algo sereno juntos.",
      "contact.heading": "Ponte en Contacto",
      "contact.description": "¿Listo para automatizar tus operaciones? Envíame un mensaje y te responderé dentro de 24 horas.",
      "contact.responseTime": "Tiempo de Respuesta:",
      "contact.responseTimeValue": "Dentro de 24 horas",
      "contact.location": "Ubicación:",
      "contact.locationValue": "Orlando, FL",
      "contact.availability": "Disponibilidad:",
      "contact.availabilityValue": "Lunes - Sábado",
      "contact.email": "contact@zenithwebcraft.com",
      "contact.linkedin": "Perfil de LinkedIn",
      "contact.github": "Proyectos en GitHub",
      "contact.form.name": "Tu Nombre",
      "contact.form.email": "Tu Correo Electrónico",
      "contact.form.message": "Cuéntame sobre tu flujo o proyecto",
      "contact.form.submit": "Enviar Mensaje",
      "contact.form.sending": "Enviando...",
      "contact.form.error": "Error",
      "contact.form.errorEmpty": "Por favor completa todos los campos.",
      "contact.form.errorEmail": "Por favor ingresa un correo electrónico válido.",
      "contact.form.success": "¡Mensaje enviado!",
      "contact.form.successMessage": "Gracias por contactarme. Te responderé pronto.",

      // Footer
      "footer.tagline": "Creando Serenidad Digital",
      "footer.subtitle": "Agentes de IA Aplicada y Automatización de Flujos",
      "footer.copyright": "© 2026 ZenithWebCraft. Todos los derechos reservados.",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;