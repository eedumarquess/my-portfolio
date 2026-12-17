import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/pages/ProjectDetailPage";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import { siteCopy, type Locale } from "@/lib/site-content";

type SlugParams = { params: Promise<{ slug: string }> };

/**
 * Gera as exports da rota `/projetos/[slug]` (ou `/en/projects/[slug]`) para um idioma.
 * Cada `page.tsx` só reexporta o resultado, porque o Next exige um arquivo por rota.
 */
export function createProjectRoute(locale: Locale) {
  return {
    async generateMetadata({ params }: SlugParams): Promise<Metadata> {
      const { slug } = await params;
      const project = getProjectBySlug(slug, locale);

      if (!project) {
        return { title: siteCopy[locale].projectDetail.notFoundTitle };
      }

      return {
        title: `${project.title} — ${siteCopy[locale].home.name}`,
        description: project.summary || undefined,
      };
    },
    generateStaticParams() {
      return getProjectSlugs(locale).map((slug) => ({ slug }));
    },
    async Page({ params }: SlugParams) {
      const { slug } = await params;
      const project = getProjectBySlug(slug, locale);

      if (!project) {
        notFound();
      }

      return <ProjectDetailPage locale={locale} project={project} />;
    },
  };
}
