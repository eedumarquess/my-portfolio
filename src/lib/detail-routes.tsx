import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetailPage } from "@/components/pages/PostDetailPage";
import { ProjectDetailPage } from "@/components/pages/ProjectDetailPage";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import { siteCopy, type Locale } from "@/lib/site-content";

type SlugParams = { params: Promise<{ slug: string }> };

const projectsSectionTitle: Record<Locale, string> = {
  pt: "Projetos",
  en: "Projects",
};

/**
 * Gera as exports da rota `/blog/[slug]` (ou `/en/blog/[slug]`) para um idioma.
 * Cada `page.tsx` só reexporta o resultado, porque o Next exige um arquivo por rota.
 */
export function createPostRoute(locale: Locale) {
  return {
    async generateMetadata({ params }: SlugParams): Promise<Metadata> {
      const { slug } = await params;
      const post = getPostBySlug(slug, locale);

      if (!post) {
        return { title: siteCopy[locale].blogPost.notFoundTitle };
      }

      return {
        title: `${post.title} — Blog`,
        description: post.summary || undefined,
      };
    },
    generateStaticParams() {
      return getPostSlugs(locale).map((slug) => ({ slug }));
    },
    async Page({ params }: SlugParams) {
      const { slug } = await params;
      const post = getPostBySlug(slug, locale);

      if (!post) {
        notFound();
      }

      return <PostDetailPage locale={locale} post={post} />;
    },
  };
}

/** Equivalente de `createPostRoute` para `/projetos/[slug]` e `/en/projects/[slug]`. */
export function createProjectRoute(locale: Locale) {
  return {
    async generateMetadata({ params }: SlugParams): Promise<Metadata> {
      const { slug } = await params;
      const project = getProjectBySlug(slug, locale);

      if (!project) {
        return { title: siteCopy[locale].projectDetail.notFoundTitle };
      }

      return {
        title: `${project.title} — ${projectsSectionTitle[locale]}`,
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
