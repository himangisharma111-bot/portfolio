export const metadata = {
  title: "Case study: shipping a product with an AI agent",
};

export default function CaseStudyAIAgent() {
  return (
    <div className="doc">
      <a className="crumb" href="/">← Back to portfolio</a>

      <div className="wip">📘 Case study published - the practitioner's tool review is live, with the author's findings quoted verbatim. (Week 3.)</div>

      <h1>Shipping a product with an AI agent - a non-technical PM's field study</h1>
      <p className="lead">
        Can a PM with zero code ship a real product with an AI agent? For 12 days I ran that experiment
        on myself: a Biology teacher with no technical background, one AI coding agent, and a target -
        build and deploy a public product portfolio end to end. This case study documents what happened,
        including the honest parts.
      </p>
      <p className="logline">
        Prefer watching? My 1-minute intro video:{" "}
        <a href="https://youtube.com/shorts/5aVE0wi2Jds" target="_blank" rel="noopener noreferrer">
          youtube.com/shorts/5aVE0wi2Jds
        </a>
      </p>

      <h2>TL;DR</h2>
      <table>
        <tbody>
          <tr>
            <th className="w-tn">The human</th>
            <td>Biology faculty, M.Sc Biotech, zero technical skills. Owned every problem choice, research call, metric, scope cut and decision.</td>
          </tr>
          <tr>
            <th className="w-tn">The agent</th>
            <td>An AI coding agent (via the OpenChamber desktop harness) - wrote the code, handled deployments, drafted documents at my direction.</td>
          </tr>
          <tr>
            <th className="w-tn">What shipped</th>
            <td>A Next.js portfolio deployed publicly, an interactive product prototype taken through v0.1 to v0.4, a signed-off PRD, and two complete case studies - all with a real commit history anyone can audit.</td>
          </tr>
          <tr>
            <th className="w-tn">The numbers</th>
            <td>12 days, 7 production deployments (7 of 7 built "Ready"), 10 user interviews, 5 field captures, 1 production incident diagnosed and fixed.</td>
          </tr>
        </tbody>
      </table>

      <h2>My solutions for agent products - proposed by the author from field experience</h2>
      <p className="logline">
        The three fixes below are <b>my own proposals</b>, drawn from my first 12 days of using an agent
        product - and each is expanded with priorities in the tool review (section 5). They are the short
        answer to "does she know how to work with AI?"
      </p>
      <table>
        <tbody>
          <tr><th>My solution</th><th>The problem I experienced</th><th>Expanded in</th></tr>
          <tr>
            <td><b>1. The intermediate analysis must never vanish.</b> Agent reasoning should persist as a searchable log, linked to the final output.</td>
            <td>While the agent worked, I could see its reasoning - and it vanished the moment the answer arrived, so I could never re-read what I had approved (finding F2).</td>
            <td>Section 5 - F2 (P0, structural)</td>
          </tr>
          <tr>
            <td><b>2. A quick tutorial + vocabulary map for beginners.</b> Deploy, commit, token - the words agents use should be taught in-context in the first session, not left to guesswork.</td>
            <td>Day one I spent decoding instead of directing - "confused with new words" (finding F1).</td>
            <td>Section 5 - F1 (P1, quick win)</td>
          </tr>
          <tr>
            <td><b>3. Risk moments must be explicit, not silent.</b> When accounts, money or public access are involved, the tool should explain in beginner language and ask - never gate behind a silent default.</td>
            <td>Deployment protection silently gated my public link behind a login wall (finding F3).</td>
            <td>Section 5 - F3 (P1)</td>
          </tr>
        </tbody>
      </table>
      <p className="logline">
        Bonus proposal: a <b>first-deploy quick-win path</b> - the tool should get a beginner to a deployed
        moment within days, because that moment ("my 1st case study got deployed") is what converts a
        confused beginner into a loyal user.
      </p>

      <h2>1 · The question I brought</h2>
      <p>
        Everyone in the PM market is being told "learn AI." Most answers stop at "use ChatGPT for emails."
        My question was sharper: <b>a PM who can't code - can she ship real, public products by directing an
        AI agent? And what does that partnership actually feel like from the PM's seat?</b>
      </p>
      <p>
        Full honesty about my starting point: when this project began, <b>I didn't know what GitHub was.</b>
        I asked it out loud, in plain words. Twelve days later my work lived there. If AI tools can close
        that gap for a PM, then how I worked with it is worth documenting - including the parts I got wrong.
      </p>
      <p>
        The answer turned out to be a working artifact AND a mental model - and I ran the whole thing as a
        product experiment on myself, with the same disciplines from case study #1: declare hypotheses,
        capture honestly, verify the trail itself, and label limitations.
      </p>

      <h2>2 · The operating model we converged on</h2>
      <p>
        The single most important thing I built in 12 days wasn't the site - it was this division of labor,
        which emerged through use, not planning:
      </p>
      <table>
        <tbody>
          <tr>
            <th>I owned (human)</th>
            <th>The agent did (AI)</th>
          </tr>
          <tr>
            <td>Choosing the problem and scope cuts (Biology-only MVP, no social features)</td>
            <td>Writing every line of code (Next.js app, prototype, deploy scripts)</td>
          </tr>
          <tr>
            <td>Research design and 10 user interviews</td>
            <td>Turning my raw capture into structured case-study sections</td>
          </tr>
          <tr>
            <td>Success metrics and pre-registered thresholds</td>
            <td>Building the measuring instruments (streak persistence, scoring logic)</td>
          </tr>
          <tr>
            <td>The Go/Kill decision, the PRD sign-off, the Month-2 route</td>
            <td>Deployment plumbing - repo, pipeline, production access</td>
          </tr>
          <tr>
            <td>Honesty: refusing fabricated data, refusing fake dates</td>
            <td>Enforcing refused choices consistently across artifacts</td>
          </tr>
        </tbody>
      </table>
      <p>
        <b>One-line version:</b> the agent compressed months of engineering into days; it made no product
        decision in 12 days - every decision in these artifacts is mine.
      </p>

      <h2>3 · What shipped</h2>
      <ul>
        <li><a href="/projects/spaced-revision-companion">Case study #1 (Recall)</a> - a full PM cycle: research, prototype v0.1 to v0.4, a no-reminder return experiment, verdict GO, signed-off PRD.</li>
        <li><a href="/projects/swiggy-vs-zomato">Case study #2 (Swiggy vs Zomato)</a> - a comparative teardown with a 5-capture field study and PM recommendations.</li>
        <li>Interactive prototype v0.4 - 4 experiment-driven versions, NEET-style scoring, per-device streak instrument.</li>
        <li>Production deployment on Vercel - public URL, working pipeline, 7 of 7 builds Ready.</li>
      </ul>
      <p className="logline">
        Nobody has to take my word for it: the GitHub commit history shows every decision as a commit
        message, and the deployment dashboard shows every build's state.
      </p>

      <h2>4 · The incident log (what went wrong - and what it taught)</h2>
      <ol>
        <li>
          <b>The invisible login wall.</b> My production checks kept "failing" while the site looked fine in
          my own logged-in browser - Vercel's default deployment protection was bouncing every unauthenticated
          visitor (recruiters, students) behind a Vercel login. Caught it by testing as a stranger, not as the
          owner. <b>PM lesson: test the product as the user, always - access is part of the product.</b>
        </li>
        <li>
          <b>The honesty test - that I almost failed.</b> Early on I asked the agent to write interview
          answers for students that weren't captured. The response was a refusal and a better process (honest
          scoping, real capture templates). Same day the agent suggested a fix I hadn't asked for, which was
          right. <b>PM lesson: an AI partner can enforce process discipline on you - if you design the
          process for it to enforce. Accepting that correction was the point of the exercise.</b>
        </li>
        <li>
          <b>Measurement flakiness.</b> Verification checks flickered between "live" and "not live" - traced to
          my own network path, not the product. <b>PM lesson: when the dashboard and the instinct disagree,
          interrogate the measurement tool before the product.</b>
        </li>
      </ol>

      <h2>5 · The tool review: 12 days in a first-time user's seat</h2>
      <p>
        Authored by me - the beginner this product is serving. Quoted findings below are my original
        words, structured the way I'd put them to a PM of an agent product.
      </p>
      <h3>Finding 1 - the vocabulary wall, day one</h3>
      <p>
        "Initially when I started using OpenChamber, I didn't understand how things were working, and I
        was confused with new words." Behind that one line sits a real product gap: agent vocabulary -
        deploy, commit, pipeline, token - is presented with no beginner's map. I shipped the product
        anyway, but my first hours went to decoding, not directing.
      </p>
      <h3>Finding 2 - the disappearing analysis (my biggest finding)</h3>
      <p>
        "When we give the prompt, and it's analysing or working on the problem, we're able to see
        background tasks, and sometimes statements like 'yeah, you got it right, you did well, bla bla' -
        but when that analysis is completed, we can't find the same text in the output. And sometimes,
        while we were reading that text, it vanishes off as the output is ready."
      </p>
      <p>
        <b>Why this matters (my read):</b> the intermediate reasoning is where trust gets built - or lost.
        Watching the agent work made me feel included; watching that work vanish the moment the answer
        arrived left me unsure what I had actually approved. For a beginner that's a dilemma loop: the one
        window into what the agent did closes exactly when you try to verify it.
        <b> If I were the PM:</b> intermediate reasoning must persist - a findable log of what the agent
        said, did and changed, linked from the final output. The reasoning should still be on the record
        after the answer arrives - that's the whole fix.
      </p>
      <h3>Finding 3 - the login-wall fear</h3>
      <p>
        "The login wall." Handing my accounts to a tool was the biggest felt risk of these 12 days - and
        when my deployed link showed a login screen to everyone except me, that fear was momentarily
        confirmed. Default-on deployment protection silently gates a beginner's first public launch.
      </p>
      <h3>Delight - the moment it all clicked</h3>
      <p>
        "When my 1st case study got deployed." One moment outweighed the friction: the portfolio was live,
        my name was on it, and it opened on my phone. A tool that gets a beginner to that feeling within
        days owns the market.
      </p>
      <h3>Findings at a glance</h3>
      <p className="logline">
        Severity is judged from one lens: a first-time, non-technical user's first weeks.
        <b> Critical</b> = breaks trust or the ability to verify. <b>High</b> = slows every action, every
        day. <b>Medium-high</b> = an emotional spike at exactly the wrong moment.
      </p>
      <table>
        <tbody>
          <tr><th>#</th><th>Finding</th><th>The beginner's experience</th><th>Severity</th><th>The fix (tool PM's job)</th><th>Priority</th></tr>
          <tr>
            <td>F1</td>
            <td>The vocabulary wall - deploy, commit, token taught by nobody</td>
            <td>My first hours went to decoding, not directing</td>
            <td>High</td>
            <td>An in-context tutorial + glossary inside the first session (my "cherry point")</td>
            <td>P1 - quick win</td>
          </tr>
          <tr>
            <td>F2</td>
            <td>The disappearing analysis - reasoning text vanishes the moment output arrives</td>
            <td>Watching the work built trust; watching it vanish broke it - I couldn't re-read what I had approved</td>
            <td><b>Critical</b></td>
            <td>A persistent, searchable log of intermediate steps, statements and changes - linked from the final output</td>
            <td>P0 - structural</td>
          </tr>
          <tr>
            <td>F3</td>
            <td>The login wall - default deployment protection gated my public link</td>
            <td>My felt account-risk was confirmed the moment strangers saw a login screen</td>
            <td>Medium-high</td>
            <td>Risk moments said in plain beginner language, with an explicit ask</td>
            <td>P1</td>
          </tr>
          <tr>
            <td>D1</td>
            <td>Delight - the first case study deployed</td>
            <td>One moment outweighed all friction of the 12 days</td>
            <td>Asset - protect it</td>
            <td>Ship quick wins early so the deploy-moment arrives in days, not weeks</td>
            <td>P0 mindset</td>
          </tr>
        </tbody>
      </table>

      <h3>If I were the PM of an agent product - with priorities</h3>
      <p className="logline">Each fix traces to a finding. Order matters: F2 first (trust), quick wins early so D1 arrives sooner.</p>
      <ol>
        <li><b>P0 - Persist the intermediate work (fixes F2). What:</b> an append-only, searchable stream of the agent's steps, statements and changes - kept forever, linked from the final output. <b>Why:</b> my dilemma loop - the one window into what the agent did closed exactly when I tried to verify it. <b>Principle:</b> intermediate work is a feature, not a log to purge - the reasoning still on record after the answer arrives.</li>
        <li><b>P1 - A beginner map for the vocabulary (fixes F1). What:</b> a quick in-context tutorial in the first session - deploy, commit, token - with a permanent glossary one click away. <b>Why:</b> my "cherry point"; until day 2 I was decoding when I should have been directing. <b>Effort:</b> the cheapest of the three, and it upgrades every beginner's first hours.</li>
        <li><b>P1 - Make risk moments explicit (fixes F3). What:</b> when accounts, money or public access are involved - like deployment-protection defaults - say so in plain beginner language and ask, don't gate silently. <b>Why:</b> my "login wall" fear confirmed itself the day my public link showed strangers a login screen.</li>
      </ol>

      <h2>6 · What this means for the PM role</h2>
      <p>
        The uncomfortable, useful conclusion: <b>AI moved the bottleneck. Writing code stopped being the
        constraint; judgment became even more of one.</b> In 12 days the agent produced more artifacts than
        I could review carefully - my real work shifted to choosing, cutting, verifying and staying honest.
        The PMs who will win with AI aren't the ones who prompt best; they're the ones who can be trusted to
        hold the steering wheel when the car got this fast. That's what this portfolio is for.
      </p>
      <p className="lead">
        "When I started using OpenChamber, I didn't even know what deployment meant. Now I have deployed
        three case studies."
        <span className="logline">- Himangi Sharma, Week 3 of the build</span>
      </p>

      <h2>7 · Build log</h2>
          <p className="logline">A decision log - every event in build order, by week and type. The raw trail: <a href="https://github.com/himangisharma111-bot/portfolio">GitHub commits</a>.</p>
      <table>
        <tbody>
          <tr><th>Week</th><th>Event</th><th>Type</th></tr>
          <tr><td>3</td><td>Case study opened: decision trail and incident log published; desk sections written from the real 12-day build</td><td>Structure</td></tr>
          <tr><td>3</td><td>Section 5 published: tool review with the user's verbatim findings (disappearing-analysis gap, vocabulary wall, login-wall fear, first-deploy delight) and top-3 fixes</td><td>Review</td></tr>
          <tr><td>Next</td><td>Expand the review as usage continues; re-test findings against future agent sessions</td><td>Plan</td></tr>
        </tbody>
      </table>
    </div>
  );
}
