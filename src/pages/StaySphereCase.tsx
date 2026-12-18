import { staysphere as p } from "../data/projects";
import { Callout, CaseBody, CaseHeader, CaseSection, Ledger, NextProject, Prose, useTitle } from "../components/Case";
import { Figure } from "../components/Figure";
import { ArrowLink, ButtonLink, Icon } from "../components/ui";

const TOC: [string, string][] = [
  ["overview", "Overview"],
  ["ai-pipeline", "AI pipeline"],
  ["decisions", "Design decisions"],
  ["evaluation", "Evaluation"],
  ["architecture", "Architecture"],
  ["screens", "Screens"],
  ["limitations", "Limitations"],
];

function ArchitectureDiagram() {
  const services = ["Passport sessions", "Mongoose models", "Cloudinary images", "Mapbox geocoding", "Google Gemini API"];
  const box = "border border-rule-strong bg-paper px-4 py-3";
  return (
    <figure>
      <div
        role="img"
        aria-label="Architecture: the React and TypeScript client sends JSON requests to an Express 5 API. The API uses Passport sessions and Mongoose models backed by MongoDB Atlas, Cloudinary for images, Mapbox for geocoding, and the Google Gemini API. The browser renders Mapbox maps."
        className="border border-rule bg-paper-2 p-4 sm:p-6"
      >
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1.15fr_auto_1.2fr] md:items-center">
          <div className="space-y-3">
            <div className={box}>
              <p className="font-display text-[18px]">React + TypeScript</p>
              <p className="text-[12.5px] text-ink-3">Vite, React Router</p>
            </div>
            <div className={box}>
              <p className="font-display text-[18px]">Mapbox GL</p>
              <p className="text-[12.5px] text-ink-3">maps in the browser</p>
            </div>
          </div>
          <div aria-hidden className="flex items-center justify-center gap-2 text-ink-3 md:flex-col">
            <span className="font-mono text-[10.5px]">JSON</span>
            <Icon.Arrow width={18} height={18} className="rotate-90 md:rotate-0" />
          </div>
          <div className="border border-ink bg-paper px-4 py-4">
            <p className="font-display text-[20px]">Express 5 API</p>
            <p className="mt-1 text-[13px] leading-snug text-ink-2">
              Joi validation, authorization middleware, rate limits; also serves the built client
            </p>
          </div>
          <div aria-hidden className="flex justify-center text-ink-3">
            <Icon.Arrow width={18} height={18} className="rotate-90 md:rotate-0" />
          </div>
          <div className="space-y-1.5">
            {services.map((s) => (
              <div key={s} className="border border-rule-strong bg-paper px-3 py-1.5 text-[13.5px]">
                {s}
              </div>
            ))}
            <div className="mt-2 border border-rule-strong bg-paper px-3 py-2">
              <p className="text-[14px] font-medium">MongoDB Atlas</p>
              <p className="text-[12.5px] text-ink-3">listings, reviews, users, sessions</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-[13.5px] text-ink-3">One repository, one production service.</figcaption>
    </figure>
  );
}

export default function StaySphereCase() {
  useTitle("StaySphere case study | Mantra Mehta");
  return (
    <article>
      <CaseHeader
        kicker="Case study · Full-stack · LLM integration"
        title={p.name}
        dek={`${p.tagline}.`}
        meta={[
          ["Type", "Individual project, deployed"],
          ["Built with", "React, TypeScript, Node.js, Express, MongoDB, Gemini API"],
          ["Evaluation", "26 unit tests, 15 live evaluation prompts"],
        ]}
        actions={
          <>
            <ButtonLink href={p.demo} external variant="primary">
              Open the live demo <Icon.External width={14} height={14} />
            </ButtonLink>
            <ArrowLink href={p.repo} external className="text-[15px]">
              Source
            </ArrowLink>
          </>
        }
        note={p.demoNote}
      >
        <div className="bg-[#e7dfd0] p-3 sm:p-8">
          <Figure shot={p.cover} label="Fig. 1" priority mat={false} className="mx-auto max-w-[48rem]" />
        </div>
      </CaseHeader>

      <CaseBody toc={TOC}>
        <CaseSection id="overview" n={1} title="An accommodation marketplace where the AI can’t go rogue">
          <div className="grid gap-10 xl:grid-cols-[1.5fr_1fr]">
            <Prose>
              <p>{p.summary}</p>
              <p>
                Around the AI concierge is a complete product: authentication and persistent sessions, listing creation
                with image uploads, owner-only editing, reviews, automatic geocoding with interactive maps, search with
                11 category filters, and a responsive React UI, all deployed as one production service.
              </p>
            </Prose>
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">How it evolved</p>
              <ol className="mt-3 border-b border-rule">
                {p.evolution.map(([v, text]) => (
                  <li key={v} className="grid grid-cols-[2.5rem_1fr] border-t border-rule py-3">
                    <span className="font-display text-[18px] text-bronze">{v}</span>
                    <span className="text-[15px] leading-relaxed text-ink-2">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </CaseSection>

        <CaseSection id="ai-pipeline" n={2} title="The AI understands the request. The backend controls the search.">
          <ol className="grid gap-px border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-3">
            {p.pipeline.map((step, i) => (
              <li key={step.title} className="bg-paper p-5">
                <div className="flex items-baseline justify-between">
                  <span className="tnum text-[12px] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[12px] text-ink-3">{step.tag}</span>
                </div>
                <p className="mt-2 font-display text-[20px]">{step.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{step.body}</p>
              </li>
            ))}
          </ol>
          <figure className="mt-10">
            <figcaption className="mb-2 font-mono text-[12px] text-ink-3">
              POST /api/ai/recommendations · one item from a response
            </figcaption>
            <pre className="overflow-x-auto border border-rule bg-paper-2 p-5 font-mono text-[12.5px] leading-[1.7] text-ink-2">
              {`{
  "listing": { "title": "Himalayan Retreat in Manali", "price": 135,
               "location": "Manali", "country": "India", "category": "mountains" },
  "score": 3,
  "reasons": [
    "Located in Manali, India",
    "Matches your mountains preference",
    "$135/night, within your $200 budget"
  ]
}`}
            </pre>
          </figure>
        </CaseSection>

        <CaseSection id="decisions" n={3} title="Guardrails built into the architecture, not the prompt">
          <Ledger termWidth="15rem" rows={p.decisions.map((d) => [d.title, d.body])} />
        </CaseSection>

        <CaseSection id="evaluation" n={4} title="Measured, not guessed">
          <dl className="grid grid-cols-2 gap-x-8 xl:grid-cols-4">
            {p.highlights.map((h) => (
              <div key={h.label} className="border-t border-ink py-4">
                <dt className="text-[14px] text-ink-2">{h.label}</dt>
                <dd className="tnum mt-2 font-display text-[40px] leading-none">{h.value}</dd>
                <dd className="mt-2 text-[13px] text-ink-3">{h.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid gap-10 xl:grid-cols-[1.4fr_1fr]">
            <table className="w-full text-left text-[15px]">
              <caption className="pb-2 text-left font-mono text-[12px] text-ink-3">
                Live evaluation · scripts/evaluateAiSearch.js
              </caption>
              <tbody className="border-t border-ink">
                {p.evalRows.map(([k, v]) => (
                  <tr key={k} className="border-b border-rule">
                    <th scope="row" className="py-3.5 pr-4 align-top font-normal text-ink-2">
                      {k}
                    </th>
                    <td className="tnum py-3.5 text-right align-top whitespace-nowrap text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Prose className="text-[16px]">
              <p>
                <strong className="font-medium text-ink">26 unit tests</strong> use Node’s built-in test runner and a
                mocked <code className="font-mono text-[13px]">fetch</code>. They cover prompt validation, AI-output
                validation (non-JSON text, invented categories, negative prices, injected query operators), provider
                failures and timeouts, and the filter, scoring and ranking logic.
              </p>
              <p>
                <strong className="font-medium text-ink">The live evaluation</strong> sends 15 prompts to the real model
                and database: budget, location, category, combined, impossible, unsupported, off-topic and
                prompt-injection cases.
              </p>
              <Callout>{p.evalNote}</Callout>
            </Prose>
          </div>
        </CaseSection>

        <CaseSection id="architecture" n={5} title="One repository, one production service">
          <ArchitectureDiagram />
          <div className="mt-10">
            <Ledger termWidth="15rem" rows={p.engineering.map(([t, b]) => [t, b])} />
          </div>
        </CaseSection>

        <CaseSection id="screens" n={6} title="The product">
          <div className="grid gap-8">
            <Figure shot={p.shots[0]} label="Fig. 2" />
            <Figure shot={p.shots[1]} label="Fig. 3" />
            <div className="grid items-start gap-8 sm:grid-cols-[1.9fr_1fr]">
              <Figure shot={p.shots[2]} label="Fig. 4" />
              <Figure shot={p.shots[3]} label="Fig. 5" className="mx-auto w-full max-w-[260px] sm:max-w-none" />
            </div>
          </div>
        </CaseSection>

        <CaseSection id="limitations" n={7} title="What it doesn’t do yet">
          <ul className="max-w-[44rem] border-b border-rule">
            {p.limitations.map((l) => (
              <li key={l} className="border-t border-rule py-4 text-[16px] leading-relaxed text-ink-2">
                {l}
              </li>
            ))}
          </ul>
        </CaseSection>
      </CaseBody>

      <NextProject to="/projects/genomic-ml" label="Next case study" title="Genomic ML Research" />
    </article>
  );
}
