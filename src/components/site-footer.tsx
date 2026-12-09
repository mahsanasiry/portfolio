import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule py-8 text-sm text-muted">
      <div className="container-page flex flex-wrap justify-between gap-4">
        <p>{profile.name}, {profile.location}</p>
        <ul className="flex flex-wrap gap-5">
          <li><Link href="/#work" className="hover:text-accent">Work</Link></li>
          <li><a href={profile.github} className="hover:text-accent">GitHub</a></li>
          <li><a href={profile.linkedin} className="hover:text-accent">LinkedIn</a></li>
          <li><a href={`mailto:${profile.email}`} className="hover:text-accent">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
