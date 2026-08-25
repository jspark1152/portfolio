import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/content";
import { formatPeriod } from "@/lib/format";

/** 프로젝트는 정적 데이터라 전부 미리 생성한다. */
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const sections = [
    { title: "문제", body: project.problem },
    { title: "접근", body: project.approach },
    { title: "결과", body: project.result },
  ].filter((s) => s.body.length > 0);

  return (
    <article className="mx-auto max-w-content px-6 py-14 sm:py-20">
      <Link href="/#projects" className="inline-flex h-11 items-center text-sm text-fg-muted hover:text-accent">
        ← 프로젝트 목록
      </Link>

      <header className="mt-4">
        <p className="tabular text-sm text-fg-subtle">{formatPeriod(project.period)}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-fg-muted text-pretty">{project.summary}</p>
        <p className="mt-4 text-sm text-fg-subtle">{project.role}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.links.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-md border border-border px-4 py-2 text-sm transition-colors hover:border-border-strong hover:bg-surface"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        ) : null}
      </header>

      {project.metrics.length > 0 ? (
        <dl className="mt-12 grid gap-6 rounded-xl border border-border bg-surface p-6 sm:grid-cols-2">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="text-sm text-fg-subtle">{metric.label}</dt>
              <dd className="tabular mt-1 font-mono text-2xl font-semibold text-accent">
                {metric.value}
              </dd>
              {metric.note ? (
                <p className="mt-1 text-xs text-fg-subtle">{metric.note}</p>
              ) : null}
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-16 space-y-12">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-sm font-semibold tracking-widest text-fg-subtle uppercase">
              {section.title}
            </h2>
            <div className="mt-4 space-y-4 text-fg-muted leading-relaxed">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
