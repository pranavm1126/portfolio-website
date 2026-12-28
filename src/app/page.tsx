import { portfolioData } from "@/data/portfolio";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100">
      {/* Subtle ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(63,63,70,0.28),transparent)]"
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
          >
            {portfolioData.name}
            <span className="text-zinc-500">.dev</span>
          </a>

          <ul className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.email}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
          >
            {portfolioData.email}
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Hero */}
        <section id="about" className="pb-20 pt-24 sm:pt-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {portfolioData.availability}
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-100 sm:text-6xl">
            {portfolioData.name}
            <span className="block text-zinc-500">{portfolioData.role}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            {portfolioData.tagline} {portfolioData.about}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-800 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </section>

        <div className="h-px bg-zinc-800/80" />

        {/* Projects */}
        <section id="projects" className="py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                Projects
              </h2>
            </div>
            <a
              href={portfolioData.social.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              GitHub &rarr;
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700 hover:bg-zinc-900/70"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-medium text-zinc-100 group-hover:text-white">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-800/70 pt-4 text-xs font-medium">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-300 transition-colors hover:text-white"
                    >
                      {project.backendGithub ? "Frontend" : "Source Code"} &rarr;
                    </a>
                    {project.backendGithub && (
                      <a
                        href={project.backendGithub}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-300 transition-colors hover:text-white"
                      >
                        Backend &rarr;
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        Live Demo &rarr;
                      </a>
                    )}
                    {project.api && (
                      <a
                        href={project.api}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        API &rarr;
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="h-px bg-zinc-800/80" />

        {/* Experience */}
        <section id="experience" className="py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Career
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Experience
          </h2>

          <div className="mt-10 space-y-10">
            {portfolioData.experience.map((exp) => (
              <div
                key={`${exp.company}-${exp.role}`}
                className="grid gap-3 sm:grid-cols-[180px_1fr]"
              >
                <div className="font-mono text-xs text-zinc-500 sm:pt-1">
                  {exp.period}
                </div>
                <div>
                  <h3 className="text-base font-medium text-zinc-100">
                    {exp.role}{" "}
                    <span className="text-zinc-500">· {exp.company}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {exp.description}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-zinc-400">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-zinc-800/80" />

        {/* Skills */}
        <section id="skills" className="py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Toolbox
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Skills
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {portfolioData.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1 text-sm text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-zinc-800/80" />

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Get in Touch
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              Whether you have a role in mind, a project idea, or just want to
              say hello, feel free to reach out.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.email}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
              >
                {portfolioData.email}
              </a>
              <a
                href={`tel:${portfolioData.phone.replace(/\s/g, "")}`}
                className="rounded-full border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                {portfolioData.phone}
              </a>
              <a
                href={portfolioData.social.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                GitHub
              </a>
              <a
                href={portfolioData.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-zinc-800 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            &copy; 2026 {portfolioData.name}. All rights reserved.
          </p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
