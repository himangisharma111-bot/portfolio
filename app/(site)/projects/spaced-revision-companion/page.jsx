export const metadata = {
  title: "Case study: Recall - spaced revision for NEET aspirants",
};

export default function CaseStudyRevisit() {
  return (
    <div className="doc">
      <a className="crumb" href="/">← Back to portfolio</a>

      <div className="wip">🚧 Work in progress - this page grows weekly. Last updated: end of Week 2.</div>

      <h1>Recall: a spaced-revision companion for NEET aspirants</h1>
      <p className="lead">
        Designing an app that turns every test mistake into a scheduled, spaced re-test - so students
        stop repeating errors they have "already studied." My first end-to-end artifact: research →
        problem brief → PRD → interactive prototype.
      </p>

      <h2>TL;DR</h2>
      <table>
        <tbody>
          <tr>
            <th className="w-tn">The product</th>
            <td>A mobile companion app that logs mistakes from coaching tests and auto-schedules spaced re-attempts (next day → 3d → 7d → 21d) as a short daily revision session.</td>
          </tr>
          <tr>
            <th className="w-tn">The user</th>
            <td>NEET aspirants at large coaching institutes (initially scoped to Biology only).</td>
          </tr>
          <tr>
            <th className="w-tn">My role</th>
            <td>Solo PM: classroom insight, user interviews, problem brief, PRD, prototype. Prototype built with React (Next.js).</td>
          </tr>
          <tr>
            <th className="w-tn">Status</th>
            <td>Week 2 of a 6-week build. Research: batch of 10 user interviews + a pre-registered Round 2 return experiment. Verdict on first real data: 3/3 unprompted returns → <b>GO</b>; PRD v1 next.</td>
          </tr>
        </tbody>
      </table>

      <h2>1 · The problem (v0 hypothesis - being tested right now)</h2>
      <p>
        I teach Biology to NEET aspirants at <strong>Allen</strong>, one of India's largest coaching
        institutes. From my classroom seat I watch a pattern repeat weekly: <strong>students lose marks
        to questions they had once answered correctly.</strong> A wrong answer in weekly test #4 is
        marked, discussed once, and then dissolves into a 400-page syllabus. It is not revised; it just
        gets old - and then the same concept fails to surface under exam pressure.
      </p>
      <ul>
        <li><b>Revision is unmanaged.</b> Coaching structures teaching and testing; nothing structures revision.</li>
        <li><b>Mistakes are the most valuable study material a student owns</b> - and the most wasted one.</li>
        <li><b>Existing tools don't touch the loop.</b> Anki is powerful but high-friction and off-syllabus; test platforms end at the scorecard; the paper "mistake register" only works for the disciplined few.</li>
      </ul>
      <p className="todo">
        → Tested in Weeks 1-2 with 10 student interviews (section 5) - and the experiment verdict
        supported the core claim. It was written from observation, not data; had the research disagreed,
        the PRD would have changed. See the interview script in the research kit.
      </p>

      <h2>2 · Why existing products fail the job</h2>
      <table>
        <tbody>
          <tr>
            <th>Option</th>
            <th>What it does</th>
            <th>Where it breaks</th>
          </tr>
          <tr>
            <td>Paper mistake register</td>
            <td>Students copy wrong questions into a notebook</td>
            <td>No scheduling, no resurfacing; abandoned within weeks; survives only in some toppers' bags</td>
          </tr>
          <tr>
            <td>Anki-type flashcards</td>
            <td>Textbook spaced repetition</td>
            <td>Card-making is a chore; generic decks don't match coaching tests; friction kills the average aspirant</td>
          </tr>
          <tr>
            <td>Toppr / PW test platforms</td>
            <td>Deliver tests and scorecards</td>
            <td>The product ends at the result page - no post-test loop for the questions you got wrong</td>
          </tr>
          <tr>
            <td>YouTube doubt videos</td>
            <td>Explain single questions</td>
            <td>Pull-based, one-off; no memory of what you've already failed</td>
          </tr>
        </tbody>
      </table>

      <h2>3 · The core loop (MVP scope)</h2>
      <ol>
        <li><b>Test ends</b> → student logs mistakes in-app, ~30 seconds each (topic tag + one-tap from a question ID).</li>
        <li><b>Auto-scheduling</b> → each mistake enters a spaced queue: next day → 3 days → 7 days → 21 days.</li>
        <li><b>Daily 15-minute session</b> → today's due mistakes appear as quick re-attempts with instant rationale.</li>
        <li><b>Adaptive</b> → "Again" requeues short; "Good" pushes the interval out; lapse count tracked.</li>
        <li><b>Exit condition</b> → mistake marked <i>Mastered</i> after surviving the 21-day interval.</li>
      </ol>
      <p>
        <strong>Deliberate scoping:</strong> Biology only, no content creation, no social features, no
        doubt-solving. The loop is the product; everything else is v2+. (Full scope, requirements and
        metrics: <a href="/docs/prd-recall-v1.md">PRD v1.0 - read the document</a>.)
      </p>

      <h2>4 · The prototype - v0.1, built as a hypothesis</h2>
      <p>
        I built a clickable prototype <em>before</em> deep research so I could show it to students
        mid-interview and watch reactions to the core loop ("today's plan" and the grading moment are
        the make-or-break screens). It started as <strong>v0.1: hypothesis-made-visual</strong>; research
        feedback from Interview #1 is already folded in (this version is v0.4). It is not a claim of
        production design.
      </p>
      <div className="cta-prototype">
        <a className="btn primary" href="/prototype" target="_blank" rel="noopener noreferrer">
          Try the live prototype (v0.4)
        </a>
        <span className="logline">Start a session → attempt a card → grade it → watch schedules move.</span>
      </div>
      <ul>
        <li>
          <b>Designed &amp; built:</b> <span className="todo">Himangi Sharma</span> - flows, screens
          and interactions by me, from my own classroom insight.
        </li>
        <li><b>What v0.4 includes:</b> Today (daily plan), Session (attempt + grade + why), Mistake log, Progress - plus evidence-driven tweaks from Interview #1 (grading hints below the buttons), <b>streak persistence (v0.3):</b> the streak counts consecutive days a device returned and resets when a day is skipped, and <b>NEET-realism scoring (v0.4): +4 for correct, −1 for incorrect, 0 for unattempted, shown at the end of every session.</b></li>
        <li><b>What it deliberately fakes:</b> data sync with test platforms, photo-to-OCR question capture. Listed as open questions below.</li>
      </ul>

      <h2>5 · Research plan (rounds 1-2 complete)</h2>
      <p>
        First batch: 10 interviews with my own students, using the past-behavior script - what students
        <i> did</i> with old mistakes, not what they say they'd do. Full script in the{" "}
        <a href="/docs/interview-script.md">research kit</a>.
      </p>

      <h3>First signal - Interview #1 (target user)</h3>
      <ul>
        <li>"I just go through with them once." - what actually happens to old mistakes. Review once, never re-attempted, never scheduled. Direct hypothesis support.</li>
        <li>"I felt frustrated after getting it wrong. I felt like I'm not enough." - repeated mistakes are an identity-level pain, not just lost marks.</li>
        <li>"I felt burdened while doing that, that's why I stopped in between." - she tried a paper mistake register and quit. Her churn reason: <i>demotivation</i>, not time.</li>
        <li>"Most probably test eve or next day." - a realistic 30-second logging window exists.</li>
      </ul>
      <p className="logline">
        And this one interview already changed two things - design: the experience leans on <b>mastery
        framing</b> (Mastered counts, streaks) because the substitute product died of demotivation; UX:
        students misread Again / Hard / Good, so v0.2 adds plain-language hints under the grade buttons.
      </p>

      <h3>Batch #1 synthesis - N = 10, and an honest limitation</h3>
      <p>
        The remaining 9 interviews ran on the same script and converged on Interview #1's pattern:
        unstructured, test-driven revision; mistakes "brushed through" once; the paper register
        abandoned under <i>demotivation</i>; a real test-evening / next-day logging window; and positive
        prototype reactions - "good for their improvement." No per-student verbatim quotes were captured
        for these nine, and none were invented.
      </p>
      <p className="todo">
        Capture honesty (self-flagged): this batch proves <i>direction</i>, not per-student
        distribution. That's a process finding too - I let nine interviews happen without live capture.
        <b> Round 2</b> keeps the script but fixes the process: live per-student capture, small N, and
        one sharp research question per interview. Convergence is easy to claim in any case study;
        distribution is what earns it - that's what Round 2 is for.
      </p>

      <h3>Evidence → shipped change: making the grades speak</h3>
      <p>
        The clearest research finding from the interviews was a UX one. Students were not satisfied with
        the grading interface - <i>"they didn't get what is that good, hard etc."</i> A rating row a
        designer reads in one second was a language problem for a 16-year-old between tests. So it was
        taken as a bug, not as feedback to file - and the fix shipped inside the same research week:
      </p>
      <div className="uxfix">
        <div className="uxfix-card">
          <div className="uxfix-tag bad">Before · v0.1</div>
          <div className="uf-grade">
            <span className="ufb ga">Again</span>
            <span className="ufb gh">Hard</span>
            <span className="ufb gg">Good</span>
          </div>
          <p className="uxfix-cap">Bare buttons - students hesitated, guessed, mis-graded.</p>
        </div>
        <div className="uxfix-card">
          <div className="uxfix-tag ok">After · v0.2+</div>
          <div className="uf-grade">
            <span className="ufb ga">Again</span>
            <span className="ufb gh">Hard</span>
            <span className="ufb gg">Good</span>
          </div>
          <p className="uf-hint">Again - I couldn't answer it · Hard - barely got there, with some guesswork · Good - I was sure about it</p>
          <p className="uxfix-cap">Plain-language hints under every row - the interface now speaks the student's language.</p>
        </div>
      </div>
      <p className="logline">
        Scope note, closed in Week 2: Round 2 verified the fix - all three experiment students found
        the labels self-explanatory ("in the UI itself they have mentioned what each word means"); the
        batch #1 confusion did not reappear. Also recorded as a process lesson: most of the batch still
        ran on the pre-fix build because interviews moved faster than fixes - next time, ship between
        interview sessions, not after the batch.
      </p>

      <h3>The iteration log - every problem found, fixed, and measured</h3>
      <table>
        <tbody>
          <tr>
            <th>Research finding</th><th>Shipped change</th><th>Verified</th>
          </tr>
          <tr>
            <td>Grade labels confused students - "didn't get what is that good, hard etc." (Interview #1, Q9)</td>
            <td>Plain-language hints under every grade row (v0.2)</td>
            <td>Round 2: all three read the labels unprompted - "in the UI itself they have mentioned what each word means"</td>
          </tr>
          <tr>
            <td>Substitute products die of demotivation, not time - "I felt burdened… I stopped" (Interview #1, Q6)</td>
            <td>Mastery framing shipped in v0.3: per-device streak, Mastered counts, no lapse-shaming</td>
            <td>Round 2: "a streak thing which I need to maintain"; 3/3 returned without a single reminder</td>
          </tr>
          <tr>
            <td>Forced grading risked feeling like friction</td>
            <td>Kept by design - can't move to the next question without logging difficulty</td>
            <td>Round 2: read as value - "helps them analyse the chapter along with the specific question"</td>
          </tr>
          <tr>
            <td>Sessions gave no sense of performance in exam terms</td>
            <td>NEET-realism scoring shipped in v0.4: +4 correct · −1 incorrect · 0 unanswered, shown at the end of every session - and on every verdict card</td>
            <td>Live now - read-outs feed Round 3</td>
          </tr>
        </tbody>
      </table>

      <h2>6 · Success metrics (hypothesis, to be pressure-tested in the PRD)</h2>
      <table>
        <tbody>
          <tr>
            <th>Metric</th>
            <th>Why it's the right one</th>
          </tr>
          <tr>
            <td>Mistakes mastered / student / week</td>
            <td>The product's core promise, made measurable</td>
          </tr>
          <tr>
            <td>Weekly active revision rate</td>
            <td>Leading indicator: does the 15-min session become a habit?</td>
          </tr>
          <tr>
            <td>D7 retention of logged mistakes</td>
            <td>Logs decay fast without scheduling - measures the loop's stickiness</td>
          </tr>
          <tr>
            <td>Guardrail: session length ≤ 20 min</td>
            <td>Time-to-value for a time-poor aspirant; longer sessions become "one more subject to skip"</td>
          </tr>
        </tbody>
      </table>

      <h2>7 · Open questions I'm wrestling with</h2>
      <ul>
        <li>Will students log mistakes right after a tiring test day - or is that fantasy UX? (Interview #1 priority.)</li>
        <li>Mistake input: manual topic-tag entry vs photo-OCR of the paper vs test-platform integration? Friction here decides everything.</li>
        <li>Does this work as a standalone app, or belongs inside a coaching brand's app (Allen Digital-style partnership)?</li>
        <li>What makes students <i>trust</i> the schedule instead of cramming before tests?</li>
      </ul>

      <h2>8 · Round 2 - the return experiment (closed: GO)</h2>
      <p>
        Batch #1 proved direction but not behavior, and it flagged the real risk: the register died in
        week 2, and nothing in batch #1 measured week 2. So Round 2 is not more conversation - it's a
        deliberate no-reminder experiment:
      </p>
      <ol>
        <li><b>Research question:</b> <i>"Of the 3 students given only the prototype link and no reminders, how many return on their own before their next weekly test (~4 days)? A return = opening it; the bar is 3 opens."</i></li>
        <li><b>Setup:</b> 3 students get the link and one line - "try it before your next test; I won't remind you."</li>
        <li><b>The silence is the instrument:</b> no nudges between setup and test day. Any return is unprompted behavior, not teacher pressure.</li>
        <li><b>Measurement:</b> v0.3's streak chip counts consecutive days a device returned (resets on a skipped day, persists on the student's device). On test day I ask three things: <i>"what does the streak chip show?"</i>, <i>"how many sessions did you run?"</i>, and - the UX micro-check - <i>"in your own words, what do the three grade buttons mean?"</i></li>
        <li><b>Read-out:</b> streak ≥3 = the loop holds; 1-2 = mastery framing needs work; 0 = the demotivation risk is fundamental - rethink before building more.</li>
      </ol>
      <p><b>Result - Week 2: GO, on the pre-registered criteria.</b></p>
      <ul>
        <li><b>3 of 3 students returned on their own</b> inside the ~4-day window - zero reminders. Reported usage: "3-4 sessions before exams, as it was a pretty quick thing."</li>
        <li><b>The streak was understood, not just noticed:</b> "I understood that it's a streak thing which I need to maintain, in order to make revision more precise."</li>
        <li><b>The UX fix from Interview #1 survived verification:</b> "In the UI itself they have mentioned what each word means, so it was bit easy." The Again/Hard/Good confusion did not reappear - and one student went further: not being able to skip without logging difficulty felt <i>helpful</i>, because it "helps them analyse the chapter along with the specific question." A guard-rail reading as value - kept by design.</li>
        <li><b>Standing caveat:</b> chip readings were captured at batch level, not per-student screenshots. The verdict rests on 3 returns at small N - honestly. Round 3 (next weekly test) captures chip screenshots for the countable record.</li>
      </ul>

      <h2>9 · Build log</h2>
      <p className="logline">Week 1 - Concept chosen and scoped to Biology MVP; research kit prepared; prototype v0.1 built.</p>
  <p className="logline">Interview #1 done → prototype updated to v0.2: plain-language grade hints added (students misread Again/Hard/Good); mastery framing reinforced after the #1 churn signal proved emotional (register users quit of demotivation, not time).</p>
  <p className="logline">Batch #1 complete - 10 interviews, N locked. 1 verbatim-captured, 9 batch-level; the capture gap is recorded and drives Round 2's process (live capture, small N, one sharp question).</p>
  <p className="logline">Week 2 - Return experiment locked (no reminders, ~4-day window, streak read-out); prototype v0.3 ships streak persistence so returning days are countable per student device.</p>
  <p className="logline">Deployed to production on Vercel - permanent URL live, immune to laptop sleeps. Round 2 handovers now use the deployed prototype link: any phone, any day, no external pressure.</p>
  <p className="logline">Week 2 - Round 2 read-out: 3/3 students returned on their own (no reminders), ~3-4 sessions each; grade-hint fix verified by all three; forced grading experienced as helpful - kept by design. Pre-registered criteria met → verdict: GO.</p>
  <p className="logline">Week 2 - PRD v1.0 signed off after author review: grade wording confirmed (target students read it instantly), targets committed as set, and the Month-2 route reordered to pilot-first → partnership → store - the author's strategy call, with reasoning on record.</p>
  <p className="logline">Week 2 - v0.4: NEET-realism scoring (+4 / −1 / 0) at the end of every session and on each verdict card; grade copy sharpened to students' own words ("barely got there, with some guesswork" · "I was sure about it"). Full improvement trail added to the case study as the iteration log.</p>
  <p className="logline">Week 3 - v0.5 candidate from author review: one calm recovery line after every −1 ("no worries - every demotivation is motivation for your next step"), paired with the scheduled retry date so recovery comes with an action, not just a pep-talk.</p>
      <p className="logline">Weeks 1-2 - 10 interviews done · problem brief v1 signed off.</p>
      <p className="logline">Week 3 - PRD review pass + prototype v1 wireframe polish.</p>
      <p className="logline">Weeks 4-6 - Round 3 chip-screenshot read-outs · distribution test on 10+ students · build decision at Month 2.</p>
    </div>
  );
}
