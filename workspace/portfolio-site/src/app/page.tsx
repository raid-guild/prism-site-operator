import { ArrowRight, Mail, MapPin, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

const projects = [
  {
    name: "Studio North",
    summary: "A clean portfolio refresh for a product designer, with writing samples and case studies.",
  },
  {
    name: "Harbor Health",
    summary: "Simple service business site with trust signals, FAQs, and better conversion-focused copy.",
  },
  {
    name: "Signal Workshop",
    summary: "Single-page launch site for a small consultancy with strong messaging and contact capture.",
  },
];

const services = [
  "Portfolio sites that feel polished, personal, and fast.",
  "Landing pages for small businesses that need something simple and credible.",
  "Ongoing content updates without wrestling a bloated CMS.",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-10 md:px-10 lg:px-12">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Deke — personal portfolio</p>
          </div>
          <a
            href="#contact"
            className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-all hover:bg-muted"
          >
            Get in touch
          </a>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-sm">
              <Sparkles className="mr-1 h-4 w-4" />
              Personal site MVP
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
                I design simple web experiences that don&apos;t feel templated.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                I help founders, creatives, and small teams launch clean landing pages and portfolio sites with
                better messaging, tighter structure, and a lightweight admin flow behind the scenes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
              >
                View work
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg px-2.5 text-sm font-medium transition-all hover:bg-muted"
              >
                Start a project
              </a>
            </div>
          </div>

          <Card className="border-border/70 shadow-sm">
            <CardHeader>
              <CardTitle>Quick snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Remote, available for freelance projects
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                hello@example.com
              </div>
              <Separator />
              <ul className="space-y-3">
                <li>Fast, modern Next.js sites</li>
                <li>Simple copy-first layouts</li>
                <li>Small business and portfolio focused</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service} className="border-border/70">
              <CardContent className="pt-6 text-sm leading-7 text-muted-foreground">{service}</CardContent>
            </Card>
          ))}
        </section>

        <section id="projects" className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Selected work</p>
            <h2 className="text-3xl font-semibold tracking-tight">A few example directions for the portfolio.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.name} className="border-border/70">
                <CardHeader>
                  <CardTitle className="text-xl">{project.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-muted-foreground">{project.summary}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">About</p>
            <h2 className="text-3xl font-semibold tracking-tight">A simple, credible web presence beats a loud one.</h2>
            <p className="leading-8 text-muted-foreground">
              This starter is intentionally lean. It gives you a tasteful personal portfolio layout that we can later
              connect to your local content API, admin panel, image uploads, and deployment flow.
            </p>
          </div>
          <Card id="contact" className="border-border/70">
            <CardHeader>
              <CardTitle>Start a conversation</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-4">
                <Input placeholder="Your name" />
                <Input type="email" placeholder="Email" />
                <Textarea placeholder="What are you trying to build?" className="min-h-32" />
                <Button type="button">Send inquiry</Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </section>
    </main>
  );
}
