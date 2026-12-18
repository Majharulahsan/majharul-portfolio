import {
  Award,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Shield,
  Terminal,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#060913] dark:text-slate-100">
      {/* Subtle top glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-emerald-500/10 via-cyan-500/5 to-transparent dark:from-emerald-500/15 dark:via-cyan-500/5" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060913]/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            <Shield className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>majharul.sec</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-400 sm:flex">
            <a href="#skills" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              Projects
            </a>
            <a href="#certifications" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              Certifications
            </a>
            <a href="#contact" className="transition hover:text-emerald-600 dark:hover:text-emerald-400">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 space-y-24">
        {/* Hero */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Seeking Entry-Level SOC Analyst Roles
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="font-mono text-lg text-emerald-600 dark:text-emerald-400">
              {PROFILE.role} · {PROFILE.tagline}
            </p>
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-emerald-500/50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400/50"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub Profile
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
              <MapPin className="h-4 w-4" />
              {PROFILE.location}
            </span>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight">Technical Skills &amp; Labs</h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="mb-4 font-mono text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & Thesis */}
        <section id="projects" className="scroll-mt-24 space-y-6">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight">Thesis &amp; Projects</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-emerald-400/40"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>
                    {project.status && (
                      <span className="shrink-0 rounded-full bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-amber-600 dark:text-amber-400">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-700 dark:text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Certifications & Education */}
        <section id="certifications" className="scroll-mt-24 grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-2xl font-bold tracking-tight">Certifications</h2>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="font-semibold">{cert.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {cert.issuer} · {cert.status}
                  </p>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      Verify certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-2xl font-bold tracking-tight">Education</h2>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight">Get in Touch</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Open to entry-level SOC Analyst, Junior Security Analyst, and defensive security opportunities.
              </p>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
              >
                <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 text-slate-700 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
              >
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
      </footer>
    </div>
  );
}
