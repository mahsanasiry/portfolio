import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScreenshotFrame } from "@/components/screenshot-frame";
import { coldStartNote, projects } from "@/content/projects";
import { availableScreenshots } from "@/lib/screenshots";
import { asset, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `${siteUrl}/projects/${slug}/` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="container-page py-12 sm:py-16">
      <p><Link href="/#work" className="link">Back to all work</Link></p>
      <p className="mt-8 font-semibold text-accent">{project.kind}</p>
      <h1 className="mt-2 text-4xl sm:text-5xl">{project.name}</h1>
      <div className="with-margin mt-8">
        <div className="max-w-prose">
          <p className="text-lg">{project.summary}</p>
          <h2 className="mt-10 text-2xl">The problem</h2>
          <p className="mt-3">{project.problem}</p>
          <h2 className="mt-10 text-2xl">My contribution</h2>
          <p className="mt-3">{project.contribution}</p>
          <h2 className="mt-10 text-2xl">Implemented features</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
        <div className="margin-note">
          <p><a href={project.repository} className="link">Source code</a></p>
          <p><a href={project.demo} className="link">Live demo</a></p>
          {project.demoNote && <p className="mt-2">{project.demoNote}</p>}
          {project.coldStart && <p className="mt-2">{coldStartNote}</p>}
          <p className="mt-4">{project.stack.join(" · ")}</p>
        </div>
      </div>
      {availableScreenshots(project).map(({ src, alt }) => (
        <ScreenshotFrame key={src} src={asset(src)} alt={alt} className="mt-10" imageClassName="max-h-[60rem]" />
      ))}
    </article>
  );
}
