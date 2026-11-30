// Repositórios públicos exibidos em /projects (descrições tiradas do GitHub em 2026-11-30).
// `featured` marca os que aparecem também na home.
export const repos = [
  {
    name: "tracelog",
    url: "https://github.com/svitorz/tracelog",
    featured: true,
    description: {
      pt: "Monitoramento de eventos técnicos e logs: ingestão por HTTP, importador de arquivos de log, CLI e uma API JSON somente leitura. Arquitetura hexagonal, demo com Docker Compose e CI.",
      en: "Technical event and log monitoring: HTTP ingestion, a log file importer, a CLI and a read-only JSON API. Hexagonal architecture, Docker Compose demo and CI.",
    },
    stack: ["Go", "PostgreSQL", "Docker"],
  },
  {
    name: "url-shortner",
    url: "https://github.com/svitorz/url-shortner",
    featured: true,
    description: {
      pt: "Encurtador de URLs com contas, contagem de cliques, QR code e redirect com cache no Redis. Testes de integração com Postgres real, CI e teste de carga com os números medidos.",
      en: "URL shortener with accounts, click counts, QR codes and Redis-cached redirects. Integration tests against a real Postgres, CI and a load test with measured numbers.",
    },
    stack: ["Go", "Gin", "Vue 3", "PostgreSQL", "Redis", "nginx"],
  },
  {
    name: "sells",
    url: "https://github.com/svitorz/sells",
    featured: true,
    description: {
      pt: "Sistema de vendas desktop e open source para pequenos negócios, com interface em JavaFX.",
      en: "Open source desktop sales system for small businesses, with a JavaFX interface.",
    },
    stack: ["Java 21", "Spring Boot", "JPA", "Flyway", "PostgreSQL", "JavaFX"],
  },
  {
    name: "ecommerce",
    url: "https://github.com/svitorz/ecommerce",
    featured: false,
    description: {
      pt: "Demo de e-commerce com catálogo, carrinho, checkout e painel administrativo.",
      en: "E-commerce demo with a product catalog, cart, checkout and admin panel.",
    },
    stack: ["Laravel 11", "Vue 3", "Tailwind", "PostgreSQL"],
  },
  {
    name: "DevBook",
    url: "https://github.com/svitorz/DevBook",
    featured: false,
    description: {
      pt: "API REST de rede social: usuários, seguidores, publicações e curtidas, com autenticação JWT e front em Vue 3. Um docker compose sobe tudo.",
      en: "Social network REST API: users, follows, posts and likes, with JWT auth and a Vue 3 front end. One docker compose command runs everything.",
    },
    stack: ["Go", "Gorilla/Mux", "GORM", "MySQL", "Vue 3", "TypeScript"],
  },
];
