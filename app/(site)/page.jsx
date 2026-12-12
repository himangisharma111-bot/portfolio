export default function Home() {
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <span className="kicker">Aspiring Product Manager</span>
          <h1>Himangi Sharma</h1>
          <p className="lede">
            Biology faculty at Allen, M.Sc Biotech from VIT Vellore. I design for users I actually
            understand — starting with the thousands of NEET aspirants I teach — and every case study
            here is built the honest way: real user research, a written PRD, and a clickable prototype.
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
            <span className="section-sub">Built publicly, one by one — see each page's build log</span>
          </div>

          <div className="grid">
            <div className="card wide feature">
              <div className="thumb">⚡</div>
              <div>
                <span className="badge progress">Live · Round 2 experiment running</span>
                <h3>Recall — a spaced-revision companion for NEET aspirants</h3>
                <p>
                  Test mistakes get revised once, if ever — and students repeat them under exam
                  pressure. Designing the app that turns every mistake into a scheduled, spaced
                  re-test. From classroom insight through research interviews, a written PRD, and an
                  interactive prototype.
                </p>
                <div className="meta">
                  <span className="chip">User research</span>
                  <span className="chip">PRD</span>
                  <span className="chip">Interactive prototype</span>
                  <span className="chip">EdTech · B2C</span>
                </div>
                <a className="more" href="/projects/spaced-revision-companion">
                  Read the case study →
                </a>
              </div>
            </div>

            <div className="card ghost-card">
              <span className="badge soon">Coming · Week 7</span>
              <h3>Product teardown — a consumer app</h3>
              <p>A full teardown of a fintech/consumer product to show product sense outside my domain.</p>
            </div>

            <div className="card ghost-card">
              <span className="badge soon">Coming · Week 9</span>
              <h3>SQL product analytics</h3>
              <p>Funnel, retention and cohort analysis on a real e-commerce dataset — written like a PM, not an analyst.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="sep-top">
        <div className="wrap about-cols">
          <div className="about">
            <h2 className="mb-20">About</h2>
            <p>
              I've spent my teaching career making complex biology learnable — structuring, sequencing,
              and drilling thousands of students through one of India's toughest exams at Allen. Somewhere
              along the way I realized the part of teaching I love most is the <em>product-shaped</em> part:
              understanding why students struggle at specific points, deciding what to fix first, and
              building the tools and processes that close the gap.
            </p>
            <p>
              I'm now pivoting that muscle into product management. I'm not coming from code, and I don't
              pretend to — I'm coming from deep domain empathy, from talking to users every single day,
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
                <b>Currently building</b>
                <br />
                Recall — case study #1
              </li>
              <li>
                <b>Learning now</b>
                <br />
                SQL, Figma, PRD writing
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
