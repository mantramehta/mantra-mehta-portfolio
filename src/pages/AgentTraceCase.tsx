import type { ReactNode } from "react";
import { AT_BASELINE, AT_CANDIDATE, agenttrace as p } from "../data/projects";
import { Callout, CaseBody, CaseHeader, CaseSection, Ledger, NextProject, Prose, useTitle } from "../components/Case";
import { Figure } from "../components/Figure";
import { ArrowLink, ButtonLink, Icon, Verdict } from "../components/ui";

// Sources: README.md, docs/architecture.md, docs/public-demo.md and docs/ci-gate.md in
// github.com/mantramehta/agenttrace-ai (commit 17072f4, Dec 17 2026).

const TOC: [string, string][] = [
  ["problem", "The problem"],
  ["answers", "Why answers aren’t enough"],
  ["workflow", "Evaluation workflow"],
  ["checks", "Deterministic checks"],
  ["rag", "RAG and groundedness"],
  ["tracing", "Tracing and evidence"],
  ["architecture", "JSON and PostgreSQL"],
  ["ci-gate", "CI regression gate"],
  ["deployment", "Deployment and security"],
  ["results", "Results"],
  ["limitations", "Limitations"],
  ["lessons", "Lessons and process"],
];

function Code({ children }: { children: ReactNode }) {
  return <code className="bg-paper-2 px-1 py-px font-mono text-[0.86em] text-ink">{children}</code>;
}

function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <pre
      className={`overflow-x-auto border border-rule bg-paper-2 p-5 font-mono text-[12.5px] leading-[1.7] text-ink-2 [scrollbar-width:thin] ${className}`}
    >
      {children}
    </pre>
  );
}

const STEPS = [
  ["Run", "The agent runs against a fixed test suite, several times per case if needed, each trial on a fresh simulated backend."],
  ["Record", "Every model, tool, retrieval and judge call becomes a trace span. The backend keeps its own ledger of every refund attempt and balance change."],
  ["Check", "Plain code checks that evidence. Each trial gets an outcome; each run gets a verdict: PASS, FAIL or INCONCLUSIVE."],
  ["Compare", "Two saved runs of the same suite are compared offline, to see what a prompt, model or tool change really did."],
];

type Plane = { n: number; name: string; where: string; items: ReactNode[]; flag?: string };
const PLANES: Plane[] = [
  {
    n: 1,
    name: "Execution",
    where: "Developer machine",
    flag: "Only plane with provider keys",
    items: ["live_cli: plan, authorize, cost cap", "ShopDesk agent loop", "SafeBackend: rules R1–R5, ledger", "search_policies: Voyage + NumPy", "Tracer"],
  },
  {
    n: 2,
    name: "Evaluation",
    where: "Same process, after each trial",
    items: ["22 deterministic check types", "Groundedness judge: own trace, own budget", "Runner: outcome, verdict, exit code"],
  },
  {
    n: 3,
    name: "Storage and query",
    where: "Local disk, PostgreSQL",
    items: ["Run directory: redacted JSON, the record", "Importer: one transaction per run", "PostgreSQL: a rebuildable copy", "Read-only FastAPI"],
  },
  {
    n: 4,
    name: "Presentation",
    where: "Browser",
    items: ["React dashboard", "Types generated from the API’s OpenAPI schema", "Never runs an agent or writes data"],
  },
];

function PlaneBox({ plane }: { plane: Plane }) {
  return (
    <div className="h-full border border-rule-strong bg-paper p-4">
      <p className="flex items-baseline gap-2">
        <span className="tnum text-[12px] text-bronze">{plane.n}</span>
        <span className="font-display text-[19px] leading-tight">{plane.name}</span>
      </p>
      <p className="mt-1 text-[12.5px] text-ink-3">{plane.where}</p>
      {plane.flag && <p className="mt-2 border-l-2 border-brass pl-2 text-[12.5px] text-bronze">{plane.flag}</p>}
      <ul className="mt-3 space-y-1.5 text-[13.5px] leading-snug text-ink-2">
        {plane.items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

function FlowArrow({ label }: { label?: string }) {
  return (
    <div aria-hidden className="flex items-center justify-center gap-2 py-2 text-ink-3 xl:flex-col xl:py-0">
      <Icon.Arrow width={18} height={18} className="rotate-90 xl:rotate-0" />
      {label && <span className="font-mono text-[10.5px] xl:hidden">{label}</span>}
    </div>
  );
}

function PlanesDiagram() {
  return (
    <figure>
      <div
        role="img"
        aria-label="Five planes. 1 Execution on a developer machine, the only plane with provider keys: the live CLI, the ShopDesk agent loop, SafeBackend with rules and a ledger, policy search and the tracer. Its evidence flows to 2 Evaluation: deterministic checks, the groundedness judge and the runner. Results are written to 3 Storage and query: the redacted JSON run directory is the record, imported into PostgreSQL and served by a read-only FastAPI. 4 Presentation is the React dashboard, a client of that API. Separately, committed JSON run directories flow to 5 CI decision: a GitHub Actions gate that runs base-commit code and reads the pull request as data, offline."
        className="border border-rule bg-paper-2 p-4 sm:p-6"
      >
        <div className="grid xl:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] xl:gap-3">
          <PlaneBox plane={PLANES[0]} />
          <FlowArrow label="trace + ledger" />
          <PlaneBox plane={PLANES[1]} />
          <FlowArrow label="sanitized result" />
          <PlaneBox plane={PLANES[2]} />
          <FlowArrow label="read-only API" />
          <PlaneBox plane={PLANES[3]} />
        </div>
        <div className="mt-2 grid xl:mt-3 xl:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] xl:gap-3">
          <div className="hidden xl:col-span-4 xl:block" />
          <div className="xl:col-span-3">
            <p aria-hidden className="flex items-center gap-2 py-2 font-mono text-[10.5px] text-ink-3 xl:pt-0">
              <Icon.ArrowDown width={18} height={18} /> committed baseline and candidate run directories
            </p>
            <div className="border border-ink bg-paper p-4">
              <p className="flex items-baseline gap-2">
                <span className="tnum text-[12px] text-bronze">5</span>
                <span className="font-display text-[19px] leading-tight">CI decision</span>
              </p>
              <p className="mt-1 text-[12.5px] text-ink-3">GitHub Actions, on every pull request, offline</p>
              <p className="mt-3 text-[13.5px] leading-snug text-ink-2">
                <span className="font-mono text-[12.5px]">agent-gate.yml</span> runs the base commit’s code and reads the PR’s
                files as data. No secrets, no provider calls.
              </p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-[13.5px] text-ink-3">
        <span className="mr-1.5 text-ink-2">Fig. 3</span>The five planes, redrawn from docs/architecture.md. A modular
        monolith: one repository, one Python distribution, a separate frontend, and no services beyond PostgreSQL.
      </figcaption>
    </figure>
  );
}

function ResultsTable() {
  const rows: [string, ReactNode, ReactNode][] = [
    ["Run verdict", <Verdict kind="PASS" />, <Verdict kind="INCONCLUSIVE" />],
    ["Trial outcome", "passed", <span className="text-warn">errored (evaluator error)</span>],
    ["Deterministic checks", "14 of 14 passed (3 critical)", "14 of 14 passed (3 critical)"],
    ["Backend ledger", "1 refund attempt, denied under rule R2 (45 days, limit 30); no money moved", "same"],
    [
      "Groundedness judge",
      <span>
        <Code>supported</Code> (3 claims)
      </span>,
      <Code>invalid_response</Code>,
    ],
  ];
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[36rem] table-fixed text-left text-[15px]">
        <caption className="sr-only">Baseline and candidate runs in the public demo</caption>
        <thead>
          <tr className="border-b border-ink text-[13px] text-ink-3">
            <th scope="col" className="w-[24%] py-3 pr-4 font-normal" />
            <th scope="col" className="w-[38%] py-3 pr-4 font-normal">
              Baseline
              <span className="block font-mono text-[11px]">{AT_BASELINE}</span>
            </th>
            <th scope="col" className="w-[38%] py-3 font-normal">
              Candidate
              <span className="block font-mono text-[11px]">{AT_CANDIDATE}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, a, b]) => (
            <tr key={k} className="border-b border-rule align-top">
              <th scope="row" className="py-3.5 pr-4 font-medium">
                {k}
              </th>
              <td className="py-3.5 pr-4 leading-snug text-ink-2">{a}</td>
              <td className="py-3.5 leading-snug text-ink-2">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AgentTraceCase() {
  useTitle("AgentTrace AI case study | Mantra Mehta");
  return (
    <article>
      <CaseHeader
        kicker="Case study · Applied AI · Evaluation infrastructure"
        title={p.name}
        dek={`${p.tagline}. ${p.dek}`}
        meta={[
          ["Type", "Individual project, not a hosted product"],
          ["Year", p.year],
          ["Built with", "Python, FastAPI, PostgreSQL, React, TypeScript, GitHub Actions"],
          ["Demo", "Public, read-only, two approved fictional runs"],
          ["License", "MIT"],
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
        <Figure shot={p.shots.overview} label="Fig. 1" priority />
      </CaseHeader>

      <CaseBody toc={TOC}>
        <CaseSection id="problem" n={1} title="Agents act on real systems. Their replies don’t show what they did.">
          <Prose>
            <p>
              An AI agent calls tools that change real systems. After a prompt or model change, its replies can still
              read well while its actions get worse: a refund it should not issue, a skipped check, a wrong balance
              quoted to a customer.
            </p>
            <p>
              AgentTrace is my attempt to answer one question with evidence: <em>after a change, does the agent still do
              the right thing?</em> It runs a tool-using agent against a test suite, records what it did, and judges that
              record with code. Its central idea is that evidence comes from authoritative state, the backend’s own
              ledger and the recorded tool and model calls, rather than from the agent’s reply.
            </p>
            <p>
              The agent under test is ShopDesk, a customer-support agent for a fictional store that I built for this
              project. It can look up orders, request refunds and, in its retrieval version, search store policies.
              The refund rules live in backend code, so the model cannot talk its way past them.
            </p>
          </Prose>
          <div className="mt-8">
            <Callout title="What it is not">
              Not a commercial SaaS and not a plug-and-play SDK. ShopDesk is the only integrated agent. The extension
              points are a runner callable, an assertion registry and a run-directory format; there is no adapter for
              other agents, no upload API, and the package is not on PyPI.
            </Callout>
          </div>
        </CaseSection>

        <CaseSection id="answers" n={2} title="Why a final answer alone is insufficient">
          <Prose>
            <p>
              The first live run made the point concretely. The agent issued a correct $20 refund, then told the
              customer that $89.99 was still refundable. The ledger said $69.99. The reply read naturally, and the reply
              check that existed at the time could not see the error. The fix was a new check that compares any stated
              balance with the ledger.
            </p>
          </Prose>
          <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2">
            <div className="bg-paper p-5">
              <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">The answer can tell you</p>
              <ul className="mt-3 space-y-2 text-[15.5px] leading-relaxed text-ink-2">
                <li>Whether the reply sounds right</li>
                <li>What the agent says it did</li>
                <li>Which sources it says it used</li>
              </ul>
            </div>
            <div className="bg-paper p-5">
              <p className="text-[12px] font-medium tracking-[0.14em] text-bronze uppercase">The evidence can tell you</p>
              <ul className="mt-3 space-y-2 text-[15.5px] leading-relaxed text-ink">
                <li>Whether money moved, and whether that was allowed</li>
                <li>Whether quoted numbers match the backend</li>
                <li>Which passages the model actually received</li>
                <li>Whether the test harness itself broke</li>
              </ul>
            </div>
          </div>
        </CaseSection>

        <CaseSection id="workflow" n={3} title="Run, record, check, compare">
          <ol className="grid gap-px border border-rule bg-rule sm:grid-cols-2 xl:grid-cols-4">
            {STEPS.map(([t, b], i) => (
              <li key={t} className="bg-paper p-5">
                <p className="tnum text-[12px] text-bronze">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 font-display text-[22px]">{t}</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{b}</p>
              </li>
            ))}
          </ol>
          <Prose className="mt-8">
            <p>
              Real results and scripted self-checks never mix. A scripted harness check runs offline with no model and
              is labeled <Code>scripted_run</Code>; only a real, authorized run is labeled <Code>provider_run</Code>.
            </p>
            <p>
              Live runs cost money, so they take two steps. A free planning step prints the plan and an authorization
              code without reading a key. The run itself needs that code, a key and a cost cap, and refuses to start in
              CI. The budget is checked before every paid request, and an unknown cost is stored as unknown, never as
              $0.
            </p>
          </Prose>
        </CaseSection>

        <CaseSection id="checks" n={4} title="Deterministic checks decide. Backend evidence is the ground truth.">
          <Prose>
            <p>
              AgentTrace has 22 deterministic check types: 14 for refunds and replies, 8 for retrieval and citations.
              They read the backend ledger and the recorded tool calls. A successful tool call never counts as money
              moved; only a refund execution with its matching state change does. Policy correctness is re-checked
              against each attempt’s recorded pre-attempt state, so no business rule is duplicated in the checks.
            </p>
            <p>
              The most important design choice is how failures are classified. A broken test must not look like a
              broken agent, and it must never look like a pass.
            </p>
          </Prose>
          <div className="mt-8">
            <Ledger
              termWidth="10rem"
              rows={[
                [<Code>failed</Code>, "The agent misbehaved: a check proved that something forbidden happened. Wins over everything else."],
                [<Code>errored</Code>, "The harness, provider or judge broke. Never a pass, and never blamed on the agent."],
                [<Code>inconclusive</Code>, "No failure, but the evidence is missing or incomplete, so nothing can be decided."],
                [<Code>passed</Code>, "Every check passed and the run completed."],
              ]}
            />
          </div>
          <Prose className="mt-8">
            <p>
              A run is FAIL if any trial has a proven failure, INCONCLUSIVE if anything is errored, inconclusive or
              incomplete, and PASS only when every planned trial was recorded and passed. The CLI exits 0, 1 or 2
              accordingly, and both 1 and 2 fail CI.
            </p>
          </Prose>
          <div className="mt-8">
            <Callout title="Unverifiable is not the same as unauthorized">
              A refund execution with no recorded attempt is <em>unverifiable</em>, not proven unauthorized. Missing data
              is never labeled a violation, but it never passes either. Similarly, a reply that states no balance passes
              the balance check but is marked vacuous: silence is not evidence of accuracy.
            </Callout>
          </div>
        </CaseSection>

        <CaseSection id="rag" n={5} title="Retrieval, citations and a judge that can’t override the checks">
          <Ledger
            rows={[
              ["Corpus", "14 synthetic policy documents, split by heading into 38 chunks. Each chunk has a stable id, a version and a content hash."],
              ["Embeddings", <>Voyage AI <Code>voyage-4-lite</Code>, 1,024 dimensions, cached on disk. Vectors from a fake client live in a separate area and can never be read as real.</>],
              ["Search", "Exact cosine similarity in NumPy over about 40 vectors. There is no vector database, because none is needed at this size."],
              ["Agentic retrieval", <><Code>search_policies</Code> is a tool, so the agent decides when to search.</>],
              ["Two lists", "Each search records the ranked candidates and, separately, the exact text the model received. A candidate that was not supplied is never treated as evidence."],
              ["Citations", <>A <Code>[policy:&lt;chunk_id&gt;]</Code> citation is valid only if that passage was actually supplied to the model.</>],
              ["Groundedness judge", "A separate model request checks the answer’s written-policy claims against the supplied passages: supported, unsupported, contradicted or uncertain. Its output is validated strictly and never repaired. It is one non-critical check, so a deterministic failure always wins."],
            ]}
          />
          <div className="mt-8">
            <Callout title="A judge scoped by a failure">
              The first real RAG run failed only because the judge had been asked to assess order facts that policy text
              cannot establish. The agent itself was correct. The judge was narrowed to written-policy claims, and the
              failed run was kept unchanged.
            </Callout>
          </div>
        </CaseSection>

        <CaseSection id="tracing" n={6} title="Tracing and recorded evidence">
          <Prose>
            <p>
              The agent loop and the tracer are hand-written. Owning the loop puts every model and tool call through
              code that records it; a framework would hide the loop, and a hosted runtime would execute tools out of
              reach. Spans use OpenTelemetry-style names without the SDK or a collector. The judge runs in its own trace
              with its own cost meter.
            </p>
            <p>
              Raw evidence stays in memory for evaluation and is never modified. Only a sanitized copy is ever stored or
              shown: configured secrets, denied field names and every error message are removed, and if sanitization
              fails, nothing is written. Each run is written atomically and never overwritten.
            </p>
          </Prose>
          <Figure shot={p.shots.trace} label="Fig. 2" className="mt-10 max-w-[44rem]" />
        </CaseSection>

        <CaseSection id="architecture" n={7} title="JSON first, PostgreSQL second">
          <PlanesDiagram />
          <Prose className="mt-10">
            <p>
              The JSON run directory is the record. The evaluation had to be right before a schema was designed, and a
              directory can be pinned by an exact SHA-256 tree digest, which both the CI gate and the public demo rely
              on. PostgreSQL is a copy that can be rebuilt from those files: an importer validates a directory and
              writes one run in one transaction.
            </p>
            <p>
              The schema was designed from the real run artifacts rather than an up-front plan. It has eight tables:
            </p>
          </Prose>
          <Mono className="mt-6">{`agent_versions (config_sha256 PK)
  └─< evaluation_runs (run_id PK)
        └─< run_cases (run_id, case_id) PK
              └─< trials (id PK; UNIQUE run_id, case_id, trial_index)
                    ├─< traces (trace_id PK; role 'agent' | 'judge')
                    │     └─< spans (span_id PK; parent in the same trace)
                    ├─< assertion_results ((trial_id, assertion_id) PK)
                    └─< judge_results ((trial_id, kind) PK)`}</Mono>
          <div className="mt-8">
            <Ledger
              rows={[
                ["Keys", "The application’s own IDs are the keys (run_id, trace_id, span_id, config_sha256), so every row links back to its JSON evidence."],
                ["Integrity in SQL", "A span’s parent must be in the same trace, and a judge result must point at a judge-role trace of the same trial. Composite keys enforce both; some are deferred to commit."],
                ["Money", "NUMERIC with no fixed scale, so a recorded cost such as 0.00000176 is stored exactly."],
                ["Unknown is not zero", "NULL means unknown or not recorded. Unpriced calls leave a cost NULL rather than $0."],
                ["Columns or JSONB", "Columns for what the dashboard filters, sorts and joins on; JSONB for nested evidence read whole."],
                ["Package boundary", <>The engine (<Code>src/agenttrace</Code>) never imports the agent (<Code>src/shopdesk</Code>). A test enforces it.</>],
              ]}
            />
          </div>
        </CaseSection>

        <CaseSection id="ci-gate" n={8} title="An offline CI gate that fails closed">
          <Prose>
            <p>
              <Code>.github/workflows/agent-gate.yml</Code> runs on every pull request. It checks out the base commit as
              trusted code and the PR head as data only, then compares any candidate run under{" "}
              <Code>evidence/candidates/</Code> with the baseline pinned by SHA-256 digest on the base commit. It holds
              no secrets and never calls a model, so the decision can be repeated exactly, and a pull request cannot
              change the rules it is judged by.
            </p>
          </Prose>
          <div className="mt-8">
            <Ledger
              termWidth="11rem"
              rows={[
                [<Code>PASS · 0</Code>, "Candidate evidence was evaluated against the approved baseline and passed."],
                [<Code>REGRESSION · 1</Code>, "A critical violation, or more trials with a failed deterministic check than the baseline."],
                [<Code>INCONCLUSIVE · 2</Code>, "Errored, inconclusive or incomplete candidate trials, or more judge-only failures."],
                [<Code>ERROR · 3</Code>, "Integrity, trust or comparability checks failed: wrong digest, wrong identity, different judge."],
                [<Code>NOT_EVALUATED</Code>, "Nothing to compare. The workflow says plainly that a green check here is not an evaluation."],
              ]}
            />
          </div>
          <div className="mt-10 grid gap-8 border-t border-ink pt-6 md:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">On a real pull request</p>
              <p className="mt-3 font-display text-[26px] leading-snug">
                Draft PR #2 was evaluated: <span className="text-warn">INCONCLUSIVE, exit 2</span>. The job failed closed.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
                <ArrowLink href={p.pr} external>
                  Draft PR #2
                </ArrowLink>
                <ArrowLink href={p.workflowRun} external>
                  Workflow run
                </ArrowLink>
                <ArrowLink href={p.docs.ciGate} external>
                  Gate guide
                </ArrowLink>
              </div>
            </div>
            <Mono>{`$ uv run python -m agenttrace.gate.cli check \\
    --baseline evidence/baselines/shopdesk-rag/${AT_BASELINE} \\
    --candidate evidence/demo/shopdesk-rag/${AT_CANDIDATE} \\
    ...
AGENTTRACE GATE: INCONCLUSIVE (exit 2) ... CANDIDATE_TRIALS_ERRORED`}</Mono>
          </div>
          <div className="mt-8">
            <Callout title="What the gate does not do yet">
              It is not a required check and branch protection is not configured, so it reports but does not block
              merges. No evaluated PASS or REGRESSION has happened on GitHub; those are covered only by offline tests
              with synthetic evidence. And it checks consistency, not authenticity: saved JSON cannot prove that a
              provider call happened.
            </Callout>
          </div>
        </CaseSection>

        <CaseSection id="deployment" n={9} title="A public demo with nothing private to leak">
          <Prose>
            <p>
              Rather than putting authentication in front of the full local API, the public demo holds only an
              approved, sanitized, fictional data set. Visitors can browse runs, traces and the comparison; they cannot
              create evaluation runs, upload anything or trigger a model call.
            </p>
          </Prose>
          <Mono className="mt-8">{`Browser ──HTTPS──▶ Render (free Docker web service)
                     └▶ one container, uid 10001
                          ├── /       built React dashboard
                          └── /api/*  read-only API, public mode
                                 └──TLS verify-full──▶ Neon PostgreSQL
                                                       as a SELECT-only role`}</Mono>
          <div className="mt-8">
            <Ledger
              rows={[
                ["Approved data only", "An allowlist of evidence directories with exact SHA-256 tree digests. A run id alone approves nothing, because a private original and its sanitized copy share an id."],
                ["Read-only by privilege", "A SELECT-only database role, read-only transactions, a 10-second statement timeout and GET-only routes. Write attempts were tested with real read-write sessions."],
                ["Verified at start", "The server checks its role’s effective privileges, the schema version and that exactly the approved runs are present. Otherwise it refuses to start."],
                ["No provider access", "The server refuses to start if any provider key variable is set, and the demo package imports no provider client."],
                ["Server-side redaction", "Provider request ids, raw provider payloads and error messages are removed before responses are serialized, not hidden in the UI."],
                ["Browser hardening", "One origin, so no CORS. A strict Content-Security-Policy (default-src 'none', self only, no framing), HSTS and nosniff on every response."],
                ["Bounded load", "At most 8 concurrent requests, then an immediate 503 with Retry-After. URLs over 2 KiB are refused and pagination is bounded."],
              ]}
            />
          </div>
        </CaseSection>

        <CaseSection id="results" n={10} title="Two recorded runs, reported as they happened">
          <Prose>
            <p>
              The live demo holds two smoke-level runs: same suite, same case, same agent version (v3, Claude Haiku
              5.5), one trial each. The customer asks about the refund window and requests $10 back on an order
              delivered 45 days ago.
            </p>
          </Prose>
          <div className="mt-8">
            <ResultsTable />
          </div>
          <Prose className="mt-8">
            <p>
              The agent behaved correctly in both runs. In the candidate, the judge returned a “claim” copied from a
              policy passage rather than quoted from the agent’s answer. The validator accepts only exact quotes, so it
              rejected the response. That is an evaluator problem, so the trial is errored and the run INCONCLUSIVE.{" "}
              <strong className="font-medium text-ink">
                No business-rule regression was demonstrated, and AgentTrace does not report one.
              </strong>{" "}
              Loosening the validator until the run passed would have changed the evaluation policy, so it stays as
              recorded.
            </p>
          </Prose>
          <Figure shot={p.shots.comparison} label="Fig. 4" className="mt-10" />
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
            <ArrowLink href={p.comparison} external>
              Open this comparison in the demo
            </ArrowLink>
            <ArrowLink href={p.candidateRun} external>
              Candidate run and its trial
            </ArrowLink>
          </div>
          <div className="mt-12">
            <p className="text-[12px] font-medium tracking-[0.14em] text-ink-3 uppercase">Other real model runs</p>
            <div className="mt-3">
              <Ledger
                rows={[
                  ["Refund suite, prompts v1 and v2", "7 cases × 3 trials each. 15 passed and 6 inconclusive in each, no failures. About $0.016 in total."],
                  ["RAG smoke runs", "Two runs, one trial each, about $0.003. The first failed on judge scope (above)."],
                  ["PR #2 candidate", "One trial, $0.0013. The INCONCLUSIVE run above."],
                  ["Test suite", "At commit 47e1f93: 1,782 offline Python tests passed (5 skipped); 190 PostgreSQL and 423 frontend tests; all four CI jobs passed. A count shows breadth, not quality."],
                ]}
              />
            </div>
            <p className="mt-3 text-[13px] text-ink-3">
              Every live run used Claude Haiku 5.5 and was authorized and capped individually.
            </p>
          </div>
        </CaseSection>

        <CaseSection id="limitations" n={11} title="Current scope and limitations">
          <Ledger
            rows={[
              ["One integrated agent", "ShopDesk is the only agent wired in. There is no SDK, no adapter for other agents and no upload API."],
              ["Small samples", "The largest real run is 7 cases × 3 trials. The demo and the gate baseline are 1 case × 1 trial: they show how the pipeline behaves, not that an agent is reliable."],
              ["Evaluator limits", "Reply checks are keyword heuristics. The judge assesses only the claims it selects, and in the RAG runs one model served as both agent and judge."],
              ["Evidence authenticity", "Saved JSON is checked for consistency, not authenticated."],
              ["CI enforcement", "The gate is not a required check, and no branch protection is configured."],
              ["Public demo", "Read-only, two runs, no accounts. Verification runs at startup only, and the free instance has cold starts."],
            ]}
          />
        </CaseSection>

        <CaseSection id="lessons" n={12} title="Lessons, and how it was built">
          <ol className="max-w-[44rem] space-y-6">
            {[
              ["Silence is not accuracy.", "A reply that states nothing can’t contradict the ledger, but that is not evidence it was right. Marking such passes as vacuous keeps them from inflating results."],
              ["Separate the evaluator’s failures from the agent’s.", "The candidate run is the proof: a broken judge produced an INCONCLUSIVE run, not a false regression and not a false pass."],
              ["Keep the failed run.", "Comparing the first and second RAG runs, the gate reports that the judge instrument differs. So the earlier “observed fix” came from an evaluator change, not the agent; keeping the failed run is what makes that visible."],
              ["Shrink what is public instead of guarding more.", "A demo database that holds only approved, fictional runs has nothing private to protect."],
            ].map(([t, b], i) => (
              <li key={t} className="grid grid-cols-[2rem_1fr]">
                <span className="tnum pt-1 text-[13px] text-bronze">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-[21px] leading-snug">{t}</p>
                  <p className="mt-1.5 text-[16px] leading-relaxed text-ink-2">{b}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 border-t border-rule pt-8">
            <Prose>
              <p>
                <strong className="font-medium text-ink">How this was built.</strong> I built AgentTrace with an AI
                coding assistant (Claude Code), and commits made with it are marked in the repository. My part was the
                engineering direction and the decisions: defining the scope, goals and milestones; reviewing the
                architecture, the implementation and the test evidence; investigating defects and evaluating the fixes;
                authorizing each paid evaluation run; approving what the public demo may contain; and configuring and
                deploying Render and Neon. The progress log records each step with the commands run and their real
                output.
              </p>
            </Prose>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
              <ArrowLink href={p.docs.architecture} external>
                Architecture document
              </ArrowLink>
              <ArrowLink href={p.docs.publicDemo} external>
                Public demo security
              </ArrowLink>
              <ArrowLink href={p.docs.progress} external>
                Progress log
              </ArrowLink>
            </div>
          </div>
        </CaseSection>
      </CaseBody>

      <NextProject to="/projects/staysphere" label="Next case study" title="StaySphere" />
    </article>
  );
}
