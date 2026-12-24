import Link from "next/link";
import { ScreenshotFrame } from "@/components/screenshot-frame";
import { coldStartNote, type Project } from "@/content/projects";
import { availableScreenshots } from "@/lib/screenshots";
import { asset } from "@/lib/site";

export function ProjectEntry({ project }: { project: Project }) {
  const [preview] = availableScreenshots(project);
  const page = `/projects/${project.slug}/`;

  return (
    <article className="mx-auto max-w-4xl py-14 text-center">
      {preview && <ScreenshotFrame src={asset(preview.src)} alt={preview.alt} />}
      <p className="eyebrow mt-10">{project.kind}</p>
      <h3 className="mt-3 text-5xl">
        <Link href={page} className="hover:text-accent">{project.name}</Link>
      </h3>
      <p className="mx-auto mt-4 max-w-lg text-lg text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-3 gap-y-1">
        {project.stack.slice(0, 4).map((item) => <li key={item} className="chip">{item}</li>)}
      </ul>
      <div className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-2">
        <Link href={page} className="link">Details<span className="sr-only"> about {project.name}</span></Link>
        <a href={project.demo} className="link">Live demo</a>
        <a href={project.repository} className="link">Code</a>
      </div>
      {project.coldStart && <p className="mt-3 text-sm text-muted">{coldStartNote}</p>}
    </article>
  );
}
