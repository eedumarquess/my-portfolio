import Link from "next/link";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { type Project } from "@/lib/projects";
import { getHomePath, siteCopy, type Locale } from "@/lib/site-content";

type ProjectDetailPageProps = {
  locale: Locale;
  project: Project;
};

export function ProjectDetailPage({ locale, project }: ProjectDetailPageProps) {
  const copy = siteCopy[locale].projectDetail;
  const facts = [
    { label: copy.sections.context, value: project.context },
    { label: copy.sections.challenge, value: project.challenge },
    { label: copy.sections.role, value: project.role },
    { label: copy.sections.outcome, value: project.outcome },
    { label: copy.sections.stack, value: project.stack.join(" · ") },
  ].filter((item) => item.value);

  return (
    <main className="page-width pb-16">
      <article>
        <header className="py-10">
          <h1 className="text-2xl font-semibold leading-tight">{project.title}</h1>
          {project.summary ? (
            <p className="mt-4 leading-7 text-[var(--muted)]">{project.summary}</p>
          ) : null}

          {project.links.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2" role="list">
              {project.links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <li key={`${link.kind}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="underline underline-offset-4 hover:text-[var(--accent)]"
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      {link.label || copy.linkLabels[link.kind]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : null}

          {facts.length > 0 ? (
            <dl className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-8">
              {facts.map((item) => (
                <div key={item.label}>
                  <dt className="text-sm font-semibold">{item.label}</dt>
                  <dd className="mt-1 leading-7 text-[var(--muted)]">{item.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </header>

        <div className="rich-prose border-t border-[var(--line)] pt-8">
          <ReactMarkdown rehypePlugins={[rehypeRaw]}>{project.content}</ReactMarkdown>
        </div>

        <footer className="mt-12 border-t border-[var(--line)] pt-6">
          <Link href={getHomePath(locale)} className="hover:text-[var(--accent)]">
            {copy.backLabel}
          </Link>
        </footer>
      </article>
    </main>
  );
}
