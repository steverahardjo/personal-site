/**
 * Site-wide facts, loaded from one JSON file.
 *
 * `src/data/site.json` is the single source of truth: profile, nav, stack, and
 * every project (list copy plus the full man page). Pages render from it, and
 * the terminal look serialises the same data to the client, so the two looks
 * can never drift apart.
 *
 * This module only adds types; edit the JSON, not this file.
 */

import content from "../data/site.json";

export interface Profile {
  name: string;
  user: string;
  host: string;
  role: string;
  location: string;
  timeZone: string;
  timeZoneLabel: string;
  education: string;
  focus: string;
  status: string;
  blurb: string;
  goal: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
}

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface StackGroup {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export interface ProjectEntry {
  /** Page slug under /projects/, e.g. "gitaegis". */
  slug: string;
  title: string;
  /** One line under the title on the project page. */
  tagline?: string;
  /** List copy: the line under the title on /projects/. */
  desc: string;
  /** `<meta name="description">` for the project page. */
  seoDescription?: string;
  tags: string[];
  /** Internal page, or null when the project only lives off-site. */
  href: string | null;
  github?: string;
  /** Extra names the CLI should accept for `open <name>`. */
  aliases?: string[];
  /** The man page. Absent when there is no page on this site. */
  summary?: string;
  features?: string[];
  workflow?: string[];
  stack?: string[];
}

export const profile: Profile = content.profile;

export const navItems: NavItem[] = content.nav;

export const stack: StackGroup[] = content.stack;

export const projects: ProjectEntry[] = content.projects;

/** Projects that have a man page, i.e. a route to build. */
export const projectPages: ProjectEntry[] = projects.filter(
  (project) => project.href && project.summary,
);
