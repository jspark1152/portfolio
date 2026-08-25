import Link from "next/link";
import {
  profile,
  skills,
  experiences,
  education,
  writings,
  featuredProjects,
} from "@/content";
import { Section } from "@/components/section";
import { formatPeriod } from "@/lib/format";

export default function Home() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="mx-auto max-w-wide px-6 py-16 sm:py-24 lg:py-32">
        <p className="text-sm font-medium tracking-wide text-accent">
          {profile.role}
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-content text-lg text-fg-muted text-pretty sm:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover sm:py-2.5"
          >
            이메일 보내기
          </a>
          {profile.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-border-strong hover:bg-surface sm:py-2.5"
            >
              이력서 (PDF)
            </a>
          ) : null}
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-border-strong hover:bg-surface sm:py-2.5"
            >
              {s.label}
            </a>
          ))}
        </div>
      </section>

      {/* ── About ──────────────────────────────────────────── */}
      <Section id="about" title="About">
        <div className="max-w-content space-y-4 text-fg-muted leading-relaxed">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      {/* ── Skills ─────────────────────────────────────────── */}
      <Section id="skills" title="Skills">
        <dl className="grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <dt className="text-sm font-semibold">{group.category}</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-fg-muted"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ── Projects ───────────────────────────────────────── */}
      <Section
        id="projects"
        title="Projects"
        lead="문제 정의부터 결과 지표까지, 직접 맡아 끝낸 일들입니다."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
            >
              <p className="tabular text-xs text-fg-subtle">
                {formatPeriod(project.period)}
              </p>
              <h3 className="mt-2 text-lg font-semibold group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-fg-muted leading-relaxed">
                {project.summary}
              </p>

              {project.metrics.length > 0 ? (
                <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt className="text-xs text-fg-subtle">{metric.label}</dt>
                      <dd className="tabular mt-0.5 font-mono text-sm font-medium text-accent">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </Section>

      {/* ── Experience ─────────────────────────────────────── */}
      <Section id="experience" title="Experience">
        <ol className="space-y-12">
          {experiences.map((exp) => (
            <li
              key={`${exp.company}-${exp.period.start}`}
              className="grid gap-2 sm:grid-cols-[10rem_1fr] sm:gap-8"
            >
              <p className="tabular pt-1 text-sm text-fg-subtle">
                {formatPeriod(exp.period)}
              </p>
              <div>
                <h3 className="font-semibold">
                  {exp.company}{" "}
                  <span className="font-normal text-fg-muted">{exp.role}</span>
                </h3>
                {exp.description ? (
                  <p className="mt-1 text-sm text-fg-subtle">{exp.description}</p>
                ) : null}
                <ul className="mt-4 space-y-2 text-sm text-fg-muted leading-relaxed">
                  {exp.highlights.map((h) => (
                    <li key={h} className="before:mr-2 before:text-fg-subtle before:content-['—']">
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-subtle"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 내용이 없으면 섹션 자체를 렌더링하지 않는다 */}
      {writings.length > 0 ? (
        <Section id="writing" title="Writing & Talks">
          <ul className="space-y-5">
            {writings.map((w) => (
              <li key={w.title} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <p className="tabular text-sm text-fg-subtle">{w.date.replace("-", ".")}</p>
                <div>
                  {w.href ? (
                    <a href={w.href} target="_blank" rel="noreferrer" className="font-medium hover:text-accent">
                      {w.title}
                    </a>
                  ) : (
                    <span className="font-medium">{w.title}</span>
                  )}
                  <p className="mt-0.5 text-sm text-fg-subtle">{w.venue}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {education.length > 0 ? (
        <Section id="education" title="Education">
          <ul className="space-y-5">
            {education.map((edu) => (
              <li key={edu.school} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <p className="tabular text-sm text-fg-subtle">{formatPeriod(edu.period)}</p>
                <div>
                  <h3 className="font-medium">{edu.school}</h3>
                  <p className="mt-0.5 text-sm text-fg-muted">{edu.degree}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* ── Contact ────────────────────────────────────────── */}
      <Section id="contact" title="Contact">
        <div className="max-w-content">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block py-2 font-mono text-xl break-all hover:text-accent sm:text-2xl"
          >
            {profile.email}
          </a>
          <p className="mt-3 text-sm text-fg-subtle">{profile.location}</p>
        </div>
      </Section>
    </>
  );
}
