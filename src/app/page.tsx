import Image from 'next/image'
import { Mail, Phone, MapPin, Check, ExternalLink, Code2 } from 'lucide-react'
import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { ContactForm } from '@/components/contact-form'
import {
  profile,
  hero,
  ledger,
  value,
  caseStudies,
  otherWork,
  experience,
  education,
  skills,
  references,
} from '@/lib/portfolio-data'

const container = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

function SectionTitle({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 id={id} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>}
    </div>
  )
}

function Header() {
  const links = [
    { href: '#work', label: 'Work' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
          Hersvin Labastida
        </a>
        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <a
            href={`mailto:${profile.email}`}
            className="ml-1 rounded-md bg-foreground px-3.5 py-2 text-sm font-medium text-background hover:opacity-90 transition-opacity"
          >
            Email me
          </a>
        </nav>
      </div>
    </header>
  )
}

function Ledger() {
  return (
    <figure
      aria-labelledby="ledger-title"
      className="relative rounded-lg border border-border bg-surface p-6 shadow-[0_1px_0_var(--border),0_24px_48px_-32px_rgb(15_27_45/0.35)] sm:p-8"
    >
      <figcaption id="ledger-title" className="font-display text-xl font-semibold tracking-tight">
        {ledger.title}
      </figcaption>
      <ul className="mt-6 divide-y divide-dashed divide-border border-y border-dashed border-border">
        {ledger.lines.map((line, index) => (
          <li
            key={line.item}
            className="ledger-line flex items-start justify-between gap-4 py-4"
            style={{ animationDelay: `${150 + index * 120}ms` }}
          >
            <div>
              <p className="font-medium">{line.item}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{line.detail}</p>
            </div>
            <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ledger">
              <Check className="h-4 w-4" aria-hidden />
              Included
            </span>
          </li>
        ))}
      </ul>
      <div
        className="ledger-line mt-1 flex items-end justify-between border-t-4 border-double border-foreground/80 pt-4"
        style={{ animationDelay: `${150 + ledger.lines.length * 120 + 100}ms` }}
      >
        <p className="font-medium">{ledger.total.item}</p>
        <p className="font-display text-5xl font-bold leading-none tabular-nums">
          <span className="bg-[linear-gradient(transparent_58%,var(--marker)_58%,var(--marker)_92%,transparent_92%)] px-1">
            {ledger.total.value}
          </span>
        </p>
      </div>
    </figure>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className={`${container} pt-14 pb-20 sm:pt-20 sm:pb-28`}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatar}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover ring-2 ring-surface"
            />
            <div className="text-sm leading-tight">
              <p className="font-medium">{profile.name}</p>
              <p className="text-muted-foreground">{profile.role}</p>
            </div>
          </div>

          <h1
            id="hero-title"
            className="mt-8 text-balance font-display text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem] xl:text-[4rem]"
          >
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{hero.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-md bg-ledger px-5 py-3 font-medium text-ledger-foreground hover:brightness-110 transition"
            >
              Talk about a role
            </a>
            <a
              href="#work"
              className="rounded-md border border-border bg-surface px-5 py-3 font-medium hover:border-foreground/40 transition-colors"
            >
              See the work
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} download className="px-2 py-3 font-medium underline underline-offset-4">
                Download CV
              </a>
            )}
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-ledger" aria-hidden />
            {profile.availability}, based in Metro Manila
          </p>
        </div>

        <Ledger />
      </div>
    </section>
  )
}

function Value() {
  return (
    <section aria-labelledby="value-title" className="border-t border-border bg-surface/60 py-20 sm:py-24">
      <div className={container}>
        <SectionTitle
          id="value-title"
          title="Where I save you money"
          intro="Business software pays for itself when it removes manual work and needs fewer people to build and maintain. That is the work I do."
        />
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {value.map((item) => (
            <div key={item.title} className="border-t-2 border-foreground pt-5">
              <h3 className="font-display text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              <p className="mt-4 text-sm">
                <span className="text-muted-foreground">Shown in </span>
                <a href="#work" className="font-medium underline decoration-ledger decoration-2 underline-offset-4">
                  {item.proof}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section aria-labelledby="work" className="border-t border-border py-20 sm:py-24">
      <div className={container}>
        <SectionTitle
          id="work"
          title="Systems I have built"
          intro="Taken from my GitHub. Each one starts with the business problem it solves."
        />

        <ol>
          {caseStudies.map((study) => (
            <li
              key={study.slug}
              id={study.slug}
              className="grid gap-6 border-t border-border py-10 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] md:gap-12"
            >
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight">{study.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{study.kind}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {study.live && (
                    <a
                      href={study.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      Open live site
                    </a>
                  )}
                  {study.repo && (
                    <a
                      href={study.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium hover:border-foreground/40"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden />
                      Read the code
                    </a>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {study.image && (
                  <figure className="overflow-hidden rounded-lg border border-border bg-surface shadow-[0_24px_48px_-32px_rgb(15_27_45/0.4)] sm:col-span-2">
                    <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden>
                      <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      <span className="h-2.5 w-2.5 rounded-full bg-border" />
                      <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    </div>
                    <Image
                      src={study.image}
                      alt={`Screenshot of ${study.name}`}
                      width={1280}
                      height={800}
                      sizes="(min-width: 1152px) 700px, (min-width: 768px) 60vw, 100vw"
                      className="h-auto w-full"
                    />
                  </figure>
                )}
                <div>
                  <h4 className="text-sm font-semibold">The problem</h4>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{study.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">What I built</h4>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{study.built}</p>
                </div>
                <div className="sm:col-span-2">
                  <h4 className="sr-only">Features</h4>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                    {study.modules.map((m) => (
                      <li key={m} className="flex items-center gap-1.5">
                        <Check className="h-4 w-4 text-ledger" aria-hidden />
                        {m}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Built with </span>
                    {study.stack.join(', ')}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h3 className="font-display text-xl font-semibold tracking-tight">More projects</h3>
          <p className="mt-2 text-muted-foreground">Work projects with private code, and earlier builds.</p>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {otherWork.map((p) => (
              <li key={p.name} className="grid gap-1 py-3.5 sm:grid-cols-[1fr_1.3fr_1fr_auto] sm:items-center sm:gap-6">
                <span className="font-medium">{p.name}</span>
                <span className="text-sm text-muted-foreground">{p.note}</span>
                <span className="text-sm text-muted-foreground">{p.stack}</span>
                {p.repo ? (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium underline decoration-ledger decoration-2 underline-offset-4"
                  >
                    Code<span className="sr-only"> for {p.name}</span>
                  </a>
                ) : (
                  <span className="text-sm text-muted-foreground">Private</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section aria-labelledby="experience" className="border-t border-border bg-surface/60 py-20 sm:py-24">
      <div className={container}>
        <SectionTitle
          id="experience"
          title="Where I have done it"
          intro="3+ years across three companies, from PHP back offices to React and mobile."
        />

        <ol className="space-y-10">
          {experience.map((job) => (
            <li key={job.company} className="grid gap-3 md:grid-cols-[180px_1fr] md:gap-10">
              <p className="text-sm text-muted-foreground tabular-nums md:pt-1">{job.period}</p>
              <div>
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={job.logo} alt="" className="h-9 w-9 rounded-md border border-border bg-white object-contain p-1" />
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-tight">{job.role}</h3>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                </div>
                <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-ledger">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">Skills</h3>
            <dl className="mt-5 space-y-4">
              {skills.map((s) => (
                <div key={s.group} className="grid grid-cols-[90px_1fr] gap-4">
                  <dt className="text-sm font-semibold">{s.group}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground">{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">Education</h3>
            <ul className="mt-5 space-y-4">
              {education.map((e) => (
                <li key={e.school}>
                  <p className="font-medium">{e.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {e.school}, {e.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function avatarUrl(name: string) {
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(name)}&backgroundColor=e3efe9,f6e7c6,dfe6ee`
}

function ReferenceCard({ reference }: { reference: (typeof references)[number] }) {
  return (
    <figure className="flex h-full w-[19rem] shrink-0 flex-col rounded-lg border border-border bg-surface p-6 sm:w-[24rem]">
      {reference.text ? (
        <blockquote lang="tl" className="flex-1 font-display text-lg leading-snug">
          “{reference.text}”
        </blockquote>
      ) : (
        <p className="flex-1 text-muted-foreground">
          Available as a reference. Contact details on request.
        </p>
      )}
      <figcaption className="mt-5 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarUrl(reference.name)}
          alt=""
          width={44}
          height={44}
          loading="lazy"
          className="h-11 w-11 rounded-full border border-border"
        />
        <div className="leading-tight">
          <p className="font-medium">{reference.name}</p>
          <p className="text-sm text-muted-foreground">{reference.position}</p>
          <p className="text-sm text-muted-foreground">{reference.company}</p>
        </div>
      </figcaption>
    </figure>
  )
}

function References() {
  return (
    <section aria-labelledby="references-title" className="border-t border-border py-20 sm:py-24">
      <div className={container}>
        <SectionTitle id="references-title" title="References" intro="Teammates and clients I have built systems with." />
      </div>
      {/* Marquee: the list is rendered twice so the loop is seamless; the copy is hidden from screen readers.
          Hover or focus pauses it, and reduced-motion users get a static, scrollable row. */}
      <div className="marquee group relative overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-safe:overflow-hidden">
        <div className="marquee-track flex w-max">
          <ul className="flex gap-6 pr-6">
            {references.map((r) => (
              <li key={r.name} className="flex">
                <ReferenceCard reference={r} />
              </li>
            ))}
          </ul>
          <ul className="flex gap-6 pr-6 motion-reduce:hidden" aria-hidden>
            {references.map((r) => (
              <li key={`${r.name}-copy`} className="flex">
                <ReferenceCard reference={r} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const rows = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { Icon: IconBrandLinkedin, label: 'LinkedIn', href: profile.linkedIn },
    { Icon: IconBrandGithub, label: 'GitHub', href: profile.github },
    { Icon: MapPin, label: profile.location },
  ]
  return (
    <section aria-labelledby="contact" className="bg-foreground py-20 text-background sm:py-28">
      <div className={`${container} grid gap-14 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <h2 id="contact" className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Is your team still running on spreadsheets?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-background/75">
            Tell me about the role or the system you need. I am open to new opportunities.
          </p>
          <ul className="mt-10 space-y-3">
            {rows.map(({ Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="h-[18px] w-[18px] text-background/60" aria-hidden />
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="underline-offset-4 hover:underline"
                  >
                    {label}
                  </a>
                ) : (
                  <span className="text-background/80">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg bg-background p-6 text-foreground sm:p-8">
          <h3 className="font-display text-xl font-semibold tracking-tight">Send a message</h3>
          <p className="mb-6 mt-1 text-sm text-muted-foreground">It goes straight to my inbox.</p>
          <ContactForm email={profile.email} />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Value />
        <Work />
        <Experience />
        <References />
        <Contact />
      </main>
      <footer className="bg-foreground pb-10 text-background/60">
        <div className={`${container} border-t border-background/15 pt-6 text-sm`}>
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and TypeScript.
        </div>
      </footer>
    </>
  )
}
