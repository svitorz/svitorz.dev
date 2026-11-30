// Textos da interface em cada idioma. O conteúdo dos artigos do DEV fica só em
// português; a versão em inglês avisa isso na página de textos.
export const messages = {
  pt: {
    meta: {
      home: {
        title: "Vitor Souza — desenvolvedor de software",
        description:
          "Vitor Souza, desenvolvedor de software na Lumiun, estudante de Sistemas de Informação no IFSP e líder voluntário de um AWS Student Builder Group.",
      },
      projects: {
        title: "Projetos — Vitor Souza",
        description: "Repositórios públicos de Vitor Souza: Go, Java, PHP e Vue.",
      },
      writing: {
        title: "Textos — Vitor Souza",
        description: "Artigos de Vitor Souza sobre desenvolvimento de software, publicados no DEV Community.",
      },
    },
    a11y: {
      skip: "Pular para o conteúdo",
      nav: "Navegação principal",
      home: "Vitor Souza, início",
      switchLang: "Read this site in English",
      darkTheme: "Tema escuro",
      external: "(abre em outra aba)",
    },
    nav: {
      about: "Sobre",
      work: "Trabalho",
      projects: "Projetos",
      writing: "Textos",
      contact: "Contato",
    },
    langShort: "EN",
    hero: {
      txt: "Desenvolvedor de software. Trabalho perto do backend, das APIs e das partes que mantêm os sistemas de pé.",
      loc: "Votuporanga, SP, Brasil",
      work: "Desenvolvedor na Lumiun",
      community: "Líder voluntário de um AWS Student Builder Group",
      study: "Sistemas de Informação no IFSP",
      mail: "E-mail",
      labels: {
        txt: "Resumo",
        loc: "Onde estou",
        work: "Trabalho",
        community: "Comunidade",
        study: "Estudo",
        mail: "Contato",
      },
    },
    about: {
      title: "Sobre",
      lead: "Comecei pelo curso técnico integrado ao ensino médio, na área de informática. Foi ali que o computador deixou de ser só uma ferramenta e virou um lugar para investigar.",
      body: "Hoje curso Sistemas de Informação no IFSP, campus Votuporanga, e trabalho como desenvolvedor na Lumiun. Gosto de entender como as peças se conectam: do código e dos dados às redes, aos sistemas operacionais e à infraestrutura.",
    },
    work: {
      title: "Trabalho",
      present: "hoje",
      stackLabel: "Stack no dia a dia",
      lumiun: {
        role: "Software Developer Junior",
        org: "Lumiun, ecossistema Lumiun DNS",
        text: "Desenvolvo e mantenho sistemas, APIs e componentes do produto. No dia a dia, transito principalmente pelo backend e por sistemas ligados a DNS e infraestrutura.",
      },
    },
    community: {
      title: "Comunidade",
      since: "Desde 2026, como voluntário",
      role: "Student Builder Group Leader",
      org: "AWS Builder Center",
      text: "Lidero, como voluntário, um Student Builder Group: uma comunidade estudantil que aprende computação em nuvem na prática, dentro de um programa da AWS. Reúno estudantes, organizo encontros e compartilho o que aprendemos construindo na AWS.",
      link: "Perfil no AWS Builder Center",
    },
    education: {
      title: "Formação",
      inProgress: "em andamento",
      completed: "concluído",
      degree: "Sistemas de Informação",
      degreeSchool: "IFSP, campus Votuporanga",
      technical: "Técnico em informática integrado ao ensino médio",
      technicalSchool: "Ensino médio técnico",
    },
    projects: {
      title: "Projetos",
      intro: "Repositórios públicos onde guardo o que estou estudando e construindo.",
      homeIntro: "Alguns dos repositórios em que mais tenho trabalhado.",
      all: (n) => `Ver todos os ${n} projetos`,
      source: "Código no GitHub",
    },
    writing: {
      title: "Textos",
      intro: "Escrevo para organizar o que aprendo: desenvolvimento, tecnologia e as perguntas que aparecem enquanto um software é construído.",
      all: (n) => `Ver todos os ${n} textos`,
      profile: "Perfil no DEV Community",
      minutes: (n) => `${n} min de leitura`,
      languageNote: "",
    },
    contact: {
      title: "Contato",
      text: "O jeito mais rápido de falar comigo é por e-mail. Também estou nestes lugares:",
    },
    footer: {
      offline: "Fora do código: música, cinema, jogos e basquete.",
      source: "Código-fonte deste site",
    },
  },

  en: {
    meta: {
      home: {
        title: "Vitor Souza — software developer",
        description:
          "Vitor Souza, software developer at Lumiun, Information Systems student at IFSP and volunteer leader of an AWS Student Builder Group.",
      },
      projects: {
        title: "Projects — Vitor Souza",
        description: "Public repositories by Vitor Souza: Go, Java, PHP and Vue.",
      },
      writing: {
        title: "Writing — Vitor Souza",
        description: "Articles by Vitor Souza about software development, published on DEV Community.",
      },
    },
    a11y: {
      skip: "Skip to content",
      nav: "Main navigation",
      home: "Vitor Souza, home",
      switchLang: "Ler este site em português",
      darkTheme: "Dark theme",
      external: "(opens in a new tab)",
    },
    nav: {
      about: "About",
      work: "Work",
      projects: "Projects",
      writing: "Writing",
      contact: "Contact",
    },
    langShort: "PT",
    hero: {
      txt: "Software developer. I work close to the backend, the APIs and the parts that keep systems running.",
      loc: "Votuporanga, São Paulo, Brazil",
      work: "Developer at Lumiun",
      community: "Volunteer leader of an AWS Student Builder Group",
      study: "Information Systems at IFSP",
      mail: "Email",
      labels: {
        txt: "Summary",
        loc: "Location",
        work: "Work",
        community: "Community",
        study: "Studies",
        mail: "Contact",
      },
    },
    about: {
      title: "About",
      lead: "I started with a technical IT course alongside high school. That is where the computer stopped being just a tool and became something to investigate.",
      body: "Today I study Information Systems at IFSP, Votuporanga campus, and work as a developer at Lumiun. I like understanding how the pieces connect: from code and data to networks, operating systems and infrastructure.",
    },
    work: {
      title: "Work",
      present: "present",
      stackLabel: "Day-to-day stack",
      lumiun: {
        role: "Software Developer Junior",
        org: "Lumiun, Lumiun DNS ecosystem",
        text: "I build and maintain systems, APIs and product components. Day to day, I work mostly on the backend and on systems related to DNS and infrastructure.",
      },
    },
    community: {
      title: "Community",
      since: "Since 2026, as a volunteer",
      role: "Student Builder Group Leader",
      org: "AWS Builder Center",
      text: "I volunteer as the leader of a Student Builder Group: a student community that learns cloud computing hands-on, as part of an AWS program. I bring students together, organize meetups and share what we learn building on AWS.",
      link: "Profile on AWS Builder Center",
    },
    education: {
      title: "Education",
      inProgress: "in progress",
      completed: "completed",
      degree: "Information Systems",
      degreeSchool: "IFSP, Votuporanga campus",
      technical: "Technical IT course integrated with high school",
      technicalSchool: "Technical high school",
    },
    projects: {
      title: "Projects",
      intro: "Public repositories where I keep what I am studying and building.",
      homeIntro: "Some of the repositories I have been working on the most.",
      all: (n) => `See all ${n} projects`,
      source: "Code on GitHub",
    },
    writing: {
      title: "Writing",
      intro: "I write to organize what I learn: software development, technology and the questions that come up while building software.",
      all: (n) => `See all ${n} articles`,
      profile: "Profile on DEV Community",
      minutes: (n) => `${n} min read`,
      languageNote: "These articles are written in Portuguese.",
    },
    contact: {
      title: "Contact",
      text: "Email is the fastest way to reach me. You can also find me here:",
    },
    footer: {
      offline: "Away from code: music, film, games and basketball.",
      source: "Source code for this site",
    },
  },
};
