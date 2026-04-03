import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { ProjectImageLightbox } from "@/components/project-image-lightbox";
import { Separator } from "@/components/ui/separator";

type PortfolioLink = {
  label: string;
  href: string;
};

type PortfolioSection = {
  id: string;
  enabled: boolean;
};

type ImageAsset = {
  url: string;
  alt: string;
};

type PortfolioConfig = {
  templateId: string;
  seo: {
    title: string;
    description: string;
    ogImage: ImageAsset;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: PortfolioLink;
    secondaryCta: PortfolioLink;
    image: ImageAsset;
  };
  profile: {
    name: string;
    tagline: string;
    location: string;
    email: string;
    avatar: ImageAsset;
    socialLinks: PortfolioLink[];
  };
  services: string[];
  projects: Array<{
    name: string;
    summary: string;
    href: string;
    image: string;
    tags: string[];
  }>;
  about: {
    title: string;
    body: string;
    image: ImageAsset;
  };
  contact: {
    title: string;
    buttonLabel: string;
  };
  sections: PortfolioSection[];
};

const defaultPortfolioConfig: PortfolioConfig = {
  templateId: "classic",
  seo: {
    title: "Deke — Personal Portfolio",
    description: "Simple personal portfolio starter built with Next.js and a lightweight admin workflow.",
    ogImage: { url: "", alt: "" },
  },
  hero: {
    eyebrow: "Personal site MVP",
    title: "I design simple web experiences that don't feel templated.",
    subtitle:
      "I help founders, creatives, and small teams launch clean landing pages and portfolio sites with better messaging, tighter structure, and a lightweight admin flow behind the scenes.",
    primaryCta: {
      label: "View work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Start a project",
      href: "#contact",
    },
    image: { url: "", alt: "" },
  },
  profile: {
    name: "Deke",
    tagline: "Designer and builder for clean portfolio sites and simple landing pages.",
    location: "Remote, available for freelance projects",
    email: "hello@example.com",
    avatar: { url: "", alt: "" },
    socialLinks: [
      { label: "Email", href: "mailto:hello@example.com" },
      { label: "GitHub", href: "https://github.com/" },
      { label: "LinkedIn", href: "https://linkedin.com/" },
    ],
  },
  services: [
    "Portfolio sites that feel polished, personal, and fast.",
    "Landing pages for small businesses that need something simple and credible.",
    "Ongoing content updates without wrestling a bloated CMS.",
  ],
  projects: [
    {
      name: "Studio North",
      summary: "A clean portfolio refresh for a product designer, with writing samples and case studies.",
      href: "#contact",
      image: "",
      tags: ["portfolio", "case studies"],
    },
    {
      name: "Harbor Health",
      summary: "Simple service business site with trust signals, FAQs, and better conversion-focused copy.",
      href: "#contact",
      image: "",
      tags: ["service business", "conversion"],
    },
    {
      name: "Signal Workshop",
      summary: "Single-page launch site for a small consultancy with strong messaging and contact capture.",
      href: "#contact",
      image: "",
      tags: ["consulting", "launch site"],
    },
  ],
  about: {
    title: "A simple, credible web presence beats a loud one.",
    body:
      "This starter is intentionally lean. It gives you a tasteful personal portfolio layout that we can later connect to your local content API, admin panel, image uploads, and deployment flow.",
    image: { url: "", alt: "" },
  },
  contact: {
    title: "Start a conversation",
    buttonLabel: "Send inquiry",
  },
  sections: [
    { id: "services", enabled: true },
    { id: "projects", enabled: true },
    { id: "about", enabled: true },
    { id: "contact", enabled: true },
  ],
};

const adminAppOrigin = process.env.ADMIN_APP_ORIGIN ?? "http://127.0.0.1:4433";

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeLink(input: unknown, fallback: PortfolioLink): PortfolioLink {
  if (!isObject(input)) return fallback;

  return {
    label: typeof input.label === "string" ? input.label : fallback.label,
    href: typeof input.href === "string" ? input.href : fallback.href,
  };
}

function normalizeImageAsset(input: unknown, fallback: ImageAsset): ImageAsset {
  if (!isObject(input)) return fallback;

  return {
    url: typeof input.url === "string" ? input.url : fallback.url,
    alt: typeof input.alt === "string" ? input.alt : fallback.alt,
  };
}

function mergePortfolioConfig(input: unknown): PortfolioConfig {
  if (!isObject(input)) return defaultPortfolioConfig;

  const seo = isObject(input.seo) ? input.seo : {};
  const hero = isObject(input.hero) ? input.hero : {};
  const profile = isObject(input.profile) ? input.profile : {};
  const about = isObject(input.about) ? input.about : {};
  const contact = isObject(input.contact) ? input.contact : {};
  const socialLinks = Array.isArray(profile.socialLinks)
    ? profile.socialLinks.filter(isObject).map((link) => normalizeLink(link, { label: "Link", href: "#" }))
    : defaultPortfolioConfig.profile.socialLinks;

  return {
    templateId: typeof input.templateId === "string" ? input.templateId : defaultPortfolioConfig.templateId,
    seo: {
      title: typeof seo.title === "string" ? seo.title : defaultPortfolioConfig.seo.title,
      description:
        typeof seo.description === "string" ? seo.description : defaultPortfolioConfig.seo.description,
      ogImage: normalizeImageAsset(seo.ogImage, defaultPortfolioConfig.seo.ogImage),
    },
    hero: {
      eyebrow: typeof hero.eyebrow === "string" ? hero.eyebrow : defaultPortfolioConfig.hero.eyebrow,
      title: typeof hero.title === "string" ? hero.title : defaultPortfolioConfig.hero.title,
      subtitle: typeof hero.subtitle === "string" ? hero.subtitle : defaultPortfolioConfig.hero.subtitle,
      primaryCta: normalizeLink(hero.primaryCta, defaultPortfolioConfig.hero.primaryCta),
      secondaryCta: normalizeLink(hero.secondaryCta, defaultPortfolioConfig.hero.secondaryCta),
      image: normalizeImageAsset(hero.image, defaultPortfolioConfig.hero.image),
    },
    profile: {
      name: typeof profile.name === "string" ? profile.name : defaultPortfolioConfig.profile.name,
      tagline: typeof profile.tagline === "string" ? profile.tagline : defaultPortfolioConfig.profile.tagline,
      location: typeof profile.location === "string" ? profile.location : defaultPortfolioConfig.profile.location,
      email: typeof profile.email === "string" ? profile.email : defaultPortfolioConfig.profile.email,
      avatar: normalizeImageAsset(profile.avatar, defaultPortfolioConfig.profile.avatar),
      socialLinks: socialLinks.length ? socialLinks : defaultPortfolioConfig.profile.socialLinks,
    },
    services: Array.isArray(input.services)
      ? input.services.filter((item): item is string => typeof item === "string")
      : defaultPortfolioConfig.services,
    projects: Array.isArray(input.projects)
      ? input.projects
          .filter(isObject)
          .map((project) => ({
            name: typeof project.name === "string" ? project.name : "Untitled project",
            summary: typeof project.summary === "string" ? project.summary : "",
            href: typeof project.href === "string" ? project.href : "#contact",
            image: typeof project.image === "string" ? project.image : "",
            tags: Array.isArray(project.tags)
              ? project.tags.filter((tag): tag is string => typeof tag === "string")
              : [],
          }))
      : defaultPortfolioConfig.projects,
    about: {
      title: typeof about.title === "string" ? about.title : defaultPortfolioConfig.about.title,
      body: typeof about.body === "string" ? about.body : defaultPortfolioConfig.about.body,
      image: normalizeImageAsset(about.image, defaultPortfolioConfig.about.image),
    },
    contact: {
      title: typeof contact.title === "string" ? contact.title : defaultPortfolioConfig.contact.title,
      buttonLabel:
        typeof contact.buttonLabel === "string"
          ? contact.buttonLabel
          : defaultPortfolioConfig.contact.buttonLabel,
    },
    sections: Array.isArray(input.sections)
      ? input.sections
          .filter(isObject)
          .map((section) => ({
            id: typeof section.id === "string" ? section.id : "",
            enabled: Boolean(section.enabled),
          }))
          .filter((section) => section.id)
      : defaultPortfolioConfig.sections,
  };
}

function isSectionEnabled(config: PortfolioConfig, id: string) {
  const match = config.sections.find((section) => section.id === id);
  return match ? match.enabled : true;
}

async function getPortfolioConfig() {
  try {
    const res = await fetch(`${adminAppOrigin}/api/portfolio-config`, {
      cache: "no-store",
    });

    if (!res.ok) return defaultPortfolioConfig;

    const data = (await res.json()) as { config?: unknown };
    return mergePortfolioConfig(data.config);
  } catch {
    return defaultPortfolioConfig;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const config = await getPortfolioConfig();

  return {
    title: config.seo.title,
    description: config.seo.description,
  };
}

function AdminActions() {
  return (
    <div className="flex items-center gap-2">
      <Link
        href="/admin"
        className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-all hover:bg-muted"
      >
        Admin
      </Link>
      <a
        href="#contact"
        className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-all hover:bg-muted"
      >
        Get in touch
      </a>
    </div>
  );
}

function ClassicTemplate({ config }: { config: PortfolioConfig }) {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {config.profile.name} — personal portfolio
            </p>
            <p className="text-sm text-muted-foreground">{config.profile.tagline}</p>
          </div>
          <AdminActions />
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">
              <Sparkles className="mr-1 h-4 w-4" />
              {config.hero.eyebrow}
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
                {config.hero.title}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{config.hero.subtitle}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={config.hero.primaryCta.href}
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              >
                {config.hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={config.hero.secondaryCta.href}
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-2.5 text-sm font-medium transition-all hover:bg-muted"
              >
                {config.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle>Quick snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              {config.profile.avatar.url ? (
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img src={config.profile.avatar.url} alt={config.profile.avatar.alt || config.profile.name} className="h-48 w-full object-cover" />
                </div>
              ) : null}
              {config.hero.image.url ? (
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img src={config.hero.image.url} alt={config.hero.image.alt || config.hero.title} className="h-56 w-full object-cover" />
                </div>
              ) : null}
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {config.profile.location}
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {config.profile.email}
              </div>
              <div className="flex flex-wrap gap-2">
                {config.profile.socialLinks.map((link) => (
                  <a key={`${link.label}-${link.href}`} href={link.href} className="underline underline-offset-4">
                    {link.label}
                  </a>
                ))}
              </div>
              <Separator />
              <ul className="space-y-3">
                {config.services.slice(0, 3).map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {isSectionEnabled(config, "services") ? (
          <section className="grid gap-6 md:grid-cols-3">
            {config.services.map((service) => (
              <Card key={service} className="border-border/70">
                <CardContent className="pt-6 text-sm leading-7 text-muted-foreground">{service}</CardContent>
              </Card>
            ))}
          </section>
        ) : null}

        {isSectionEnabled(config, "projects") ? (
          <section id="projects" className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Selected work</p>
              <h2 className="text-3xl font-semibold tracking-tight">A few example directions for the portfolio.</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {config.projects.map((project) => (
                <Card key={project.name} className="overflow-hidden border-border/70">
                  {project.image ? (
                    <ProjectImageLightbox
                      src={project.image}
                      alt={project.name}
                      className="h-48 w-full rounded-none border-0 border-b"
                    />
                  ) : null}
                  <CardHeader>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {project.tags.length ? (
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={`${project.name}-${tag}`}
                            className="rounded-full border border-border px-2.5 py-1 text-xs uppercase tracking-[0.16em] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <p className="text-sm leading-7 text-muted-foreground">{project.summary}</p>
                    <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                      View project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ) : null}

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          {isSectionEnabled(config, "about") ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-muted-foreground">About</p>
              <h2 className="text-3xl font-semibold tracking-tight">{config.about.title}</h2>
              <p className="leading-8 text-muted-foreground">{config.about.body}</p>
              {config.about.image.url ? (
                <div className="overflow-hidden rounded-2xl border border-border">
                  <img src={config.about.image.url} alt={config.about.image.alt || config.about.title} className="h-64 w-full object-cover" />
                </div>
              ) : null}
            </div>
          ) : null}

          {isSectionEnabled(config, "contact") ? (
            <Card id="contact" className="border-border/70">
              <CardHeader>
                <CardTitle>{config.contact.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ContactForm buttonLabel={config.contact.buttonLabel} />
              </CardContent>
            </Card>
          ) : null}
        </section>
      </section>
    </main>
  );
}

function EditorialTemplate({ config }: { config: PortfolioConfig }) {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#faf7f0_0%,#fffdf8_40%,#ffffff_100%)] text-foreground">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-10 md:px-10 lg:px-12">
        <header className="flex items-center justify-between border-b border-border/70 pb-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              {config.profile.name}
            </p>
            <p className="text-sm">{config.profile.tagline}</p>
            <p className="text-sm text-muted-foreground">{config.profile.location}</p>
          </div>
          <AdminActions />
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              {config.hero.eyebrow}
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              {config.hero.title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">{config.hero.subtitle}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={config.hero.primaryCta.href}
                className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              >
                {config.hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href={config.hero.secondaryCta.href}
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-medium transition-all hover:bg-muted"
              >
                {config.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="border-border/70 bg-white/80">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                {config.profile.avatar.url ? (
                  <div className="overflow-hidden rounded-2xl border border-border">
                    <img src={config.profile.avatar.url} alt={config.profile.avatar.alt || config.profile.name} className="h-56 w-full object-cover" />
                  </div>
                ) : null}
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {config.profile.location}
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {config.profile.email}
                </div>
                <div className="flex flex-wrap gap-2">
                  {config.profile.socialLinks.map((link) => (
                    <a key={`${link.label}-${link.href}`} href={link.href} className="underline underline-offset-4">
                      {link.label}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            {isSectionEnabled(config, "about") ? (
              <Card className="border-border/70 bg-white/80">
                <CardHeader>
                  <CardTitle>{config.about.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-7 text-muted-foreground">{config.about.body}</p>
                  {config.about.image.url ? (
                    <div className="overflow-hidden rounded-2xl border border-border">
                      <img src={config.about.image.url} alt={config.about.image.alt || config.about.title} className="h-56 w-full object-cover" />
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            ) : null}
          </div>
        </section>

        {isSectionEnabled(config, "services") ? (
          <section className="grid gap-4 md:grid-cols-3">
            {config.services.map((service) => (
              <Card key={service} className="border-border/70 bg-white/80">
                <CardContent className="pt-6 text-sm leading-7 text-muted-foreground">{service}</CardContent>
              </Card>
            ))}
          </section>
        ) : null}

        {isSectionEnabled(config, "projects") ? (
          <section id="projects" className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Projects
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">Examples of the kind of work this template can carry.</h2>
            </div>
            <div className="grid gap-4">
              {config.projects.map((project) => (
                <Card key={project.name} className="border-border/70 bg-white/80">
                  <CardContent className="grid gap-4 p-6 md:grid-cols-[0.7fr_1.3fr] md:items-start">
                    <div className="space-y-3">
                      {project.image ? (
                        <ProjectImageLightbox
                          src={project.image}
                          alt={project.name}
                          className="h-48 w-full"
                        />
                      ) : null}
                      <h3 className="text-xl font-semibold">{project.name}</h3>
                      {project.tags.length ? (
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={`${project.name}-${tag}`}
                              className="rounded-full border border-border px-2.5 py-1 text-xs uppercase tracking-[0.16em] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm leading-7 text-muted-foreground">{project.summary}</p>
                      <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                        Open project
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ) : null}

        {isSectionEnabled(config, "contact") ? (
          <Card id="contact" className="border-border/70 bg-white/90">
            <CardHeader>
              <CardTitle>{config.contact.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm buttonLabel={config.contact.buttonLabel} />
            </CardContent>
          </Card>
        ) : null}
      </section>
    </main>
  );
}

export default async function Home() {
  const config = await getPortfolioConfig();

  if (config.templateId === "editorial") {
    return <EditorialTemplate config={config} />;
  }

  return <ClassicTemplate config={config} />;
}
