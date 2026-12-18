import IntroVideo from "./components/IntroVideo";

export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <span className="kicker">Self-Taught Product Thinker</span>
          <h1>Himangi Sharma</h1>
          <p className="lede">
            Biology faculty at Allen, M.Sc Biotech from VIT Vellore - now building products with
            shipped proof instead of promises: two published case studies, a signed-off PRD, and a
            live interactive prototype. Every artifact researched with real users, everything public,
            and the occasional mistake documented too.
          </p>
          <a className="btn primary" href="/projects/spaced-revision-companion">
            Read the first case study
          </a>
          <a
            className="btn outline"
            href="https://www.linkedin.com/in/himangi-sharma-75464022b"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </header>

      <section id="video">
        <div className="wrap">
          <div className="section-head">
            <h2>1-minute intro</h2>
            <span className="section-sub">Who I am, in my own voice - recorded after the build</span>
          </div>
          <IntroVideo />
        </div>
      </section>

      <section id="work">
        <div className="wrap">
          <div className="section-head">
            <h2>Case studies</h2>
            <span className="section-sub">Built publicly, one by one - see each page's build log</span>
          </div>

          <div className="grid">
            <div className="card wide feature">
              <div className="thumb">⚡</div>
              <div>
                <span className="badge live">Live · Verdict: GO · PRD signed off</span>
                <h3>Recall - a spaced-revision companion for NEET aspirants</h3>
                <p>
                  Test mistakes get revised once, if ever - so I designed the app that schedules every
                  mistake for a spaced re-test. Researched with 10 real users, prototyped through 4
                  experiment-driven versions, verified with a no-reminder return study (3/3 returned on
                  their own), and closed with a signed-off PRD. Deployed live.
                </p>
                <div className="meta">
                  <span className="chip">User research</span>
                  <span className="chip">PRD (signed off)</span>
                  <span className="chip">Prototype v0.4</span>
                  <span className="chip">Deployed</span>
                </div>
                <a className="more" href="/projects/spaced-revision-companion">
                  Read the case study →
                </a>
              </div>
            </div>

            <div className="card">
              <span className="badge live">Published · Teardown complete</span>
              <h3>Swiggy vs Zomato - a comparative teardown</h3>
              <p>Case study #2 proves range outside my domain: India's two food-delivery giants compared flow-by-flow - business models, fee transparency, ETA honesty - closing with a gap analysis of what both are missing, and the author's PM recommendations.</p>
              <div className="meta">
                <span className="chip">Comparative teardown</span>
                <span className="chip">Field study</span>
                <span className="chip">Gap analysis</span>
              </div>
              <a className="more" href="/projects/swiggy-vs-zomato">
                Read the case study →
              </a>
            </div>

            <div className="card">
              <span className="badge live">Published · Case study complete</span>
              <h3>Shipping a product with an AI agent</h3>
              <p>Case study #3, written on the front line: a PM with zero code directing an AI agent for 12 days - the operating model, the decision trail, the incident log, and an honest review of the tool itself.</p>
              <div className="meta">
                <span className="chip">AI agent workflow</span>
                <span className="chip">Tool review</span>
                <span className="chip">Incident log</span>
              </div>
              <a className="more" href="/projects/shipping-with-ai-agent">
                Read the case study →
              </a>
            </div>

            <div className="card ghost-card">
              <span className="badge soon">Coming</span>
              <h3>SQL product analytics</h3>
              <p>Funnel, retention and cohort analysis on a real e-commerce dataset - written like a PM, not an analyst.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="sep-top">
        <div className="wrap">
          <div className="section-head">
            <h2>How I work</h2>
            <span className="section-sub">What the case studies already prove, and what I'm deliberately building toward</span>
          </div>

          <div className="grid">
            <div className="card">
              <span className="badge live">Working with - evidenced in the case studies</span>
              <h3 style={{ fontSize: "17px", margin: "10px 0 14px" }}>Every chip below traces to shipped work on this page</h3>
              <div className="meta">
                <span className="chip">User research (10 interviews)</span>
                <span className="chip">Past-behavior interview design</span>
                <span className="chip">PRD authorship (signed off)</span>
                <span className="chip">Prototyping (working, 4 versions)</span>
                <span className="chip">Pre-registered experiments</span>
                <span className="chip">Data-informed decisions</span>
                <span className="chip">Comparative teardown</span>
                <span className="chip">Gap analysis</span>
                <span className="chip">AI-agent direction &amp; verification</span>
                <span className="chip">Deployment (Next.js + Vercel)</span>
                <span className="chip">Product copywriting</span>
                <span className="chip">Honest scoping &amp; kills</span>
              </div>
            </div>

            <div className="card">
              <span className="badge soon">Building toward - stated openly</span>
              <h3 style={{ fontSize: "17px", margin: "10px 0 14px" }}>Modeled on the PM job specs I'm targeting</h3>
              <div className="meta">
                <span className="chip">Scrum / Agile ceremonies</span>
                <span className="chip">Jira</span>
                <span className="chip">Confluence</span>
                <span className="chip">A/B testing design</span>
                <span className="chip">Roadmapping</span>
                <span className="chip">Product analytics (SQL, levels up)</span>
                <span className="chip">Figma</span>
                <span className="chip">Stakeholder management</span>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginTop: "20px" }}>
            <p style={{ color: "var(--muted)", fontSize: "15px" }}>
              <b>Why two rows, honestly:</b> the case studies above prove the thinking - so the first row
              isn't a claim, it's a link to evidence. The second row is tooling I'm picking up as part of
              the same public program, listed as a learning plan rather than assumed knowledge. A PM job
              needs both; faking either is how junior portfolios die in round two.
            </p>
          </div>
        </div>
      </section>

      <section id="ai" className="sep-top">
        <div className="wrap">
          <div className="section-head">
            <h2>Working with AI</h2>
            <span className="section-sub">My stack, how I learned it, and how this portfolio was made</span>
          </div>

          <div className="grid">
            <div className="card">
              <span className="badge live">The stack</span>
              <h3 style={{ fontSize: "17px", margin: "10px 0 14px" }}>What I use, day to day</h3>
              <p style={{ color: "var(--muted)", fontSize: "15px" }}>
                <b>An AI coding agent</b> (OpenChamber desktop harness) - it wrote and deployed every line
                of code on this site, at my direction. <b>Google Docs + chat capture</b> - my research kit:
                every interview and field observation starts in the moment, in text. <b>Phone apps</b> - my
                students and my own orders are the source data.
              </p>
            </div>

            <div className="card">
              <span className="badge progress">How I learned it</span>
              <h3 style={{ fontSize: "17px", margin: "10px 0 14px" }}>No course. Learning by shipping.</h3>
              <p style={{ color: "var(--muted)", fontSize: "15px" }}>
                I directed an agent to build case study #1, ran into real problems (Vercel's invisible
                deployment wall, verification noise, data-capture gaps), fixed them with it, and repeated.
                Twelve days later: three case studies live. The skill isn't "prompting" - it's deciding
                what to build, choosing what to cut, and verifying what arrives.
              </p>
            </div>
          </div>

          <div className="card" style={{ marginTop: "20px" }}>
            <span className="badge progress">How this portfolio was made</span>
            <p style={{ color: "var(--muted)", fontSize: "15px", marginTop: "12px" }}>
              Full honesty: <b>I made every product decision</b> - the problems, the scope cuts, the
              metrics, the copy; the agent wrote and deployed the code, and drafted the documents I then
              edited down. When I asked it to fabricate data I hadn't captured, it pushed back - and the
              honest scoping it returned became case study #1's spine.
            </p>
            <p style={{ color: "var(--muted)", fontSize: "15px" }}>
              That means one thing to a recruiter: nothing here is a claim you can't trace. Every
              artifact has a commit trail, every case study has a decision log, and the complete story of
              this collaboration - including what went wrong - is{" "}
              <a href="/projects/shipping-with-ai-agent">case study #3</a>.
            </p>
          </div>
        </div>
      </section>

      <section id="about" className="sep-top">
        <div className="wrap about-cols">
          <div className="about">
            <h2 className="mb-20">About</h2>
            <p>
              I've spent my teaching career making complex biology learnable - structuring, sequencing,
              and drilling thousands of students through one of India's toughest exams at Allen. Somewhere
              along the way I realized the part of teaching I love most is the <em>product-shaped</em> part:
              understanding why students struggle at specific points, deciding what to fix first, and
              building the tools and processes that close the gap.
            </p>
            <p>
              <b>How I found product management:</b> not from a job portal - from my classroom. Every
              weekly test I watched thousands of hardworking aspirants lose marks to the same fixed
              mistakes, and I couldn't stop redesigning the process around them: sequencing a syllabus
              like an onboarding flow, structuring revision like a retention loop, running test
              discussions like usability debriefs. The first time I heard the phrase "product thinking",
              I recognized it - I'd been practicing a version of it for years without the title.
            </p>
            <p>
              <b>The Allen seat - my unfair advantage:</b> our students live inside digital products
              every day - test-series apps, score dashboards, doubt tools, the whole Allen digital
              ecosystem. I watch exactly where an interface confuses an anxious 17-year-old at 10pm, and
              exactly which feature gets ignored. That's an insider research seat most PMs would envy -
              and it's where my first real product hypothesis (Recall, case study #1) came from.
            </p>
            <p>
              My motivation is simple: <b>I trust my judgment more than my intentions.</b> So instead of
              saying "I want to be a PM", I built the evidence the role demands - and I did it
              self-taught, in public, without a B-school or a product degree. Below on this page: two
              case studies, a signed-off PRD, a deployed prototype, and the honest logs of how each was
              made.
            </p>
          </div>
          <div>
            <h2 className="h-sm">Quick facts</h2>
            <ul className="facts">
              <li>
                <b>M.Sc Biotechnology</b>
                <br />
                VIT, Vellore
              </li>
              <li>
                <b>Biology Faculty</b>
                <br />
                Allen Career Institute
              </li>
              <li>
                <b>Shipped</b>
                <br />
                Recall - researched, prototyped, deployed (case study #1)
              </li>
              <li>
                <b>In the field</b>
                <br />
                Swiggy vs Zomato - comparative teardown (case study #2)
              </li>
              <li>
                <b>Toolkit</b>
                <br />
                PRD authorship - SQL - teardown method
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
