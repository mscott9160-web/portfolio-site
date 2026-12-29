import Link from "next/link";
import HeroPipelineLazy from "./HeroPipelineLazy";

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#top">
          Myles Scott
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="mailto:mscott9160@outlook.com">
          Let&apos;s talk <span>↗</span>
        </a>
      </nav>
      <section className="hero shell" id="top">
        <div className="hero-copy reveal">
          <h1>
            I build AI systems for
            <br />
            <em>money</em> that has to be right.
          </h1>
          <p className="lede">
            Myles Scott — backend engineer working on financial infrastructure and applied AI. I
            lead backend development on the platform that replaced my employer&apos;s legacy batch
            accounting with real-time, event-driven services, and established API standards as its
            first API engineer.
          </p>
          <p className="lede">
            I&apos;m interested in what happens when AI moves from experimentation into systems
            where accuracy, security, and accountability actually matter.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <span>↓</span>
            </a>
            <a className="text-link" href="/Myles_Scott_Resume.pdf" download>
              Download resume <span>↓</span>
            </a>
          </div>
        </div>
        <figure
          className="hero-art reveal-delay"
          aria-label="A general ledger posting in which the debits equal the credits"
        >
          <div className="ledger">
            <div className="ledger-head">
              <span>General ledger</span>
              <span>posting 48213</span>
            </div>
            <div className="ledger-body">
              <span className="lg-col" />
              <span className="lg-col" />
              <span className="lg-col lg-dr">Debit</span>
              <span className="lg-col lg-cr">Credit</span>

              <span className="lg-acct">1010</span>
              <span className="lg-desc">Cash and equivalents</span>
              <span className="lg-dr">412,900.00</span>
              <span className="lg-cr" />

              <span className="lg-acct">2400</span>
              <span className="lg-desc">Settlement payable</span>
              <span className="lg-dr" />
              <span className="lg-cr">412,900.00</span>

              <span className="lg-acct">6120</span>
              <span className="lg-desc">Interchange expense</span>
              <span className="lg-dr">1,847.33</span>
              <span className="lg-cr" />

              <span className="lg-acct">1010</span>
              <span className="lg-desc">Cash and equivalents</span>
              <span className="lg-dr" />
              <span className="lg-cr">1,847.33</span>
            </div>
            <div className="ledger-total">
              <span className="lg-desc">Totals</span>
              <span className="lg-dr">414,747.33</span>
              <span className="lg-cr">414,747.33</span>
            </div>
            <figcaption className="ledger-balance">Debits equal credits</figcaption>
          </div>
        </figure>
      </section>
      <div className="signal-bar">
        <div className="shell signal-inner">
          <span>Currently focused on</span>
          <strong>Real-time ledger systems and AI in regulated environments</strong>
          <span className="signal-mark">✳</span>
        </div>
      </div>
      <section className="work-section shell" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>
            Systems where the
            <br />
            <em>hard part wasn&apos;t the interface.</em>
          </h2>
          <p>Each one is public — the code is linked.</p>
        </div>
        <input
          type="radio"
          name="pf"
          id="pf-all"
          className="pf-input"
          defaultChecked
          aria-label="Show everything"
        />
        <input
          type="radio"
          name="pf"
          id="pf-money"
          className="pf-input"
          aria-label="Show money and ledger work"
        />
        <input
          type="radio"
          name="pf"
          id="pf-ai"
          className="pf-input"
          aria-label="Show applied AI work"
        />
        <input
          type="radio"
          name="pf"
          id="pf-product"
          className="pf-input"
          aria-label="Show product work"
        />
        <div className="work-filter">
          <label htmlFor="pf-all">Everything</label>
          <label htmlFor="pf-money">Money and ledgers</label>
          <label htmlFor="pf-ai">Applied AI</label>
          <label htmlFor="pf-product">Product</label>
        </div>
        <div className="project-grid">
          <article className="project-card project-blue" data-tags="ai money">
            <div className="project-top">
              <span>01 / AI Infrastructure</span>
              <span>↗</span>
            </div>
            <div>
              <h3>
                Knowing what each AI request <em>actually cost.</em>
              </h3>
              <p>
                Teams adopting LLMs usually discover their spend after the invoice arrives. Arbiter
                sits in front of inference: it classifies each request, picks a model tier, checks
                whether the answer is already cached, and writes an auditable per-request ledger
                entry.
              </p>
              <p>Java 21 · Spring Boot · FastAPI · PostgreSQL · Redis</p>
              <Link href="/work/arbiter">
                Read more <span>↗</span>
              </Link>{" "}
              <a href="https://github.com/mscott9160-web/arbiter" target="_blank" rel="noreferrer">
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-ink" data-tags="money">
            <div className="project-top">
              <span>02 / Payments</span>
              <span>↗</span>
            </div>
            <div>
              <h3>
                Reading a payment file that refuses to <em>explain itself.</em>
              </h3>
              <p>
                ACH files are fixed-width, unforgiving, and silent about what went wrong. Achlens
                parses them, checks the control totals, and says in plain language which field broke
                and where. It runs entirely on your machine and never sends a file anywhere.
              </p>
              <p>Python · MCP · pytest · uv</p>
              <Link href="/work/achlens">
                Read more <span>↗</span>
              </Link>{" "}
              <a href="https://github.com/mscott9160-web/achlens" target="_blank" rel="noreferrer">
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-blue" data-tags="money">
            <div className="project-top">
              <span>03 / Fintech</span>
              <span>↗</span>
            </div>
            <div>
              <h3>
                Knowing <em>which day</em>
                <br />
                you go negative.
              </h3>
              <p>
                Most budgeting tools tell you whether you can afford the month. This one tells you
                whether you can afford Tuesday. It models real posting behavior and finds the single
                schedule change that fixes a negative day.
              </p>
              <p>Python · FastAPI · React · TypeScript · PostgreSQL · Expo</p>
              <Link href="/work/cash-flow-simulator">
                Read more <span>↗</span>
              </Link>{" "}
              <a
                href="https://github.com/mscott9160-web/cash-flow-simulator"
                target="_blank"
                rel="noreferrer"
              >
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-ink" data-tags="product">
            <div className="project-top">
              <span>04 / Marketplace</span>
              <span>↗</span>
            </div>
            <div>
              <h3>
                A booking system that <em>can&apos;t</em>
                <br />
                double-book.
              </h3>
              <p>
                A barber marketplace built around four different people with four different needs:
                customers, barbers, studio owners, and platform admins. It uses typed booking state
                transitions with local double-booking protection.
              </p>
              <p>TypeScript · React Native · Expo · Supabase · PostgreSQL</p>
              <Link href="/work/fade-society">
                Read more <span>↗</span>
              </Link>{" "}
              <a
                href="https://github.com/mscott9160-web/fade-society"
                target="_blank"
                rel="noreferrer"
              >
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-blue" data-tags="product">
            <div className="project-top">
              <span>05 / Data</span>
              <span>↗</span>
            </div>
            <div>
              <h3>
                Release info you can <em>actually trust.</em>
              </h3>
              <p>
                Sneaker release intelligence built around source hierarchy, explicit verification
                states, and row-level security over Supabase.
              </p>
              <p>React · TypeScript · Vite · Supabase · PostgreSQL</p>
              <Link href="/work/sneaker-signal">
                Read more <span>↗</span>
              </Link>{" "}
              <a
                href="https://github.com/mscott9160-web/sneaker-signal"
                target="_blank"
                rel="noreferrer"
              >
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-ink" data-tags="ai">
            <div className="project-top">
              <span>06 / Applied AI</span>
              <span>↗</span>
            </div>
            <div>
              <h3>Keeping the model out of the risk decision.</h3>
              <p>
                Fraud Investigator runs a CrewAI investigator and reviewer pair that calls an
                XGBoost risk scorer as a tool instead of asking a model to judge risk. Every case
                returns ESCALATE or CLEAR with a rationale and an evidence array, and the crew is
                benchmarked against a rules-only baseline and the model alone.
              </p>
              <p>Python · CrewAI · XGBoost · Polars · Gradio</p>
              <Link href="/work/fraud-investigator">
                Read more <span>↗</span>
              </Link>{" "}
              <a
                href="https://github.com/mscott9160-web/fraud-investigator"
                target="_blank"
                rel="noreferrer"
              >
                View code <span>↗</span>
              </a>
            </div>
          </article>
          <article className="project-card project-blue" data-tags="ai">
            <div className="project-top">
              <span>07 / Agent Tooling</span>
              <span>↗</span>
            </div>
            <div>
              <h3>Defining the team once, not per tool.</h3>
              <p>
                Aurora defines a 16-role agentic development team once, tool-neutral, then installs
                it into VS Code Copilot and Claude Code through thin per-host wrappers. It ships 10
                reusable skills and scopes file-editing to 4 of the 16 roles.
              </p>
              <p>Markdown · PowerShell · Bash</p>
              <Link href="/work/aurora">
                Read more <span>↗</span>
              </Link>{" "}
              <a
                href="https://github.com/mscott9160-web/aurora-agentic-team"
                target="_blank"
                rel="noreferrer"
              >
                View code <span>↗</span>
              </a>
            </div>
          </article>
        </div>
        <div className="hero-pipeline" aria-label="Fraud Investigator pipeline">
          <p className="eyebrow">06 / Fraud Investigator</p>
          <HeroPipelineLazy />
          <p className="hp-note">
            Rates and cost per case are measured over a 50-case run. The cases drawn are
            illustrative.{" "}
            <Link href="/work/fraud-investigator">
              Read more <span>↗</span>
            </Link>
          </p>
        </div>
      </section>
      <section className="about-section shell" id="about">
        <div>
          <p className="eyebrow">A little context</p>
          <h2>
            Financial systems, where <em>being wrong</em>
            <br />
            is an audit finding.
          </h2>
        </div>
        <div className="about-copy">
          <p>
            Most of my recent work is AI in places where it has to be careful: open-source LLMs in
            accounting services and CI/CD pipelines, a 16-role agentic development team installed
            into Copilot and Claude Code, a read-only MCP server over enterprise financial APIs, and
            internal tooling that helps teams adopt agent frameworks, prompts, and skills
            responsibly.
          </p>
          <p>
            I&apos;m a Software Engineer at USAA on the financial accounting team, where I lead
            backend development on the general ledger event ingestion and posting platform. It
            replaced overnight batch with real-time, event-driven services on Java, Spring Boot,
            Kafka and OpenShift, with compliance controls on every path. I joined as the team&apos;s
            first API engineer and built the bidirectional financial APIs and the self-service
            onboarding that new GL source systems register through.
          </p>
          <p className="eyebrow">
            Also exploring — agent evaluation, cost attribution for inference, and where retrieval
            belongs in regulated systems
          </p>
          <div className="skills">
            <span>Java &amp; Spring Boot</span>
            <span>Kafka &amp; Oracle Cloud</span>
            <span>Financial APIs &amp; controls</span>
            <span>LLM integration &amp; MCP</span>
          </div>
          <p className="eyebrow">
            M.S. Financial Technology &amp; Analytics candidate, UT Dallas — May 2028
          </p>
          <a
            className="button button-outline"
            href="https://github.com/mscott9160-web"
            target="_blank"
            rel="noreferrer"
          >
            More on GitHub <span>↗</span>
          </a>
        </div>
      </section>
      <section className="contact-section shell" id="contact">
        <p className="eyebrow">Have a good problem?</p>
        <h2>
          Have a system that
          <br />
          needs to be <em>right?</em>
        </h2>
        <a className="contact-email" href="mailto:mscott9160@outlook.com">
          mscott9160@outlook.com <span>↗</span>
        </a>
        <div className="contact-meta">
          <span>Dallas–Fort Worth, Texas</span>
          <span>© 2026 Myles Scott</span>
          <span>
            <a href="https://www.linkedin.com/in/mylesbscott/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>{" "}
            /{" "}
            <a href="https://github.com/mscott9160-web" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </section>
    </main>
  );
}
