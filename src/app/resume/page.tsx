import { PrintButton } from "@/components/print-button";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${DATA.name}, AI integrations and automation builder and founder of Vrymdor.`,
  alternates: { canonical: "/resume/" },
};

const RESUME_SUMMARY =
  "I build AI integrations and automations that connect business tools to AI with n8n, Make, Zapier and APIs, and keep customer data safe when AI reads it. At Vrymdor I launched a production privacy service for AI and built its n8n, Make, Zapier and MCP integrations, taking each through the platform's own review. I work with AI coding agents (Claude Code) and own the design, testing and troubleshooting. I bring a frontend bootcamp (React, Next.js, TypeScript), IT infrastructure experience and a cybersecurity certificate in progress, and I want to help a team automate real work with AI, safely.";

// The resume's skills in short lines; the home page lists every skill with icons.
const RESUME_SKILLS = [
  { category: "Automation and Integrations", items: "n8n (workflows and custom nodes), Make (custom apps), Zapier, REST APIs, webhooks, OAuth 2.0, MCP servers" },
  { category: "AI", items: "Claude Code, Claude API, OpenAI API, agents and tool use, AI data privacy and masking" },
  { category: "Security and Infrastructure", items: "Linux, network security, identity and MFA, Docker, Git, CI/CD (GitHub Actions), Render, Vercel" },
  { category: "Languages and Data", items: "Python, TypeScript, JavaScript, SQL, React, Next.js, Node.js, PostgreSQL, Supabase, Firebase, Stripe" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="break-after-avoid border-b pb-1 text-sm font-bold uppercase tracking-widest text-foreground print:border-black print:text-[11px]">
      {children}
    </h2>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-x-4">
      <div className="min-w-0 font-semibold">{left}</div>
      <div className="shrink-0 whitespace-nowrap text-sm tabular-nums text-muted-foreground print:text-[10.5px] print:text-black">
        {right}
      </div>
    </div>
  );
}

export default function ResumePage() {
  const featured = DATA.projects.filter((p) =>
    ["Summarist", "Skinstric"].includes(p.title)
  );

  return (
    <main id="content" className="mx-auto flex max-w-2xl flex-col gap-8 px-6 pt-28 text-[15px] leading-relaxed print:max-w-none print:gap-3 print:p-0 print:text-[10.5px] print:leading-snug">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link href="/" className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "gap-1.5")}>
          <ArrowLeft className="size-4" aria-hidden />
          Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <header className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold tracking-tight print:text-2xl">{DATA.name}</h1>
        <p className="text-lg font-medium print:text-sm">{DATA.role}</p>
        <p className="text-sm text-muted-foreground print:text-[10.5px] print:text-black">
          {DATA.location} ·{" "}
          <a href={`mailto:${DATA.contact.email}`} className="underline-offset-4 hover:underline">
            {DATA.contact.email}
          </a>{" "}
          ·{" "}
          <a href={DATA.url} className="underline-offset-4 hover:underline">
            ernesthausmann.dev
          </a>{" "}
          ·{" "}
          <a href={DATA.contact.social.GitHub.url} className="underline-offset-4 hover:underline">
            github.com/ernesthausmann15
          </a>{" "}
          ·{" "}
          <a href={DATA.contact.social.LinkedIn.url} className="underline-offset-4 hover:underline">
            LinkedIn
          </a>
        </p>
      </header>

      <section className="flex flex-col gap-2">
        <Heading>Professional Summary</Heading>
        <p>{RESUME_SUMMARY}</p>
      </section>

      <section className="flex flex-col gap-4 print:gap-2">
        <Heading>Experience</Heading>
        {DATA.work.map((w) => (
          <div key={w.company} className="flex flex-col gap-1 break-inside-avoid">
            <Row left={w.company} right={`${w.start} to ${w.end}`} />
            <Row
              left={<span className="font-normal italic">{w.title}</span>}
              right={w.location}
            />
            <ul className="mt-1 list-disc space-y-1 pl-5 print:mt-0 print:space-y-0">
              {("resumeBullets" in w ? w.resumeBullets : w.bullets).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4 print:gap-2">
        <Heading>Projects</Heading>
        {featured.map((p) => (
          <div key={p.title} className="flex flex-col gap-1 break-inside-avoid">
            <Row
              left={
                p.href ? (
                  <a href={p.href} className="underline-offset-4 hover:underline">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )
              }
              right={p.dates}
            />
            <p>
              {"resumeLine" in p && p.resumeLine ? p.resumeLine : `${p.description.split(". ")[0].replace(/\.$/, "")}.`}{" "}
              <span className="text-muted-foreground print:text-black">({p.technologies.join(", ")})</span>
            </p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4 print:gap-2">
        <Heading>Education & Certifications</Heading>
        {DATA.education.map((e) => (
          <div key={e.school} className="flex flex-col gap-0.5 break-inside-avoid">
            <Row
              left={
                <>
                  {e.school}, <span className="font-normal italic">{e.degree}</span>
                </>
              }
              right={e.start ? `${e.start} to ${e.end}` : e.end}
            />
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <Heading>Skills</Heading>
        <ul className="space-y-1">
          {RESUME_SKILLS.map((s) => (
            <li key={s.category}>
              <span className="font-semibold">{s.category}: </span>
              {s.items}
            </li>
          ))}
        </ul>
      </section>


    </main>
  );
}
