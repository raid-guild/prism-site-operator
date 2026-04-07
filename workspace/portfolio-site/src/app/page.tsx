import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Mail, MapPin, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { AnimatedHeadline } from "@/components/animated-headline";
import { ProjectImageLightbox } from "@/components/project-image-lightbox";
import { Separator } from "@/components/ui/separator";

type PortfolioLink = {
  label: string;
  href: string;
};

type PortfolioMetric = {
  label: string;
  value: string;
};

type PortfolioSection = {
  id: string;
  enabled: boolean;
};

type ImageAsset = {
  url: string;
  alt: string;
};

type ThemeConfig = {
  paletteId: string;
};

type PortfolioConfig = {
  templateId: string;
  theme: ThemeConfig;
  brand: {
    logo: ImageAsset;
  };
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
    metrics: PortfolioMetric[];
    clients: string[];
  };
  profile: {
    name: string;
    tagline: string;
    location: string;
    email: string;
    avatar: ImageAsset;
    bio: string;
    contactLines: string[];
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
  theme: {
    paletteId: "paper_ink",
  },
  brand: {
    logo: { url: "", alt: "" },
  },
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
    metrics: [
      { label: "Years experience", value: "8" },
      { label: "Satisfaction", value: "100%" },
      { label: "Projects done", value: "48" },
    ],
    clients: ["North Studio", "Culver Guild", "Serenity Hotel", "Archive Collective"],
  },
  profile: {
    name: "Deke",
    tagline: "Designer and builder for clean portfolio sites and simple landing pages.",
    location: "Remote, available for freelance projects",
    email: "hello@example.com",
    avatar: { url: "", alt: "" },
    bio: "I help founders and small teams turn loose positioning into sharper websites with stronger hierarchy, cleaner structure, and content that feels more intentional.",
    contactLines: ["Remote", "Denver, Colorado", "hello@example.com", "+1 (555) 555-0184"],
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

const palettes = {
  paper_ink: {
    page: "bg-[linear-gradient(180deg,#f5f2eb_0%,#faf9f6_35%,#ffffff_100%)] text-neutral-950",
    panel: "bg-white/85 border-black/10",
    softPanel: "bg-neutral-50 border-black/10",
    accentPanel: "bg-neutral-950 text-white border-neutral-950",
    mutedText: "text-neutral-600",
    subtleText: "text-neutral-500",
    badge: "border-black/10 bg-white text-neutral-700",
  },
  charcoal_editorial: {
    page: "bg-[linear-gradient(180deg,#121212_0%,#191919_42%,#222222_100%)] text-white",
    panel: "bg-white/6 border-white/10",
    softPanel: "bg-white/8 border-white/10",
    accentPanel: "bg-[#f2f0ea] text-neutral-950 border-[#f2f0ea]",
    mutedText: "text-neutral-300",
    subtleText: "text-neutral-400",
    badge: "border-white/15 bg-white/8 text-neutral-100",
  },
  sage_studio: {
    page: "bg-[linear-gradient(180deg,#edf2ee_0%,#f8faf7_38%,#ffffff_100%)] text-neutral-950",
    panel: "bg-white/88 border-[#cfd9d0]",
    softPanel: "bg-[#eef3ef] border-[#cfd9d0]",
    accentPanel: "bg-[#27362d] text-white border-[#27362d]",
    mutedText: "text-[#526157]",
    subtleText: "text-[#6a786d]",
    badge: "border-[#cfd9d0] bg-white text-[#3e4b41]",
  },
  sand_mono: {
    page: "bg-[linear-gradient(180deg,#f3ede2_0%,#fbf8f1_40%,#ffffff_100%)] text-neutral-950",
    panel: "bg-[#fffdf8] border-[#dfd3bf]",
    softPanel: "bg-[#f6efe2] border-[#dfd3bf]",
    accentPanel: "bg-[#3d3125] text-white border-[#3d3125]",
    mutedText: "text-[#6b5f52]",
    subtleText: "text-[#8c7f71]",
    badge: "border-[#dfd3bf] bg-white text-[#5f5246]",
  },
} as const;

function getPalette(paletteId: string) {
  return palettes[paletteId as keyof typeof palettes] ?? palettes.paper_ink;
}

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
  const theme = isObject(input.theme) ? input.theme : {};
  const brand = isObject(input.brand) ? input.brand : {};
  const hero = isObject(input.hero) ? input.hero : {};
  const profile = isObject(input.profile) ? input.profile : {};
  const about = isObject(input.about) ? input.about : {};
  const contact = isObject(input.contact) ? input.contact : {};
  const socialLinks = Array.isArray(profile.socialLinks)
    ? profile.socialLinks.filter(isObject).map((link) => normalizeLink(link, { label: "Link", href: "#" }))
    : defaultPortfolioConfig.profile.socialLinks;

  return {
    templateId: typeof input.templateId === "string" ? input.templateId : defaultPortfolioConfig.templateId,
    theme: {
      paletteId: typeof theme.paletteId === "string" ? theme.paletteId : defaultPortfolioConfig.theme.paletteId,
    },
    brand: {
      logo: normalizeImageAsset(brand.logo, defaultPortfolioConfig.brand.logo),
    },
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
      metrics: Array.isArray(hero.metrics)
        ? hero.metrics
            .filter(isObject)
            .map((metric) => ({
              label: typeof metric.label === "string" ? metric.label : "",
              value: typeof metric.value === "string" ? metric.value : "",
            }))
            .filter((metric) => metric.label && metric.value)
        : defaultPortfolioConfig.hero.metrics,
      clients: Array.isArray(hero.clients)
        ? hero.clients.filter((client): client is string => typeof client === "string")
        : defaultPortfolioConfig.hero.clients,
    },
    profile: {
      name: typeof profile.name === "string" ? profile.name : defaultPortfolioConfig.profile.name,
      tagline: typeof profile.tagline === "string" ? profile.tagline : defaultPortfolioConfig.profile.tagline,
      location: typeof profile.location === "string" ? profile.location : defaultPortfolioConfig.profile.location,
      email: typeof profile.email === "string" ? profile.email : defaultPortfolioConfig.profile.email,
      avatar: normalizeImageAsset(profile.avatar, defaultPortfolioConfig.profile.avatar),
      bio: typeof profile.bio === "string" ? profile.bio : defaultPortfolioConfig.profile.bio,
      contactLines: Array.isArray(profile.contactLines)
        ? profile.contactLines.filter((line): line is string => typeof line === "string")
        : defaultPortfolioConfig.profile.contactLines,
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
  const palette = getPalette(config.theme.paletteId);

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {config.brand.logo.url ? (
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border bg-background">
                <img
                  src={config.brand.logo.url}
                  alt={config.brand.logo.alt || config.profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {config.profile.name} — personal portfolio
              </p>
              <p className="text-sm text-muted-foreground">{config.profile.tagline}</p>
            </div>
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
  const palette = getPalette(config.theme.paletteId);

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-10 md:px-10 lg:px-12">
        <header className="flex items-center justify-between border-b border-border/70 pb-5">
          <div className="flex items-center gap-3">
            {config.brand.logo.url ? (
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-border bg-background">
                <img
                  src={config.brand.logo.url}
                  alt={config.brand.logo.alt || config.profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                {config.profile.name}
              </p>
              <p className="text-sm">{config.profile.tagline}</p>
              <p className="text-sm text-muted-foreground">{config.profile.location}</p>
            </div>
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

function PortraitShowcaseTemplate({ config }: { config: PortfolioConfig }) {
  const palette = getPalette(config.theme.paletteId);
  const portrait = config.profile.avatar.url || config.hero.image.url;
  const portraitAlt = config.profile.avatar.alt || config.hero.image.alt || config.profile.name;

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 overflow-hidden px-6 py-8 md:px-10 lg:px-12">
        <div className="pointer-events-none absolute left-[12%] top-20 h-52 w-52 rounded-full bg-[#e5ece8] blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-48 w-72 rounded-bl-[4rem] bg-[#dbe5e6]" />
        <div className="pointer-events-none absolute bottom-10 right-[16%] h-64 w-64 rounded-full bg-[#f0ede7] blur-3xl" />

        <header className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {config.brand.logo.url ? (
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white/80">
                <img
                  src={config.brand.logo.url}
                  alt={config.brand.logo.alt || config.profile.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">{config.hero.eyebrow}</p>
              <p className="text-sm text-neutral-500">{config.profile.location}</p>
            </div>
          </div>
          <AdminActions />
        </header>

        <section className="relative z-10 rounded-[2.25rem] border border-black/10 bg-white/85 p-6 shadow-[0_40px_120px_rgba(30,30,30,0.08)] backdrop-blur md:p-8">
          <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)_180px] lg:items-start">
            <aside className="space-y-8 text-sm text-neutral-600">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">Biography</p>
                <p className="leading-7">{config.profile.bio}</p>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">Contact</p>
                <div className="space-y-2">
                  {config.profile.contactLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">Services</p>
                <div className="space-y-2">
                  {config.services.slice(0, 4).map((service) => (
                    <p key={service}>{service}</p>
                  ))}
                </div>
              </div>
            </aside>

            <div className="space-y-8 text-center">
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
                {config.profile.socialLinks.map((link) => (
                  <a key={`${link.label}-${link.href}`} href={link.href} className="hover:text-neutral-900">
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.28em] text-neutral-400">{config.profile.tagline}</p>
                <h1 className="mx-auto max-w-3xl text-balance font-serif text-4xl leading-tight md:text-6xl">
                  {config.profile.name}
                  <br />
                  {config.hero.title}
                </h1>
                <p className="mx-auto max-w-2xl text-lg leading-8 text-neutral-600">{config.hero.subtitle}</p>
              </div>

              <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={config.hero.primaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-neutral-950 px-6 text-sm font-medium text-white transition hover:opacity-90"
                >
                  {config.hero.primaryCta.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
                <a
                  href={config.hero.secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-6 text-sm font-medium transition hover:bg-neutral-50"
                >
                  {config.hero.secondaryCta.label}
                </a>
              </div>

              <div className="relative mx-auto mt-4 flex h-[420px] w-[320px] items-end justify-center rounded-[10rem] border border-black/10 bg-[radial-gradient(circle_at_top,#eef4ef_0%,#f8f6f1_70%)] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
                <div className="absolute inset-4 rounded-[9rem] border border-white/70" />
                {portrait ? (
                  <img
                    src={portrait}
                    alt={portraitAlt}
                    className="relative z-10 h-full w-full rounded-[8rem] object-cover"
                  />
                ) : (
                  <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[8rem] bg-[linear-gradient(180deg,#d8e4e5_0%,#ebe7df_100%)]">
                    <span className="text-7xl font-semibold text-neutral-500">
                      {config.profile.name.slice(0, 1)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <aside className="space-y-6 text-right">
              {config.hero.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">{metric.label}</p>
                  <p className="text-4xl font-light text-neutral-950">{metric.value}</p>
                </div>
              ))}
            </aside>
          </div>

          {config.hero.clients.length ? (
            <div className="mt-10 border-t border-black/10 pt-6">
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs font-semibold uppercase tracking-[0.24em] text-neutral-400">
                {config.hero.clients.map((client) => (
                  <span key={client}>{client}</span>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        {isSectionEnabled(config, "projects") ? (
          <section id="projects" className="relative z-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {config.projects.map((project) => (
              <Card key={project.name} className="overflow-hidden border-black/10 bg-white/85 shadow-sm">
                {project.image ? (
                  <ProjectImageLightbox
                    src={project.image}
                    alt={project.name}
                    className="h-56 w-full rounded-none border-0 border-b border-black/10"
                  />
                ) : null}
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">{project.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {project.tags.length ? (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={`${project.name}-${tag}`}
                          className="rounded-full border border-black/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-neutral-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  <p className="text-sm leading-7 text-neutral-600">{project.summary}</p>
                  <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                    Open project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </section>
        ) : null}

        <section className="relative z-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {isSectionEnabled(config, "about") ? (
            <Card className="overflow-hidden border-black/10 bg-white/85 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">{config.about.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-7 text-neutral-600">{config.about.body}</p>
                {config.about.image.url ? (
                  <div className="overflow-hidden rounded-2xl border border-black/10">
                    <img src={config.about.image.url} alt={config.about.image.alt || config.about.title} className="h-64 w-full object-cover" />
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          {isSectionEnabled(config, "contact") ? (
            <Card id="contact" className="border-black/10 bg-white/90 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">{config.contact.title}</CardTitle>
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

function EditorialGridTemplate({ config }: { config: PortfolioConfig }) {
  const palette = getPalette(config.theme.paletteId);

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-4 md:px-8 lg:px-10">
        <header className={`rounded-[2rem] border px-5 py-5 shadow-sm ${palette.panel}`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-3">
              {config.brand.logo.url ? (
                <div className="mt-1 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white">
                  <img
                    src={config.brand.logo.url}
                    alt={config.brand.logo.alt || config.profile.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="space-y-3">
                <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${palette.subtleText}`}>{config.hero.eyebrow}</p>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                  {config.profile.name}
                </h1>
                <p className={`max-w-2xl text-lg leading-8 ${palette.mutedText}`}>
                  {config.hero.subtitle}
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <AdminActions />
              <div className="flex flex-wrap gap-2">
                {config.profile.socialLinks.map((link) => (
                  <a
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${palette.badge}`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <article className={`rounded-[2rem] border p-6 ${palette.panel}`}>
            <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
              <div className={`space-y-6 text-sm ${palette.mutedText}`}>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${palette.subtleText}`}>Profile</p>
                  <p className="mt-3 leading-7">{config.profile.bio}</p>
                </div>
                <div>
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${palette.subtleText}`}>Details</p>
                  <div className="mt-3 space-y-2">
                    {config.profile.contactLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">{config.hero.title}</h2>
                <p className={`max-w-2xl text-base leading-8 ${palette.mutedText}`}>{config.profile.tagline}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={config.hero.primaryCta.href}
                    className={`inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition hover:opacity-90 ${palette.accentPanel}`}
                  >
                    {config.hero.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href={config.hero.secondaryCta.href}
                    className={`inline-flex h-11 items-center justify-center rounded-full border px-6 text-sm font-medium ${palette.softPanel}`}
                  >
                    {config.hero.secondaryCta.label}
                  </a>
                </div>
              </div>
            </div>
          </article>

          <article className={`rounded-[2rem] border p-4 ${palette.accentPanel}`}>
            <div className="grid h-full gap-5 lg:grid-cols-[1fr_200px]">
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {config.hero.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-white/10 bg-black/10 p-4">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/60">{metric.label}</p>
                      <p className="mt-2 text-3xl font-light">{metric.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-black/10 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/60">Selected clients</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {config.hero.clients.map((client) => (
                      <div key={client} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                        {client}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {config.hero.image.url || config.profile.avatar.url ? (
                <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10">
                  <img
                    src={config.hero.image.url || config.profile.avatar.url}
                    alt={config.hero.image.alt || config.profile.avatar.alt || config.profile.name}
                    className="h-full min-h-[280px] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex min-h-[280px] items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/10">
                  <span className="text-6xl font-semibold text-white/70">{config.profile.name.slice(0, 1)}</span>
                </div>
              )}
            </div>
          </article>
        </section>

        {isSectionEnabled(config, "projects") ? (
          <section id="projects" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {config.projects.map((project, index) => (
              <article
                key={project.name}
                className={`overflow-hidden rounded-[2rem] border ${index % 3 === 1 ? palette.accentPanel : palette.panel}`}
              >
                <div className="p-4">
                  {project.image ? (
                    <ProjectImageLightbox
                      src={project.image}
                      alt={project.name}
                      className="h-72 w-full rounded-[1.5rem] border-0"
                    />
                  ) : (
                    <div className={`flex h-72 items-center justify-center rounded-[1.5rem] border ${palette.softPanel}`}>
                      <span className={`text-xs uppercase tracking-[0.24em] ${palette.subtleText}`}>Project preview</span>
                    </div>
                  )}
                </div>
                <div className="space-y-4 px-5 pb-5">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={`${project.name}-${tag}`}
                        className={`rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] ${palette.badge}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-semibold">{project.name}</h3>
                  <p className={`text-sm leading-7 ${index % 3 === 1 ? "text-white/80" : palette.mutedText}`}>{project.summary}</p>
                  <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                    View case study
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </section>
        ) : null}

        <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          {isSectionEnabled(config, "about") ? (
            <Card className={`overflow-hidden border ${palette.panel}`}>
              <CardHeader>
                <CardTitle className="text-2xl">{config.about.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className={`text-sm leading-7 ${palette.mutedText}`}>{config.about.body}</p>
                {config.about.image.url ? (
                  <div className="overflow-hidden rounded-[1.5rem] border border-black/10">
                    <img src={config.about.image.url} alt={config.about.image.alt || config.about.title} className="h-64 w-full object-cover" />
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          {isSectionEnabled(config, "contact") ? (
            <Card id="contact" className={`border ${palette.panel}`}>
              <CardHeader>
                <CardTitle className="text-2xl">{config.contact.title}</CardTitle>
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

function CinematicResidenceTemplate({ config }: { config: PortfolioConfig }) {
  const palette = getPalette(config.theme.paletteId);
  const heroImage = config.hero.image.url || config.about.image.url || config.profile.avatar.url;
  const featureImage = config.about.image.url || config.hero.image.url;

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-4 md:px-8 lg:px-10">
        <section className={`overflow-hidden rounded-[2.5rem] border ${palette.panel} shadow-[0_32px_90px_rgba(20,20,20,0.12)]`}>
          <div className="relative min-h-[72vh]">
            {heroImage ? (
              <img
                src={heroImage}
                alt={config.hero.image.alt || config.about.image.alt || config.profile.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.14),transparent_28%),linear-gradient(180deg,#d8d0c2_0%,#b3aa9b_100%)]" />
            )}

            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,21,18,0.16)_0%,rgba(24,21,18,0.28)_35%,rgba(24,21,18,0.52)_100%)]" />

            <div className="relative z-10 flex min-h-[72vh] flex-col">
              <header className="flex flex-col gap-6 p-6 text-white md:p-8 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-3">
                  {config.brand.logo.url ? (
                    <div className="mt-1 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-white/10">
                      <img
                        src={config.brand.logo.url}
                        alt={config.brand.logo.alt || config.profile.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="grid gap-2 text-sm">
                    <p className="text-2xl font-semibold tracking-tight">{config.profile.name}</p>
                    <p className="max-w-xs text-white/70">{config.profile.tagline}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-10 gap-y-3 text-xs uppercase tracking-[0.2em] text-white/80">
                  <a href="#projects">Selected work</a>
                  <a href="#about">Story</a>
                  <a href="#contact">Contact</a>
                </div>

                <div className="flex items-center justify-between gap-4 lg:block lg:text-right">
                  <p className="text-xs uppercase tracking-[0.24em] text-white/60">{config.hero.eyebrow}</p>
                  <div className="mt-3 flex justify-end">
                    <AdminActions />
                  </div>
                </div>
              </header>

              <div className="mt-auto grid gap-8 p-6 text-white md:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <div className="space-y-5">
                  <AnimatedHeadline
                    text={config.hero.title}
                    className="max-w-4xl text-balance text-5xl font-medium leading-[0.95] tracking-tight md:text-7xl lg:text-[5.5rem]"
                  />
                  <p className="max-w-xl text-base leading-7 text-white/80 md:text-lg">
                    {config.hero.subtitle}
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={config.hero.primaryCta.href}
                      className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition hover:bg-white/90"
                    >
                      {config.hero.primaryCta.label}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                    <a
                      href={config.hero.secondaryCta.href}
                      className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur transition hover:bg-white/16"
                    >
                      {config.hero.secondaryCta.label}
                    </a>
                  </div>
                </div>

                <div className="grid gap-3 rounded-[2rem] border border-white/15 bg-black/15 p-5 backdrop-blur-sm">
                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    {config.hero.metrics.map((metric, index) => (
                      <div
                        key={metric.label}
                        className="rounded-[1.5rem] border border-white/10 bg-white/8 px-4 py-4"
                        style={{ animationDelay: `${index * 140}ms` }}
                      >
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/55">{metric.label}</p>
                        <p className="mt-2 text-3xl font-light text-white">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-[1.5rem] border border-white/10 bg-white/8 p-4">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-white/55">Project posture</p>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-white/78">
                      {config.about.body}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <article id="about" className={`rounded-[2rem] border p-6 ${palette.panel}`}>
            <p className={`text-xs uppercase tracking-[0.24em] ${palette.subtleText}`}>Quiet introduction</p>
            <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-4">
                <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">{config.about.title}</h2>
                <p className={`text-base leading-8 ${palette.mutedText}`}>{config.profile.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {config.profile.socialLinks.map((link) => (
                    <a
                      key={`${link.label}-${link.href}`}
                      href={link.href}
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${palette.badge}`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                {featureImage ? (
                  <div className="overflow-hidden rounded-[1.75rem] border border-black/10">
                    <img
                      src={featureImage}
                      alt={config.about.image.alt || config.hero.image.alt || config.about.title}
                      className="h-72 w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className={`rounded-[1.75rem] border p-5 ${palette.softPanel}`}>
                  <p className={`text-xs uppercase tracking-[0.22em] ${palette.subtleText}`}>Contact lines</p>
                  <div className="mt-4 grid gap-2 text-sm">
                    {config.profile.contactLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className={`rounded-[2rem] border p-6 ${palette.accentPanel}`}>
            <p className="text-xs uppercase tracking-[0.24em] text-current/60">Selected clients</p>
            <div className="mt-5 grid gap-3">
              {config.hero.clients.map((client) => (
                <div key={client} className="rounded-[1.25rem] border border-current/10 bg-black/5 px-4 py-3 text-sm">
                  {client}
                </div>
              ))}
            </div>
            {isSectionEnabled(config, "services") ? (
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.24em] text-current/60">Practice</p>
                <div className="mt-4 space-y-3 text-sm leading-7 text-current/82">
                  {config.services.map((service) => (
                    <p key={service}>{service}</p>
                  ))}
                </div>
              </div>
            ) : null}
          </article>
        </section>

        {isSectionEnabled(config, "projects") ? (
          <section id="projects" className="grid gap-4 md:grid-cols-2">
            {config.projects.map((project, index) => (
              <article
                key={project.name}
                className={`overflow-hidden rounded-[2rem] border ${index === 0 ? palette.accentPanel : palette.panel}`}
              >
                <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="min-h-[320px]">
                    {project.image ? (
                      <ProjectImageLightbox
                        src={project.image}
                        alt={project.name}
                        className="h-full min-h-[320px] w-full rounded-none border-0"
                      />
                    ) : (
                      <div className={`flex h-full min-h-[320px] items-center justify-center ${index === 0 ? "bg-black/10" : "bg-black/4"}`}>
                        <span className={`text-xs uppercase tracking-[0.24em] ${index === 0 ? "text-white/60" : palette.subtleText}`}>Case study preview</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between gap-6 p-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={`${project.name}-${tag}`}
                            className={`rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] ${index === 0 ? "border-white/15 bg-white/8 text-white/80" : palette.badge}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-3xl font-semibold tracking-tight">{project.name}</h3>
                      <p className={`text-sm leading-7 ${index === 0 ? "text-white/76" : palette.mutedText}`}>{project.summary}</p>
                    </div>
                    <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                      View case study
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : null}

        {isSectionEnabled(config, "contact") ? (
          <Card id="contact" className={`border ${palette.panel}`}>
            <CardHeader>
              <CardTitle className="text-2xl">{config.contact.title}</CardTitle>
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

function ServiceStudioTemplate({ config }: { config: PortfolioConfig }) {
  const palette = getPalette(config.theme.paletteId);

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 md:px-8 lg:px-10">
        <header className={`rounded-[2rem] border px-6 py-5 shadow-sm ${palette.panel}`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              {config.brand.logo.url ? (
                <div className="mt-1 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-white">
                  <img
                    src={config.brand.logo.url}
                    alt={config.brand.logo.alt || config.profile.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="space-y-2">
                <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${palette.subtleText}`}>{config.hero.eyebrow}</p>
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{config.profile.name}</h1>
                <p className={`max-w-2xl text-sm leading-7 ${palette.mutedText}`}>{config.profile.tagline}</p>
              </div>
            </div>
            <AdminActions />
          </div>
        </header>

        <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <article className={`rounded-[2.25rem] border p-6 md:p-8 ${palette.panel}`}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-end">
              <div className="space-y-5">
                <p className={`text-xs font-semibold uppercase tracking-[0.24em] ${palette.subtleText}`}>Service studio</p>
                <h2 className="max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                  {config.hero.title}
                </h2>
                <p className={`max-w-2xl text-lg leading-8 ${palette.mutedText}`}>{config.hero.subtitle}</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={config.hero.primaryCta.href}
                    className={`inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition hover:opacity-90 ${palette.accentPanel}`}
                  >
                    {config.hero.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href={config.hero.secondaryCta.href}
                    className={`inline-flex h-11 items-center justify-center rounded-full border px-6 text-sm font-medium ${palette.softPanel}`}
                  >
                    {config.hero.secondaryCta.label}
                  </a>
                </div>
              </div>

              <div className={`rounded-[1.75rem] border p-5 ${palette.softPanel}`}>
                <p className={`text-xs uppercase tracking-[0.22em] ${palette.subtleText}`}>Quick facts</p>
                <div className="mt-5 grid gap-4">
                  {config.hero.metrics.map((metric) => (
                    <div key={metric.label} className="border-b border-current/10 pb-4 last:border-b-0 last:pb-0">
                      <p className={`text-[11px] uppercase tracking-[0.2em] ${palette.subtleText}`}>{metric.label}</p>
                      <p className="mt-1 text-3xl font-light">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <article className={`overflow-hidden rounded-[2.25rem] border ${palette.accentPanel}`}>
            {config.hero.image.url || config.profile.avatar.url ? (
              <img
                src={config.hero.image.url || config.profile.avatar.url}
                alt={config.hero.image.alt || config.profile.avatar.alt || config.profile.name}
                className="h-full min-h-[360px] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[360px] items-center justify-center bg-black/8">
                <span className="text-7xl font-semibold text-current/50">{config.profile.name.slice(0, 1)}</span>
              </div>
            )}
          </article>
        </section>

        {isSectionEnabled(config, "services") ? (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {config.services.map((service, index) => (
              <article
                key={service}
                className={`rounded-[2rem] border p-6 ${index === 0 ? palette.accentPanel : palette.panel}`}
              >
                <p className={`text-xs uppercase tracking-[0.22em] ${index === 0 ? "text-current/55" : palette.subtleText}`}>
                  Service {String(index + 1).padStart(2, "0")}
                </p>
                <p className={`mt-4 text-lg leading-8 ${index === 0 ? "text-current/82" : palette.mutedText}`}>{service}</p>
              </article>
            ))}
          </section>
        ) : null}

        <section className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
          <article className={`rounded-[2rem] border p-6 ${palette.panel}`}>
            <p className={`text-xs uppercase tracking-[0.24em] ${palette.subtleText}`}>Approach</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">{config.about.title}</h3>
            <p className={`mt-4 text-sm leading-8 ${palette.mutedText}`}>{config.about.body}</p>

            <div className="mt-8 grid gap-4">
              {[
                { title: "Scope the message", body: "Clarify what the site needs to say, who it is for, and where trust needs to be built." },
                { title: "Shape the structure", body: "Turn rough content into a cleaner hierarchy with sections that feel deliberate instead of generic." },
                { title: "Keep it operable", body: "Use requests, comments, and simple content updates so the site stays maintainable after launch." },
              ].map((step) => (
                <div key={step.title} className="rounded-[1.5rem] border border-current/10 p-4">
                  <p className="font-medium">{step.title}</p>
                  <p className={`mt-2 text-sm leading-7 ${palette.mutedText}`}>{step.body}</p>
                </div>
              ))}
            </div>
          </article>

          <article className={`rounded-[2rem] border p-6 ${palette.panel}`}>
            <p className={`text-xs uppercase tracking-[0.24em] ${palette.subtleText}`}>Selected work</p>
            <div className="mt-5 grid gap-4">
              {config.projects.map((project) => (
                <div key={project.name} className="grid gap-4 rounded-[1.5rem] border border-current/10 p-4 md:grid-cols-[150px_minmax(0,1fr)]">
                  <div className="overflow-hidden rounded-[1.25rem] border border-current/10 bg-black/5">
                    {project.image ? (
                      <ProjectImageLightbox
                        src={project.image}
                        alt={project.name}
                        className="h-32 w-full rounded-none border-0"
                      />
                    ) : (
                      <div className={`flex h-32 items-center justify-center ${palette.softPanel}`}>
                        <span className={`text-[11px] uppercase tracking-[0.2em] ${palette.subtleText}`}>Preview</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={`${project.name}-${tag}`}
                          className={`rounded-full border px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] ${palette.badge}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-xl font-semibold">{project.name}</h4>
                    <p className={`text-sm leading-7 ${palette.mutedText}`}>{project.summary}</p>
                    <a href={project.href} className="inline-flex items-center text-sm font-medium underline underline-offset-4">
                      View project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
          <article className={`rounded-[2rem] border p-6 ${palette.accentPanel}`}>
            <p className="text-xs uppercase tracking-[0.24em] text-current/60">Trust signals</p>
            <div className="mt-5 grid gap-3">
              {config.hero.clients.map((client) => (
                <div key={client} className="rounded-[1.25rem] border border-current/10 bg-black/5 px-4 py-3 text-sm">
                  {client}
                </div>
              ))}
            </div>
          </article>

          {isSectionEnabled(config, "contact") ? (
            <Card id="contact" className={`border ${palette.panel}`}>
              <CardHeader>
                <CardTitle className="text-2xl">{config.contact.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6 grid gap-4 md:grid-cols-3">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.22em] ${palette.subtleText}`}>Location</p>
                    <p className="mt-2 text-sm">{config.profile.location}</p>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-[0.22em] ${palette.subtleText}`}>Email</p>
                    <p className="mt-2 text-sm">{config.profile.email}</p>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-[0.22em] ${palette.subtleText}`}>Channels</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {config.profile.socialLinks.map((link) => (
                        <a key={`${link.label}-${link.href}`} href={link.href} className="text-sm underline underline-offset-4">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <ContactForm buttonLabel={config.contact.buttonLabel} />
              </CardContent>
            </Card>
          ) : null}
        </section>
      </section>
    </main>
  );
}

export default async function Home() {
  const config = await getPortfolioConfig();

  if (config.templateId === "service_studio") {
    return <ServiceStudioTemplate config={config} />;
  }

  if (config.templateId === "cinematic_residence") {
    return <CinematicResidenceTemplate config={config} />;
  }

  if (config.templateId === "editorial_grid") {
    return <EditorialGridTemplate config={config} />;
  }

  if (config.templateId === "portrait_showcase") {
    return <PortraitShowcaseTemplate config={config} />;
  }

  if (config.templateId === "editorial") {
    return <EditorialTemplate config={config} />;
  }

  return <ClassicTemplate config={config} />;
}
