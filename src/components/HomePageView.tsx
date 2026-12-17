import Image from "next/image";
import Link from "next/link";
import heroAvatar from "@/hero-avatar.png";
import { HomeLinks } from "@/components/HomeLinks";
import { getAllProjects } from "@/lib/projects";
import { getProjectPath, siteCopy, type Locale } from "@/lib/site-content";

export function HomePageView({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale].home;
  const projects = getAllProjects(locale);

  return (
    <main className="page-width pb-16">
      <section className="flex flex-col gap-5 py-10 sm:flex-row sm:items-start">
        <Image
          src={heroAvatar}
          alt={copy.avatarAlt}
          width={88}
          height={88}
          priority
          className="h-22 w-22 shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold">{copy.name}</h1>
          <p className="text-[var(--muted)]">{copy.role}</p>
          <p className="leading-7">{copy.bio}</p>
          <HomeLinks locale={locale} />
        </div>
      </section>

      <section aria-labelledby="projects-title" className="border-t border-[var(--line)] pt-10">
        <h2 id="projects-title" className="text-lg font-semibold">
          {copy.projectsTitle}
        </h2>

        {projects.length === 0 ? (
          <p className="mt-6 text-[var(--muted)]">{copy.emptyState}</p>
        ) : (
          <ul className="mt-6 flex flex-col gap-8" role="list">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={getProjectPath(locale, project.slug)}
                  className="font-medium underline-offset-4 hover:text-[var(--accent)] hover:underline"
                >
                  {project.title}
                </Link>
                {project.summary ? (
                  <p className="mt-2 leading-7 text-[var(--muted)]">{project.summary}</p>
                ) : null}
                {project.stack.length > 0 ? (
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {project.stack.join(" · ")}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
