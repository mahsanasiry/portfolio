import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { ProjectEntry } from "@/components/project-entry";
import { Section } from "@/components/section";
import { about, certifications, education, experience, freelance, languages, profile, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { asset } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <div className="container-page grid items-end gap-12 py-14 sm:py-24 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div>
          <p className="eyebrow">{profile.title}</p>
          <h1 className="mt-6 text-6xl sm:text-8xl">
            Mahsa <br />
            <em className="text-accent">Nasiri</em>
          </h1>
          <p className="mt-8 max-w-xl font-display text-2xl leading-snug sm:text-3xl">{profile.headline}</p>
          <p className="mt-4 max-w-xl text-muted">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/#work" className="button button-primary">View projects</Link>
            <Link href="/#contact" className="button">Contact me</Link>
            <a href={asset(profile.resume)} download className="link px-2 text-sm">Download résumé</a>
          </div>
        </div>
        <div className="flex aspect-[3/4] w-full max-w-xs flex-col items-center justify-between justify-self-center rounded-t-full bg-wine px-8 pt-24 pb-10 text-center text-ivory">
          <p aria-hidden="true" className="font-display text-8xl italic">mn</p>
          <p className="border-t border-ivory/30 pt-5 font-display text-xl leading-snug">{profile.availability}</p>
        </div>
      </div>

      <Section id="work" title="Selected work" centered>
        <div className="divide-y divide-rule">
          {projects.map((project) => <ProjectEntry key={project.slug} project={project} />)}
        </div>
      </Section>

      <Section id="freelance" title="Freelance">
        <p className="max-w-2xl font-display text-2xl leading-snug">{freelance.intro}</p>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {freelance.services.map(({ title, text }) => (
            <li key={title} className="border-t border-ink pt-4">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-2xl">{freelance.fit}</p>
        <h3 className="mt-12 text-3xl">How a project works</h3>
        <ol className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {freelance.steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4">
              <span aria-hidden="true" className="font-display text-3xl text-accent italic">{index + 1}</span>
              <div>
                <h4 className="font-medium">{title}</h4>
                <p className="text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-muted">{freelance.timezone}</p>
        <Link href="/#contact" className="button button-primary mt-6">Discuss a project</Link>
      </Section>

      <Section id="experience" title="Experience">
        <p className="eyebrow">{experience.period}</p>
        <h3 className="mt-3 text-3xl">{experience.role}</h3>
        <p className="mt-1">{experience.organisation}</p>
        <p className="mt-1 text-muted">{experience.volunteerNote}</p>
        <p className="mt-4 max-w-prose text-muted">{experience.context}</p>
        <h4 className="mt-8 font-medium">My contribution</h4>
        <ul className="mt-3 max-w-prose divide-y divide-rule border-y border-rule">
          {experience.contributions.map((item) => <li key={item} className="py-3">{item}</li>)}
        </ul>
        <p className="mt-5 text-muted">How we worked: {experience.collaboration}</p>
        <div className="mt-6 flex flex-wrap gap-7">
          <a href={experience.pullRequests} className="link">My pull requests</a>
          <a href={experience.repository} className="link">Team repository</a>
          <a href={experience.liveApp} className="link">Live app</a>
        </div>
      </Section>

      <Section id="about" title="About">
        <div className="max-w-2xl space-y-5 font-display text-2xl leading-snug">
          {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="divide-y divide-rule">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[13rem_1fr]">
              <dt className="eyebrow pt-1">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <h3 className="text-2xl">{education.title}</h3>
        <p className="text-muted">{education.detail}</p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {certifications.map(({ issuer, items }) => (
            <div key={issuer}>
              <h3 className="border-b border-rule pb-2 text-2xl">{issuer}</h3>
              <ul className="mt-3 space-y-1 text-muted">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-10">Languages: {languages}</p>
      </Section>

      <section id="contact" aria-labelledby="contact-title" className="bg-wine py-16 text-ivory sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="contact-title" className="text-5xl sm:text-7xl">Let’s <em>talk.</em></h2>
            <p className="mt-6 max-w-md text-lg text-ivory/80">Hiring for a junior front-end role, or have a project in mind? Send me a message.</p>
            <p className="mt-10 font-display text-2xl break-all">{profile.email}</p>
            <div className="mt-5 flex flex-wrap gap-3 [&_.button]:border-ivory [&_.button:hover]:bg-ivory [&_.button:hover]:text-wine [&_[role=status]]:text-ivory/80">
              <CopyEmail email={profile.email} />
            </div>
            <p className="mt-5 flex gap-7">
              <a href={profile.github} className="underline underline-offset-[6px]">GitHub</a>
              <a href={profile.linkedin} className="underline underline-offset-[6px]">LinkedIn</a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
