import { motion } from "framer-motion";
import {
  BadgeCheck,
  BookMarked,
  Clock3,
  Copy,
  ExternalLink,
  Globe,
  Palette,
  Rocket,
  ServerCog,
  ShieldCheck,
} from "lucide-react";

import { Callout } from "@/components/docs/callout";
import { CodeBlock } from "@/components/docs/code-block";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const toc = [
  ["overview", "Overview"],
  ["deploy-vercel", "Deploy on Vercel"],
  ["environment-variables", "Environment Variables"],
  ["custom-domain", "Connect Custom Domain"],
  ["branding-setup", "Branding Setup"],
  ["metadata-seo", "Metadata & SEO"],
  ["production-checklist", "Production Checklist"],
  ["troubleshooting", "Troubleshooting"],
] as const;

const gitCommands = `git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/deploycraft.git
git push -u origin main`;

const envSample = `VITE_APP_NAME=FullStack Atlas
VITE_API_URL=https://api.example.com
VITE_SUPPORT_EMAIL=support@example.com`;

const dnsSample = `# Root domain (example.com)
Type: A
Host: @
Value: 76.76.21.21

# WWW subdomain
Type: CNAME
Host: www
Value: cname.vercel-dns.com`;

const checklist = [
  "Project pushed to GitHub",
  "Build works locally with npm run build",
  "Deployment successful on Vercel",
  "Environment variables configured in Vercel",
  "Custom domain connected and resolving",
  "HTTPS enabled with valid certificate",
  "Logo and favicon updated",
  "Metadata and Open Graph tags configured",
  "Mobile responsiveness verified",
  "Performance and Lighthouse checks completed",
  "README updated with deployment instructions",
];

export default function App() {
  function copyDocsLink() {
    navigator.clipboard.writeText(window.location.href);
  }

  function openChecklist() {
    document.getElementById("production-checklist")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:px-8 lg:grid-cols-[1fr_280px]">
        <main className="space-y-8">
          <motion.section
            id="overview"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 md:p-8"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge variant="neutral">DeployCraft</Badge>
              <Badge>Deployment</Badge>
              <Badge variant="neutral">Production</Badge>
              <Badge variant="success">Docs</Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
              Deployment, Domain &amp; Branding Guide
            </h1>
            <p className="mt-3 max-w-3xl text-zinc-300">
              Everything required to launch, brand, and productionize the project like a real-world software product.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <BookMarked className="h-4 w-4" /> Last updated: Apr 8, 2026
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4" /> 14 min read
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" onClick={copyDocsLink}>
                <Copy className="h-4 w-4" />
                Copy Docs Link
              </Button>
              <Button onClick={openChecklist}>
                <BadgeCheck className="h-4 w-4" />
                Open Deployment Checklist
              </Button>
            </div>
          </motion.section>

          <section className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "Deployment Platform",
                value: "Vercel",
                icon: Rocket,
              },
              {
                title: "Domain Provider",
                value: "Namecheap / GoDaddy / Cloudflare",
                icon: Globe,
              },
              {
                title: "Branding Scope",
                value: "Logo, favicon, metadata, SEO",
                icon: Palette,
              },
              {
                title: "Environment",
                value: "Production Ready",
                icon: ServerCog,
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-zinc-200">
                      <item.icon className="h-4 w-4 text-violet-300" />
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2 text-zinc-100">{item.value}</CardContent>
                </Card>
              </motion.div>
            ))}
          </section>

          <section id="deploy-vercel" className="doc-section">
            <h2>Deploy on Vercel</h2>
            <p>
              This flow gives you a reliable CI/CD path: every push creates a preview build, and your main branch publishes production.
            </p>

            <h3>Step 1 - Push project to GitHub</h3>
            <p>Initialize Git, commit your code, and push to a new repository.</p>
            <CodeBlock label="Terminal" language="bash" code={gitCommands} />

            <h3>Step 2 - Import repository into Vercel</h3>
            <p>
              Sign in to Vercel, click <span className="font-medium text-zinc-100">Add New Project</span>, choose your GitHub repository, and continue with import.
            </p>

            <h3>Step 3 - Build & output settings</h3>
            <Card>
              <CardContent className="space-y-2 text-sm">
                <p>
                  <span className="font-medium text-zinc-100">Framework Preset:</span> Vite
                </p>
                <p>
                  <span className="font-medium text-zinc-100">Build Command:</span> <code>npm run build</code>
                </p>
                <p>
                  <span className="font-medium text-zinc-100">Output Directory:</span> <code>dist</code>
                </p>
              </CardContent>
            </Card>

            <h3>Step 4 - Deploy and verify</h3>
            <p>Run the first production deployment, open the preview URL, and confirm all major routes render correctly before launch.</p>
            <div className="grid gap-3 md:grid-cols-3">
              <Callout type="note" title="Note">
                Use Vercel preview deployments for PR reviews before merging.
              </Callout>
              <Callout type="tip" title="Tip">
                Keep branch names meaningful for clean preview URLs.
              </Callout>
              <Callout type="warning" title="Warning">
                Never merge broken preview builds into your production branch.
              </Callout>
            </div>
          </section>

          <section id="environment-variables" className="doc-section">
            <h2>Environment Variables</h2>
            <p>
              The <code>.env</code> file stores runtime configuration. In Vite apps, only variables prefixed with <code>VITE_</code> are exposed to browser code.
            </p>
            <CodeBlock label=".env" language="env" code={envSample} />
            <Callout type="warning" title="Frontend Secrets Policy">
              Never place private secrets in frontend environment variables. Any value shipped to the client can be viewed by users.
            </Callout>
            <ul>
              <li>Local env: create <code>.env</code> for development and keep it out of Git.</li>
              <li>Production env: set values in Vercel Project Settings -&gt; Environment Variables.</li>
              <li>Update flow: change values in Vercel, redeploy, and verify behavior in production logs.</li>
            </ul>
          </section>

          <section id="custom-domain" className="doc-section">
            <h2>Connect Custom Domain</h2>
            <h3>Step 1 - Buy a domain</h3>
            <p>Register a domain through trusted providers like Namecheap, GoDaddy, or Cloudflare.</p>
            <h3>Step 2 - Add domain in Vercel</h3>
            <p>Open your project in Vercel, go to Settings -&gt; Domains, then add your root domain and <code>www</code> subdomain.</p>
            <h3>Step 3 - Configure DNS records</h3>
            <CodeBlock label="DNS Records" language="txt" code={dnsSample} />
            <p>DNS propagation may take from a few minutes up to 24-48 hours depending on your provider.</p>
            <h3>Step 4 - SSL verification</h3>
            <p>Vercel provisions HTTPS certificates automatically after domain verification.</p>
            <Callout type="tip" title="Best Practice">
              Set one canonical domain (for example <code>www.example.com</code>) and redirect the other variant.
            </Callout>
          </section>

          <section id="branding-setup" className="doc-section">
            <h2>Branding Setup</h2>
            <p>Update product identity in one coordinated pass so users get a consistent experience across pages and social previews.</p>
            <div className="grid gap-4 md:grid-cols-2">
              <Card><CardContent>App name and page title</CardContent></Card>
              <Card><CardContent>Navbar and footer logo</CardContent></Card>
              <Card><CardContent>Favicon and browser tab icon</CardContent></Card>
              <Card><CardContent>Theme colors, fonts, and visual language</CardContent></Card>
              <Card><CardContent>Open Graph / social preview image</CardContent></Card>
              <Card><CardContent>Metadata descriptions across key routes</CardContent></Card>
            </div>
            <Callout type="note" title="Branding Governance">
              Use consistent asset naming (for example <code>brand-logo-dark.svg</code>, <code>og-home.png</code>) and avoid ad-hoc files.
            </Callout>
          </section>

          <section id="metadata-seo" className="doc-section">
            <h2>Metadata & SEO</h2>
            <p>Strong metadata improves discoverability and makes shared links look professional in portfolios, hiring reviews, and client demos.</p>
            <CodeBlock
              label="index.html metadata"
              language="html"
              code={`<title>DeployCraft</title>
<meta name="description" content="Production-ready deployment documentation for modern web apps." />
<meta property="og:title" content="DeployCraft - Deployment Guide" />
<meta property="og:description" content="Launch and brand your product with confidence." />
<meta property="og:image" content="https://example.com/og-cover.png" />
<meta name="twitter:card" content="summary_large_image" />`}
            />
          </section>

          <section id="production-checklist" className="doc-section">
            <h2>Production Checklist</h2>
            <div className="grid gap-2">
              {checklist.map((item) => (
                <label key={item} className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-sm">
                  <input type="checkbox" className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 accent-violet-500" />
                  {item}
                </label>
              ))}
            </div>
          </section>

          <section id="troubleshooting" className="doc-section">
            <h2>Troubleshooting</h2>
            <Accordion type="single" collapsible>
              {[
                ["Vercel build failed", "Run npm run build locally first, inspect dependency and TypeScript errors, then redeploy."],
                ["Page not loading after deployment", "Verify environment variables, check browser console, and confirm API base URLs for production."],
                ["Favicon not updating", "Hard refresh the browser and verify new icon filename to bypass aggressive cache."],
                ["Domain not connecting", "Confirm A/CNAME records exactly match Vercel instructions and wait for propagation."],
                ["Environment variable not working", "Ensure variable starts with VITE_ and that you redeployed after updating Vercel settings."],
                ["Blank screen after deploy", "Check console for runtime errors and make sure route paths and imports are valid."],
                ["Routes not working in SPA", "Use Vercel static rewrite rule to serve index.html for client-side routes."],
              ].map(([q, a]) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <footer className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 text-sm text-zinc-400">
            <h3 className="text-base font-semibold text-zinc-100">Deployment &amp; Launch</h3>
            <p>DeployCraft Documentation Module - Production Release Path</p>
            <p className="mt-1">Owner: Engineering · Scope: Deployment, Domain, Branding, SEO, Readiness</p>
          </footer>
        </main>

        <aside className="lg:sticky lg:top-4 lg:h-fit">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>Table of Contents</CardTitle>
            </CardHeader>
            <CardContent className="hidden lg:block">
              <nav className="space-y-2 text-sm">
                {toc.map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="block rounded-md px-2 py-1 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100">
                    {label}
                  </a>
                ))}
              </nav>
            </CardContent>
            <CardContent className="lg:hidden">
              <details className="group">
                <summary className="cursor-pointer list-none rounded-md border border-zinc-700 px-3 py-2 text-sm text-zinc-200">
                  Open Sections
                </summary>
                <nav className="mt-2 space-y-2 text-sm">
                  {toc.map(([id, label]) => (
                    <a key={id} href={`#${id}`} className="block rounded-md px-2 py-1 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100">
                      {label}
                    </a>
                  ))}
                </nav>
              </details>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardContent className="space-y-2 text-xs">
              <p className="inline-flex items-center gap-2 text-zinc-300">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                Production-ready path
              </p>
              <a href="https://vercel.com/docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-violet-300 hover:text-violet-200">
                Official Vercel docs <ExternalLink className="h-3 w-3" />
              </a>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
