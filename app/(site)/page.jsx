export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <span className="kicker">Product Practitioner - Research . Build . Ship</span>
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
              <span className="badge soon">Coming · Week 9</span>
              <h3>SQL product analytics</h3>
              <p>Funnel, retention and cohort analysis on a real e-commerce dataset - written like a PM, not an analyst.</p>
            </div>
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
              I'm now pivoting that muscle into product management. I'm not coming from code, and I don't
              pretend to - I'm coming from deep domain empathy, from talking to users every single day,
              and from a deliberate program of PM craft: discovery research, PRDs, data fluency (SQL),
              and strategy analysis. This portfolio is proof of that program.
            </p>
            <p>
              <strong>The pitch in one line:</strong> a generalist PM with uncommon domain depth and
              evidence I can think clearly about products far outside my edge.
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
