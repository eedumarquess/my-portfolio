export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

type LocaleCopy = {
  metadata: {
    title: string;
    description: string;
  };
  navigation: {
    brandAriaLabel: string;
    languageLabel: string;
    languageOptions: {
      locale: Locale;
      label: string;
      shortLabel: string;
    }[];
  };
  home: {
    name: string;
    role: string;
    bio: string;
    avatarAlt: string;
    projectsTitle: string;
    emptyState: string;
  };
  projectDetail: {
    notFoundTitle: string;
    backLabel: string;
    sections: {
      context: string;
      challenge: string;
      role: string;
      outcome: string;
      stack: string;
    };
    linkLabels: {
      demo: string;
      repository: string;
      article: string;
      external: string;
    };
  };
  homeLinks: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
  };
};

const languageOptions: LocaleCopy["navigation"]["languageOptions"] = [
  { locale: "pt", label: "Português (BR)", shortLabel: "PT" },
  { locale: "en", label: "English", shortLabel: "EN" },
];

export const siteCopy: Record<Locale, LocaleCopy> = {
  pt: {
    metadata: {
      title: "Eduardo Marques — Backend engineer",
      description:
        "Backend engineer focado em automação, integrações, filas e IA aplicada.",
    },
    navigation: {
      brandAriaLabel: "Voltar para a página inicial",
      languageLabel: "Idioma",
      languageOptions,
    },
    home: {
      name: "Eduardo Marques",
      role: "Backend engineer · automação, integrações, filas e IA aplicada",
      bio: "Construo backends em NestJS, TypeScript e Python que tiram trabalho manual da operação: integrações entre sistemas, processamento de documentos e filas com retry, idempotência e rastreabilidade.",
      avatarAlt: "Foto de Eduardo Marques.",
      projectsTitle: "Projetos",
      emptyState: "Nenhum projeto publicado ainda.",
    },
    projectDetail: {
      notFoundTitle: "Projeto não encontrado",
      backLabel: "← Voltar",
      sections: {
        context: "Contexto",
        challenge: "Problema",
        role: "Atuação",
        outcome: "Resultado",
        stack: "Stack",
      },
      linkLabels: {
        demo: "Abrir demo",
        repository: "Ver repositório",
        article: "Ler artigo",
        external: "Abrir link",
      },
    },
    homeLinks: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      resume: "Currículo",
    },
  },
  en: {
    metadata: {
      title: "Eduardo Marques — Backend engineer",
      description:
        "Backend engineer focused on automation, integrations, queues, and applied AI.",
    },
    navigation: {
      brandAriaLabel: "Go back to the homepage",
      languageLabel: "Language",
      languageOptions,
    },
    home: {
      name: "Eduardo Marques",
      role: "Backend engineer · automation, integrations, queues, and applied AI",
      bio: "I build backends in NestJS, TypeScript, and Python that take manual work out of operations: system integrations, document processing, and queues with retries, idempotency, and traceability.",
      avatarAlt: "Photo of Eduardo Marques.",
      projectsTitle: "Projects",
      emptyState: "No projects published yet.",
    },
    projectDetail: {
      notFoundTitle: "Project not found",
      backLabel: "← Back",
      sections: {
        context: "Context",
        challenge: "Problem",
        role: "Role",
        outcome: "Outcome",
        stack: "Stack",
      },
      linkLabels: {
        demo: "Open demo",
        repository: "View repository",
        article: "Read article",
        external: "Open link",
      },
    },
    homeLinks: {
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
      resume: "Resume",
    },
  },
};

const HOME_LINKS = {
  github: "https://github.com/eedumarquess",
  linkedin: "https://www.linkedin.com/in/eduardo-marquess/",
  email: "mailto:eedumarquess@gmail.com",
  resume: {
    pt: "/curriculo-eduardo-marques-pt-br.pdf",
    en: "/resume-eduardo-marques-en.pdf",
  },
} as const;

function normalizePathname(pathname: string): string {
  if (!pathname) {
    return "/";
  }

  const cleanPath = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (cleanPath === "") {
    return "/";
  }

  return cleanPath.endsWith("/") && cleanPath !== "/"
    ? cleanPath.slice(0, -1)
    : cleanPath;
}

function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePathname(pathname);

  if (normalized === "/en") {
    return "/";
  }

  if (normalized.startsWith("/en/")) {
    return normalized.slice(3);
  }

  return normalized;
}

export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = normalizePathname(pathname);
  return normalized === "/en" || normalized.startsWith("/en/") ? "en" : "pt";
}

export function getHomePath(locale: Locale): string {
  return locale === "en" ? "/en" : "/";
}

export function getProjectPath(locale: Locale, slug: string): string {
  return locale === "en" ? `/en/projects/${slug}` : `/projetos/${slug}`;
}

/** Caminho equivalente no outro idioma (home ou página de projeto). */
export function getLocalizedPath(pathname: string, locale: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  const projectMatch = basePath.match(/^\/(?:projetos|projects)\/([^/]+)$/);

  if (projectMatch) {
    return getProjectPath(locale, projectMatch[1]);
  }

  return getHomePath(locale);
}

export function getHomeLinks(locale: Locale) {
  const labels = siteCopy[locale].homeLinks;

  return [
    {
      key: "github",
      label: labels.github,
      href: HOME_LINKS.github,
      external: true,
    },
    {
      key: "linkedin",
      label: labels.linkedin,
      href: HOME_LINKS.linkedin,
      external: true,
    },
    {
      key: "email",
      label: labels.email,
      href: HOME_LINKS.email,
      external: true,
    },
    {
      key: "resume",
      label: labels.resume,
      href: HOME_LINKS.resume[locale],
      external: false,
    },
  ] as const;
}
