import { Link } from "react-router-dom";
import { education, experience, profile, skills } from "../data/profile";
import { agenttrace, genomic, otherWork, staysphere } from "../data/projects";
import { ArrowLink, ButtonLink, Container, Icon, InlineList, Kicker, Reveal, SectionHeading } from "../components/ui";

const INDEX = [
  { n: "01", to: "/projects/agenttrace-ai", name: agenttrace.name, line: "Regression testing for tool-using AI agents" },
  { n: "02", to: "/projects/staysphere", name: staysphere.name, line: "Marketplace with a validated AI travel concierge" },
  { n: "03", to: "/projects/genomic-ml", name: genomic.name, line: "Where linear models fail on simulated SNP data" },
];

function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="pt-12 pb-20 sm:pt-20 lg:pt-24 lg:pb-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Kicker>Software Engineer · Los Angeles</Kicker>
            <h1
              id="hero-title"
              className="mt-7 font-display text-[2.45rem] leading-[1.06] sm:text-[3.3rem] lg:text-[3.85rem] lg:leading-[1.04]"
            >
              I build backend systems, full-stack products, and the tooling that shows whether AI features{" "}
              <em className="text-bronze italic">actually&nbsp;work</em>.
            </h1>
            <p className="mt-8 max-w-[38rem] text-[17.5px] leading-relaxed text-ink-2 sm:text-[18.5px]">{profile.lede}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">
              <ButtonLink href="/#work" variant="primary">
                Selected work <Icon.ArrowDown width={15} height={15} />
              </ButtonLink>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
                <ArrowLink href={profile.github} external>
                  GitHub
                </ArrowLink>
                <ArrowLink href={profile.linkedin} external>
                  LinkedIn
                </ArrowLink>
                <ArrowLink href="/Mantra_Mehta_Resume.pdf" external>
                  Resume
                </ArrowLink>
                <ArrowLink href="/#contact">Contact</ArrowLink>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:pt-2" aria-labelledby="index-title">
            <div className="border-t border-ink pt-4">
              <h2 id="index-title" className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">
                Featured work
              </h2>
              <ol className="mt-3">
                {INDEX.map((p) => (
                  <li key={p.n} className="border-b border-rule">
                    <Link to={p.to} className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-2 py-4">
                      <span className="tnum text-[13px] text-ink-3">{p.n}</span>
                      <span>
                        <span className="block font-display text-[22px] leading-tight transition-colors group-hover:text-bronze">
                          {p.name}
                        </span>
                        <span className="mt-1 block text-[14px] leading-snug text-ink-3">{p.line}</span>
                      </span>
                      <Icon.Arrow
                        width={15}
                        height={15}
                        className="text-ink-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
                      />
                    </Link>
                  </li>
                ))}
              </ol>
              <dl className="mt-6 space-y-2.5 text-[14px]">
                <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                  <dt className="text-ink-3">Now</dt>
                  <dd>Software Engineer Intern, Treevah LLC</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                  <dt className="text-ink-3">Before</dt>
                  <dd>Software Engineer, Freshworks</dd>
                </div>
                <div className="grid grid-cols-[5.5rem_1fr] gap-2">
                  <dt className="text-ink-3">Education</dt>
                  <dd>M.S. Computer Science, 2025</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function ProjectMeta({ n, label, right }: { n: string; label: string; right?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-rule pt-4 text-[13px] text-ink-3">
      <p className="flex items-baseline gap-4">
        <span className="tnum font-display text-[17px] text-bronze">{n}</span>
        <span className="tracking-[0.08em] uppercase">{label}</span>
      </p>
      {right && <p className="hidden sm:block">{right}</p>}
    </div>
  );
}

function Facts({ items, cols = 2 }: { items: { value: string; label: string }[]; cols?: 2 | 4 }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 ${cols === 4 ? "lg:grid-cols-4" : ""}`}>
      {items.map((f) => (
        <div key={f.label} className="border-t border-rule py-4">
          <dt className="sr-only">{f.label}</dt>
          <dd className="tnum font-display text-[30px] leading-none">{f.value}</dd>
          <dd className="mt-2 text-[13.5px] leading-snug text-ink-3">{f.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function AgentTraceFeature() {
  const p = agenttrace;
  return (
    <article aria-labelledby="p-agenttrace">
      <ProjectMeta n="01" label="Applied AI · Evaluation infrastructure" right={`Flagship project · ${p.year}`} />
      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h3 id="p-agenttrace" className="font-display text-[2.6rem] leading-[1] sm:text-[3.4rem]">
            {p.name}
          </h3>
          <p className="mt-5 font-display text-[21px] leading-snug text-ink-2 italic sm:text-[23px]">
            {p.tagline}. {p.dek}
          </p>
          <p className="mt-6 text-[16.5px] leading-relaxed text-ink-2">
            An agent can keep giving reasonable answers while its actions get worse: a refund it should not issue, a
            skipped check, a wrong balance quoted to a customer. AgentTrace runs the agent against a test suite on a
            fresh simulated backend, records every model, tool and retrieval call, and checks that evidence with code.
            A GitHub Actions gate then compares a candidate run with an approved baseline, offline, and fails closed
            when the evidence cannot support a decision.
          </p>
          <div className="mt-8">
            <Facts items={p.facts} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/projects/${p.slug}`} variant="primary">
              Read the case study <Icon.Arrow width={15} height={15} />
            </ButtonLink>
            <ArrowLink href={p.demo} external className="text-[15px]">
              Live demo
            </ArrowLink>
            <ArrowLink href={p.repo} external className="text-[15px]">
              Source
            </ArrowLink>
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-ink-3">{p.demoNote}</p>
        </div>

        <figure className="lg:col-span-7">
          <div className="relative">
            <div className="bg-paper-2 p-3 sm:p-5 lg:mr-14">
              <img
                src={p.shots.overview.src}
                alt={p.shots.overview.alt}
                width={p.shots.overview.width}
                height={p.shots.overview.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full border border-rule"
              />
            </div>
            <div className="mt-4 ml-auto w-[78%] border border-rule bg-paper p-1.5 shadow-[0_30px_60px_-30px_rgb(27_26_23/0.45)] sm:w-[60%] lg:absolute lg:right-0 lg:-bottom-16 lg:mt-0 lg:w-[44%]">
              <img
                src={p.shots.trace.src}
                alt={p.shots.trace.alt}
                width={p.shots.trace.width}
                height={p.shots.trace.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </div>
          </div>
          <figcaption className="mt-4 max-w-[26rem] text-[13px] leading-relaxed text-ink-3 lg:mt-6 lg:max-w-[50%]">
            <span className="text-ink-2">Fig. 1</span> The public demo’s Overview, with its two approved runs.{" "}
            <span className="text-ink-2">Fig. 2</span> The trace inspector for the passing trial. Screenshots from the
            live, read-only demo.
          </figcaption>
        </figure>
      </div>
    </article>
  );
}

function StaySphereFeature() {
  const p = staysphere;
  const mobile = p.shots[3];
  return (
    <article aria-labelledby="p-staysphere">
      <ProjectMeta n="02" label="Full-stack · LLM integration" right="Live demo" />
      <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-12">
        <figure className="lg:order-1 lg:col-span-7 lg:col-start-6">
          <div className="relative bg-[#e7dfd0] px-5 pt-6 pb-0 sm:px-10 sm:pt-10">
            <img
              src={p.cover.src}
              alt={p.cover.alt}
              width={p.cover.width}
              height={p.cover.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-[80%] shadow-[0_24px_50px_-28px_rgb(27_26_23/0.5)]"
            />
            <img
              src={mobile.src}
              alt={mobile.alt}
              width={mobile.width}
              height={mobile.height}
              loading="lazy"
              decoding="async"
              className="absolute right-5 bottom-6 h-auto w-[27%] border-[3px] border-ink shadow-[0_24px_50px_-24px_rgb(27_26_23/0.55)] sm:right-10 sm:bottom-10"
            />
          </div>
          <figcaption className="mt-4 text-[13px] text-ink-3">
            <span className="text-ink-2">Fig. 3</span> “A castle under $500 a night” returns real listings, each with the
            reasons it matched, on desktop and mobile.
          </figcaption>
        </figure>

        <div className="lg:order-0 lg:col-span-5">
          <h3 id="p-staysphere" className="font-display text-[2.3rem] leading-[1] sm:text-[2.9rem]">
            {p.name}
          </h3>
          <p className="mt-5 font-display text-[20px] leading-snug text-ink-2 italic sm:text-[22px]">{p.tagline}.</p>
          <p className="mt-6 text-[16.5px] leading-relaxed text-ink-2">
            Describe a stay in plain English and get real, ranked listings with a reason for each match. Gemini only
            turns the request into validated, structured preferences; Express owns the MongoDB query and ranks results
            deterministically, so a recommendation can never break the visitor’s budget or destination.
          </p>
          <div className="mt-8">
            <Facts items={p.highlights.map((h) => ({ value: h.value, label: h.label }))} />
            <p className="mt-1 text-[12.5px] leading-relaxed text-ink-3">{p.evalNote}</p>
          </div>
          <InlineList items={p.stack.slice(0, 7)} className="mt-6" />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/projects/${p.slug}`}>
              Read the case study <Icon.Arrow width={15} height={15} />
            </ButtonLink>
            <ArrowLink href={p.demo} external className="text-[15px]">
              Live demo
            </ArrowLink>
            <ArrowLink href={p.repo} external className="text-[15px]">
              Source
            </ArrowLink>
          </div>
        </div>
      </div>
    </article>
  );
}

function GenomicFeature() {
  const p = genomic;
  const numbers = [
    { value: "0.99", label: "4-way additive, 100 SNPs, all three models" },
    { value: "0.69", label: "2-way epistatic, 100 SNPs, XGBoost" },
    { value: "0.49", label: "2-way epistatic, 100 SNPs, Logistic Regression" },
  ];
  return (
    <article aria-labelledby="p-genomic">
      <ProjectMeta n="03" label="Machine learning research" right={p.context} />
      <div className="mt-8 grid gap-10 md:grid-cols-12 lg:gap-12">
        <div className="md:col-span-12 lg:col-span-5">
          <h3 id="p-genomic" className="font-display text-[2.1rem] leading-[1.02] sm:text-[2.5rem]">
            {p.name}
          </h3>
          <p className="mt-4 font-display text-[19px] leading-snug text-ink-2 italic sm:text-[21px]">{p.tagline}.</p>
          <p className="mt-5 text-[16.5px] leading-relaxed text-ink-2">
            A reproducible scikit-learn pipeline comparing Logistic Regression, Random Forest and XGBoost across four
            simulated genetic architectures, at 100 SNPs and at 10,000 SNPs with missing values, with feature selection
            fitted inside every cross-validation fold.
          </p>
          <InlineList items={p.stack} className="mt-6" />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/projects/${p.slug}`}>
              Read the case study <Icon.Arrow width={15} height={15} />
            </ButtonLink>
            <ArrowLink href={p.repo} external className="text-[15px]">
              Source
            </ArrowLink>
            <ArrowLink href={p.report} external className="text-[15px]">
              Final report (PDF)
            </ArrowLink>
          </div>
        </div>
        <figure className="md:col-span-6 lg:col-span-4">
          <div className="border border-rule bg-white p-4">
            <img
              src={p.cover.src}
              alt={p.cover.alt}
              width={p.cover.width}
              height={p.cover.height}
              loading="lazy"
              decoding="async"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 text-[13px] text-ink-3">
            <span className="text-ink-2">Fig. 4</span> {p.cover.caption}
          </figcaption>
        </figure>
        <div className="md:col-span-6 lg:col-span-3">
          <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">Test ROC-AUC, held-out data</p>
          <dl className="mt-3">
            {numbers.map((n) => (
              <div key={n.label} className="border-t border-rule py-4">
                <dt className="sr-only">{n.label}</dt>
                <dd className="tnum font-display text-[34px] leading-none">{n.value}</dd>
                <dd className="mt-2 text-[13.5px] leading-snug text-ink-3">{n.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

function OtherWork() {
  return (
    <div className="mt-24">
      <h3 className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">Also</h3>
      <ul className="mt-3 border-b border-rule">
        {otherWork.map((w) => (
          <li key={w.name} className="grid gap-2 border-t border-rule py-5 md:grid-cols-12 md:gap-8">
            <p className="font-display text-[21px] leading-tight md:col-span-4">{w.name}</p>
            <p className="text-[15px] leading-relaxed text-ink-2 md:col-span-6">{w.description}</p>
            <div className="flex items-baseline justify-between gap-4 text-[14px] md:col-span-2 md:flex-col md:items-end md:justify-start md:gap-1">
              <span className="text-ink-3">{w.meta}</span>
              {w.repo && (
                <ArrowLink href={w.repo} external>
                  Source
                </ArrowLink>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <Container className="pt-8 pb-8 sm:pt-12 sm:pb-12">
        <SectionHeading
          id="work-title"
          kicker="Selected work"
          title="Three projects, each with public code and the evidence behind its claims."
        />
        <div className="space-y-28 sm:space-y-36">
          <Reveal>
            <AgentTraceFeature />
          </Reveal>
          <Reveal>
            <StaySphereFeature />
          </Reveal>
          <Reveal>
            <GenomicFeature />
          </Reveal>
        </div>
        <OtherWork />
      </Container>
    </section>
  );
}

/** Renders **marked** text with subtle emphasis; everything else stays regular weight. */
function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-medium text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="exp-title">
      <Container className="pt-12 pb-20 sm:pt-16 sm:pb-28">
        <SectionHeading
          id="exp-title"
          kicker="Experience"
          title="Production backend and full-stack work."
          intro="Python services and Elasticsearch-based search at Freshworks; SaaS features and an Azure OpenAI document workflow at Treevah."
        />
        <ol>
          {experience.map((job) => (
            <li key={job.company} className="grid gap-6 border-t border-rule py-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h3 className="font-display text-[28px] leading-tight">{job.company}</h3>
                <p className="mt-1 text-[15.5px]">{job.role}</p>
                <p className="tnum mt-3 text-[14px] text-ink-3">
                  {job.period}
                  {job.current && <span className="ml-2 text-bronze">· Current</span>}
                </p>
                <p className="text-[14px] text-ink-3">{job.location}</p>
              </div>
              <div className="lg:col-span-8">
                <ul className="space-y-3.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="grid grid-cols-[1.25rem_1fr] text-[16px] leading-relaxed text-ink-2">
                      <span aria-hidden className="text-rule-strong">
                        –
                      </span>
                      <span>
                        <Emphasis text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
                <InlineList items={job.stack} className="mt-6" />
              </div>
            </li>
          ))}
          <li className="grid gap-6 border-t border-b border-rule py-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">Education</p>
            </div>
            <div className="flex flex-col justify-between gap-3 sm:flex-row lg:col-span-8">
              <div>
                <h3 className="font-display text-[24px] leading-tight">{education.degree}</h3>
                <p className="mt-1 text-[15.5px] text-ink-2">
                  {education.school}, {education.place}
                </p>
              </div>
              <div className="tnum text-[14px] text-ink-3 sm:text-right">
                <p>{education.period}</p>
                <p>GPA {education.gpa}</p>
              </div>
            </div>
          </li>
        </ol>
      </Container>
    </section>
  );
}

function About() {
  const [first, ...rest] = profile.about;
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper-2">
      <Container className="py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <figure className="mx-auto w-full max-w-[22rem] lg:col-span-4 lg:mx-0 lg:max-w-none">
            <img
              src={profile.photo.src}
              alt={`Portrait of ${profile.name}`}
              width={profile.photo.width}
              height={profile.photo.height}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] h-auto w-full object-cover object-[50%_30%] grayscale-[0.35]"
            />
            <figcaption className="mt-3 text-[13px] text-ink-3">{profile.name}</figcaption>
          </figure>
          <div className="lg:col-span-7 lg:col-start-6">
            <Kicker>About</Kicker>
            <h2 id="about-title" className="mt-6 font-display text-[2.4rem] leading-[1.05] sm:text-[3rem]">
              Hi, I’m Mantra.
            </h2>
            <p className="mt-7 font-display text-[22px] leading-[1.45] text-ink sm:text-[24px]">{first}</p>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink-2">
              {rest.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <Container className="py-20 sm:py-28">
        <SectionHeading id="skills-title" kicker="Toolkit" title="What I work with, and where I’ve used it." />
        <table className="w-full text-left">
          <caption className="sr-only">Skills by area, with the projects and roles where they were used</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Tools</th>
              <th scope="col">Used in</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.area} className="grid gap-1 border-t border-rule py-5 last:border-b md:grid-cols-12 md:gap-8">
                <th scope="row" className="font-display text-[20px] font-normal md:col-span-3">
                  {s.area}
                </th>
                <td className="text-[15.5px] leading-relaxed text-ink-2 md:col-span-6">{s.tools}</td>
                <td className="text-[14px] leading-relaxed text-ink-3 md:col-span-3">{s.usedIn}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Container>
    </section>
  );
}

function UpNext() {
  return (
    <section aria-labelledby="next-title">
      <Container className="pb-20 sm:pb-28">
        <div className="grid gap-4 border-t border-rule pt-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Kicker>Up next</Kicker>
          </div>
          <div className="lg:col-span-8">
            <h2 id="next-title" className="font-display text-[22px] leading-tight">
              VoiceGuard AI <span className="ml-2 text-[13px] font-sans text-ink-3">Planned · concept stage</span>
            </h2>
            <p className="mt-2 max-w-[38rem] text-[15.5px] leading-relaxed text-ink-2">
              An intended exploration of voice-agent evaluation and conversational reliability. There is no code, demo or
              result yet.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-night relative z-[1] bg-night text-night-fg">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker night>Contact</Kicker>
          </div>
          <div className="lg:col-span-8">
            <h2 id="contact-title" className="font-display text-[2.2rem] leading-[1.1] sm:text-[3rem]">
              If you’re hiring for backend, <span className="whitespace-nowrap">full-stack</span> or applied AI engineering, I’d like to hear from you.
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-10 inline-block font-display text-[1.45rem] break-all text-night-fg underline decoration-night-rule decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-brass sm:text-[2rem]"
            >
              {profile.email}
            </a>
            <p className="mt-4 text-[15.5px] text-night-muted">Email is the fastest way to reach me. I’m based in Los Angeles.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={profile.linkedin} external variant="night">
                <Icon.Linkedin width={15} height={15} /> LinkedIn
              </ButtonLink>
              <ButtonLink href={profile.github} external variant="night">
                <Icon.Github width={15} height={15} /> GitHub
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <ExperienceSection />
      <About />
      <Skills />
      <UpNext />
      <Contact />
    </>
  );
}
