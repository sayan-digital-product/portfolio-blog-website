import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Award, Mail, Plus } from "lucide-react";
import CopyEmail from "../components/CopyEmail";
import ResumeButton from "../components/ResumeButton";
import SpotlightCard from "../components/SpotlightCard";
import StructuredData from "../components/StructuredData";
import {
  agenticDevelopment,
  certifications,
  education,
  experience,
  initiatives,
  languages,
  leadership,
  marquee,
  perspectives,
  profile,
  stack,
  stats,
  type Certification,
} from "../content/profile";

const section = "mx-auto max-w-[1200px] px-4 pt-32 sm:px-8";
const label = "text-[13px] font-semibold tracking-wider text-faint uppercase";

function Heading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <>
      <p className="text-sm font-semibold text-accent2">{eyebrow}</p>
      <h2 className="mt-3 mb-10 max-w-3xl text-[clamp(34px,5vw,64px)] leading-[1.02] font-semibold tracking-[-0.045em]">
        {children}
      </h2>
    </>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-soft">
          {item}
        </li>
      ))}
    </ul>
  );
}

function CertificationCard({ cert }: { cert: Certification }) {
  const body = (
    <>
      {cert.badge ? (
        <Image src={cert.badge.src} alt={cert.badge.alt} width={128} height={128} className="h-32 w-32 shrink-0 object-contain" />
      ) : (
        <span aria-hidden className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/5 text-accent2">
          <Award size={26} />
        </span>
      )}
      <span className="flex-1">
        <span className="block leading-snug font-semibold">{cert.name}</span>
        <span className="mt-1.5 block text-[13px] text-muted">
          {[cert.issuer, cert.date].filter(Boolean).join(" · ")}
        </span>
        {cert.url && (
          <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-accent2">
            Verify
            <ArrowUpRight size={14} aria-hidden />
          </span>
        )}
      </span>
    </>
  );
  const card = `flex w-full gap-4 rounded-[24px] border border-white/10 bg-[#0e0e13] p-5 ${cert.badge ? "items-center" : "items-start"}`;

  return cert.url ? (
    <a href={cert.url} target="_blank" rel="noopener noreferrer" className={`${card} transition-colors hover:border-white/30`}>
      {body}
    </a>
  ) : (
    <div className={card}>{body}</div>
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      {/* Hero */}
      <section className="relative -mt-32 overflow-hidden px-4 pt-52 pb-24 text-center sm:px-8 md:-mt-20 md:pt-40 lg:text-left">
        <div aria-hidden className="aurora -top-64 h-[900px] w-[900px] opacity-40" />
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div className="relative mx-auto grid max-w-[1136px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
          <div className="relative mx-auto -mt-6 -mb-12 w-64 sm:w-80 lg:my-0 lg:w-[118%] lg:justify-self-center">
            <div aria-hidden className="portrait-halo absolute inset-0" />
            <Image
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              width={880}
              height={880}
              sizes="(min-width: 1024px) 500px, (min-width: 640px) 320px, 256px"
              priority
              className="portrait relative h-auto w-full"
            />
          </div>
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-soft">
              <span aria-hidden className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-green-400" />
              {profile.role} at {profile.company} · {profile.location}
            </p>
            <h1 className="mt-7">
              <span className="text-fade block pb-1 text-[clamp(44px,6.4vw,82px)] leading-[1.08] font-semibold tracking-[-0.055em]">
                {profile.name}
              </span>{" "}
              <span className="mt-3 block text-balance text-[clamp(26px,3.2vw,40px)] leading-[1.15] font-medium tracking-[-0.035em] text-soft">
                Modern architecture. Practical AI. <span className="serif text-gradient whitespace-nowrap">Stronger teams.</span>
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl lg:mx-0">
              <span className="text-white">
                {profile.title} in {profile.focus}.
              </span>{" "}
              {profile.summary}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5 lg:justify-start">
              <ResumeButton />
              <a href="#leadership" className="pill pill-ghost">
                How I lead
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div aria-hidden className="marquee-mask overflow-hidden py-5 whitespace-nowrap">
        <div className="marquee inline-flex text-[22px] font-semibold text-[#5e5e6b]">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i} className="pr-16">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <dl className="reveal mx-auto mt-16 grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-10 px-4 sm:px-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-t border-white/10 pt-5">
            <dt className="order-2 mt-2 max-w-[24ch] text-sm leading-relaxed text-muted">{stat.label}</dt>
            <dd className="text-[clamp(34px,5vw,60px)] leading-none font-semibold tracking-[-0.045em]">{stat.value}</dd>
          </div>
        ))}
      </dl>

      {/* Leadership */}
      <section id="leadership" className={`reveal ${section}`}>
        <Heading eyebrow="Leadership">
          Strategy, people and delivery, <span className="serif">connected</span>
        </Heading>
        <p className="mb-10 max-w-3xl text-2xl leading-snug font-medium tracking-[-0.025em] text-soft sm:text-[28px]">
          {profile.about}
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {leadership.map((pillar, i) => (
            <SpotlightCard key={pillar.name}>
              <p className={label}>0{i + 1}</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{pillar.name}</h3>
              <p className="mt-2 mb-6 leading-relaxed text-muted">{pillar.summary}</p>
              <Tags items={pillar.items} />
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives" className={section}>
        <Heading eyebrow="Selected work">
          Strategic <span className="serif">initiatives</span>
        </Heading>
        {initiatives.map((item, i) => (
          <article
            key={item.title}
            className="stack-card mb-8 rounded-[32px] border border-white/10 bg-[#0c0c11] p-7 sm:p-9"
            style={{ ["--stack-top" as string]: `${96 + i * 18}px` }}
          >
            <div className="flex flex-col gap-9 lg:flex-row lg:items-center">
              <div className="lg:flex-1">
                <p className="text-sm text-faint">
                  0{i + 1} · {item.category}
                </p>
                <h3 className="mt-3 text-[clamp(30px,3.6vw,46px)] leading-[1.04] font-semibold tracking-[-0.045em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[17px] leading-relaxed text-muted">{item.summary}</p>
                <p className={`mt-5 ${label}`}>My role</p>
                <p className="mt-1.5 mb-6 text-[15px] leading-relaxed text-soft">{item.contribution}</p>
                <Tags items={item.tags} />
              </div>
              <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#14141b] lg:flex-[1.1]">
                <div
                  aria-hidden
                  className="shimmer h-2"
                  style={{ backgroundImage: `linear-gradient(110deg,${item.colors[0]},${item.colors[1]},${item.colors[0]})` }}
                />
                <ol className="grid gap-3 p-4 sm:grid-cols-3">
                  {item.flow.map((step) => (
                    <li key={step.label} className="rounded-2xl bg-white/[0.03] p-3">
                      <p className="mb-3 text-xs font-semibold tracking-wider uppercase" style={{ color: item.colors[1] }}>
                        {step.label}
                      </p>
                      <ul className="space-y-2">
                        {step.items.map((entry) => (
                          <li key={entry} className="rounded-xl bg-[#22222b] px-3 py-2.5 text-[13px] leading-snug text-soft">
                            {entry}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Agentic development */}
      <section id="agentic" className={`reveal ${section}`}>
        <Heading eyebrow="Agentic engineering">
          Agentic development, <span className="serif whitespace-nowrap">end to end</span>
        </Heading>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{agenticDevelopment.summary}</p>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agenticDevelopment.phases.map((phase, i) => (
            <li key={phase.name} className="flex">
              <SpotlightCard className="flex w-full flex-col">
                <p className="text-sm font-semibold text-accent2">0{i + 1}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{phase.name}</h3>
                <p className="mt-2 mb-5 text-[15px] leading-relaxed text-muted">{phase.work}</p>
                {phase.gate && (
                  <p className="mt-auto border-t border-white/10 pt-3 text-[13px] text-soft">
                    <span className="text-faint">Human gate: </span>
                    {phase.gate}
                  </p>
                )}
              </SpotlightCard>
            </li>
          ))}
        </ol>
        <h3 className={`mt-10 mb-4 ${label}`}>Layered guardrails</h3>
        <Tags items={agenticDevelopment.guardrails} />
      </section>

      {/* Experience */}
      <section id="experience" className={section}>
        <Heading eyebrow="Experience">
          Fifteen years, <span className="serif">five chapters</span>
        </Heading>
        <div className="border-t border-white/10">
          {experience.map((job, i) => (
            <details key={job.company} open={i === 0} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-start gap-4 py-7 [&::-webkit-details-marker]:hidden">
                <span className="flex flex-1 flex-col gap-2 md:flex-row md:gap-8">
                  <span className="shrink-0 pt-1.5 text-sm text-faint md:w-44">{job.period}</span>
                  <span>
                    <span className="block text-[clamp(26px,3.6vw,44px)] leading-[1.08] font-semibold tracking-[-0.04em] text-soft transition-colors group-open:text-white group-hover:text-white">
                      {job.company}
                    </span>
                    <span className="mt-2 block text-[15px] text-muted">{job.role}</span>
                  </span>
                </span>
                <span
                  aria-hidden
                  className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 transition-transform group-open:rotate-45"
                >
                  <Plus size={20} />
                </span>
              </summary>
              <ul className="space-y-3 pb-8 md:pl-52">
                {job.points.map((point) => (
                  <li key={point} className="flex max-w-3xl gap-3 leading-relaxed text-muted">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      {/* Perspectives */}
      <section id="perspectives" className={`reveal ${section}`}>
        <Heading eyebrow="Perspectives">
          How I think about <span className="serif">technology</span>
        </Heading>
        <p className="-mt-4 mb-8">
          <a href={profile.blog} target="_blank" rel="noopener noreferrer" className="pill pill-ghost">
            Read my blog
            <ArrowUpRight size={18} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {perspectives.map((item) => (
            <SpotlightCard key={item.title} className="flex flex-col">
              <p className={label}>{item.topic}</p>
              <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em]">{item.title}</h3>
              <p className="mt-3 mb-6 leading-relaxed text-muted">{item.summary}</p>
              <a
                href={item.url ?? profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-accent2 hover:text-white"
              >
                {item.url ? "Read the article" : "Follow on LinkedIn"}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className={section}>
        <Heading eyebrow="Credentials">
          Certifications and <span className="serif">badges</span>
        </Heading>
        {certifications.map((group) => (
          <div key={group.group} className="reveal mb-10">
            <h3 className={`mb-4 ${label}`}>{group.group}</h3>
            <ul className={`grid gap-4 sm:grid-cols-2 ${group.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {group.items.map((cert) => (
                <li key={cert.name} className="flex">
                  <CertificationCard cert={cert} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="text-[15px] leading-relaxed text-muted">
          {education.degree}, {education.school}, {education.year} · Languages: {languages.join(", ")}
        </p>
      </section>

      {/* Technical foundation */}
      <section id="foundation" className={`reveal ${section}`}>
        <Heading eyebrow="Technical foundation">
          Depth behind the <span className="serif">decisions</span>
        </Heading>
        <dl className="border-t border-white/10">
          {stack.map((group) => (
            <div key={group.name} className="flex flex-col gap-3 border-b border-white/10 py-6 md:flex-row md:gap-8">
              <dt className="shrink-0 pt-1 font-semibold md:w-52">{group.name}</dt>
              <dd>
                <Tags items={group.items} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contact */}
      <section id="contact" className={`reveal ${section}`}>
        <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#0c0c11] px-5 py-20 text-center sm:px-10 sm:py-24">
          <div aria-hidden className="aurora top-1/2 -mt-[300px] h-[600px] w-[600px] opacity-30" />
          <div className="relative">
            <h2 className="text-[clamp(38px,7vw,96px)] leading-[0.98] font-semibold tracking-[-0.055em]">
              Let&apos;s talk <span className="serif">strategy</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Technology strategy, modernisation, AI transformation and engineering leadership. Reach out by email or on LinkedIn.
            </p>
            <p className="mt-6 font-medium break-all">{profile.email}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <a href={`mailto:${profile.email}`} className="pill pill-solid">
                <Mail size={18} aria-hidden />
                Email me
              </a>
              <CopyEmail email={profile.email} />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill pill-ghost">
                LinkedIn
                <ArrowUpRight size={18} aria-hidden />
              </a>
              <ResumeButton className="pill pill-ghost" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
