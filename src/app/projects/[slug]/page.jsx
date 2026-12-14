import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Github } from 'lucide-react';
import { PROJECTS, getProjectBySlug } from '@/data/projects';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — Plabon Krishna Banik`,
    description: project.tagline,
  };
}

export default function ProjectCaseStudyPage({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-3xl font-semibold text-lab-text">
          Project Not Found
        </h1>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-lab-cyan"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Laboratory
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-lab-bg px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lab-muted transition-colors hover:text-lab-cyan"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Exhibition
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <span className="lab-eyebrow">{project.category}</span>
          <span className="rounded-full border border-lab-border bg-lab-secondary px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-lab-muted">
            {project.status}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-semibold text-lab-text sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-lab-muted">
          {project.description}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-lab-border bg-lab-secondary/80 px-3 py-1 font-mono text-xs text-lab-text"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.screenshot && (
          <div className="mt-10 overflow-hidden rounded-3xl border border-lab-border bg-lab-secondary/60 p-2 shadow-2xl shadow-black/60">
            <img
              src={project.screenshot}
              alt={`${project.title} preview`}
              className="aspect-[16/9] w-full rounded-2xl object-cover"
            />
          </div>
        )}

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="lab-surface rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-lab-cyan">
              Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-lab-muted">
              {project.problem}
            </p>
          </div>
          <div className="lab-surface rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-lab-cyan">
              Solution Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-lab-muted">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="lab-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Implemented Features
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-lab-muted">
              {project.implementedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lab-surface rounded-2xl p-6">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-300">
              <Clock className="h-4 w-4" />
              Planned Extensions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-lab-muted">
              {project.plannedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-lab-border pt-8">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-lab-blue px-6 py-3 text-sm font-medium text-white shadow-lab-glow hover:bg-lab-blue/90"
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
