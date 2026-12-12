"use client";

import { useEffect, useState } from "react";
import "./prototype.css";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const BASE = new Date(2026, 11, 7); // Monday, Dec 7, 2026
const INTERVALS = [1, 3, 7, 21];

function fmt(d) {
  return MONTHS[d.getMonth()] + " " + d.getDate();
}
function addDays(n) {
  const d = new Date(BASE.getTime());
  d.setDate(d.getDate() + n);
  return fmt(d);
}

const INITIAL_CARDS = [
  {
    id: 1,
    topic: "Molecular Basis of Inheritance",
    src: "AT-12 · Q41",
    rep: 0,
    q: "The primary CO₂ acceptor in C₄ plants is:",
    opts: ["RuBP", "PEP", "OAA", "PGA"],
    ans: 1,
    why: "PEP (phosphoenolpyruvate), fixed by PEP case into OAA in the mesophyll. RuBP is the C₃ acceptor.",
  },
  {
    id: 2,
    topic: "Cell: The Unit of Life",
    src: "AT-12 · Q37",
    rep: 1,
    q: "In a nucleosome, DNA is wrapped around:",
    opts: ["an octamer of histones", "a hexamer of histones", "non-histone proteins", "a tetramer of lipids"],
    ans: 0,
    why: "H₂A, H₂B, H₃ and H₄ each ×2 form the histone octamer; H₁ seals it. ≈200 bp of DNA, 1⅔ turns.",
  },
  {
    id: 3,
    topic: "Body Fluids & Circulation",
    src: "AT-11 · Q22",
    rep: 2,
    q: "Which cells of the islets of Langerhans secrete insulin?",
    opts: ["α-cells", "β-cells", "δ-cells", "acinar cells"],
    ans: 1,
    why: "β-cells → insulin. α → glucagon, δ → somatostatin. Acinar cells are exocrine digestive.",
  },
  {
    id: 4,
    topic: "Human Reproduction",
    src: "AT-10 · Q18",
    rep: 1,
    q: "The primary oocyte is arrested at:",
    opts: ["Metaphase II", "Anaphase I", "Prophase I (diplotene)", "Telophase II"],
    ans: 2,
    why: "Prophase I (diplotene/dictyotene) from fetal life till puberty. It re-arrests at Metaphase II before ovulation.",
  },
  {
    id: 5,
    topic: "Human Reproduction",
    src: "AT-9 · Q44",
    rep: 0,
    q: "Sertoli cells primarily:",
    opts: ["secrete testosterone", "nourish developing sperms", "secrete LH", "form seminiferous tubules' lumen"],
    ans: 1,
    why: "Nurse cells: nourish sperm, secrete ABP & inhibin. Testosterone = Leydig cells; LH acts on Leydig.",
  },
  {
    id: 6,
    topic: "Photosynthesis in Higher Plants",
    src: "AT-8 · Q5",
    rep: 2,
    q: "Carboxylation in the Calvin cycle is catalysed by:",
    opts: ["PEP case", "RuBisCO", "RuBP decarboxylase", "ATP synthase"],
    ans: 1,
    why: "RuBisCO — most abundant protein on Earth. PEP case does the C₄/Hatch–Slack fixation: a classic NEET trap.",
  },
  {
    id: 7,
    topic: "Respiration in Plants",
    src: "AT-7 · Q12",
    rep: 3,
    q: "The Krebs cycle takes place in the:",
    opts: ["cytosol", "mitochondrial matrix", "inner mitochondrial membrane", "chloroplast stroma"],
    ans: 1,
    why: "Matrix = Krebs; inner membrane = ETS/oxysome; cytosol = glycolysis only.",
  },
  {
    id: 8,
    topic: "Chemical Coordination",
    src: "AT-6 · Q31",
    rep: 1,
    q: "The mid-cycle surge that triggers ovulation is of:",
    opts: ["FSH", "LH", "estrogen", "progesterone"],
    ans: 1,
    why: "LH surge ~day 14. Estrogen peaks just before it; progesterone dominates the luteal phase.",
  },
];

const LOGS_AFTER_TEST = [
  { topic: "Genetics", src: "AT-13 · Q7", st: ["p-due", "Due today"] },
  { topic: "Cell Biology", src: "AT-13 · Q19", st: ["p-due", "Due today"] },
  { topic: "Human Reproduction", src: "AT-12 · Q28", st: ["p-mov", "Lapsed ×2 — requeued"] },
  { topic: "Plant Kingdom", src: "AT-12 · Q3", st: ["p-mas", "Mastered ✓"] },
  { topic: "Respiration", src: "AT-11 · Q16", st: ["p-mov", "Scheduled Dec 9"] },
  { topic: "Photosynthesis", src: "AT-10 · Q21", st: ["p-mas", "Mastered ✓"] },
];

const LOGS_ALL = LOGS_AFTER_TEST.concat([
  { topic: "Neural Control", src: "AT-9 · Q40", st: ["p-mas", "Mastered ✓"] },
  { topic: "Anatomy of Flowering Plants", src: "AT-8 · Q2", st: ["p-mas", "Mastered ✓"] },
  { topic: "Breathing & Exchange", src: "AT-7 · Q33", st: ["p-mov", "Scheduled Dec 10"] },
  { topic: "Cell Cycle", src: "AT-6 · Q8", st: ["p-mas", "Mastered ✓"] },
  { topic: "Structural Org. in Animals", src: "AT-5 · Q15", st: ["p-mov", "Lapsed ×1 — requeued"] },
]);

function statePill(c) {
  if (c.state === "good") return ["p-mov", "↗ " + c.due];
  if (c.state === "hard") return ["p-mov", "↗ " + c.due];
  if (c.state === "requeued") return ["p-due", "⤾ tomorrow"];
  if (c.state === "mastered") return ["p-mas", "✓ Mastered"];
  return ["p-due", "Due today"];
}
function repBadge(c) {
  return c.rep === 0 ? "New" : "R" + c.rep;
}

export default function PrototypePage() {
  const [screen, setScreen] = useState("today");
  const [cards, setCards] = useState(INITIAL_CARDS);
  const [stats, setStats] = useState({ attempted: 0, again: 0, hard: 0, good: 0, mastered: 0, correct: 0, wrong: 0 });
  const [session, setSession] = useState(null); // { i } when a session is running
  const [picked, setPicked] = useState(null); // index of the option chosen on the current card
  const [finished, setFinished] = useState(false);
  const [summary, setSummary] = useState(null);
  const [logMode, setLogMode] = useState("this");
  const [logs, setLogs] = useState(LOGS_AFTER_TEST);
  const [demoLogged, setDemoLogged] = useState(false);
  const [masteredCount, setMasteredCount] = useState(38);
  const [streak, setStreak] = useState(0);
  const [sessionsToday, setSessionsToday] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = window.localStorage.getItem("recall-r2");
      if (!raw) return;
      const d = JSON.parse(raw);
      const todayKey = new Date().toDateString();
      const yKey = new Date(Date.now() - 86400000).toDateString();
      if (d.lastDay === todayKey) {
        setStreak(d.streak || 0);
        setSessionsToday(d.doneToday || 0);
      } else if (d.lastDay === yKey) {
        setStreak(d.streak || 0);
        setSessionsToday(0);
      } else {
        setStreak(0);
        setSessionsToday(0);
      }
    } catch (e) {}
  }, []);

  const dueToday = cards.filter((c) => !c.state).length;
  const shownLogs = logMode === "this" ? logs : LOGS_ALL;
  const current = session ? cards[session.i] : null;
  const todayDate = "MONDAY · " + fmt(BASE).toUpperCase();
  const keys = ["a", "b", "c", "d"];
  const streakLabel = streak === 0 ? "🌱 Day 1 — streak starts now" : streak === 1 ? "🔥 1-day streak" : "🔥 " + streak + "-day streak";

  function markSessionDone() {
    const todayKey = new Date().toDateString();
    const yKey = new Date(Date.now() - 86400000).toDateString();
    let s = 1;
    let done = 1;
    try {
      const raw = window.localStorage.getItem("recall-r2");
      const d = raw ? JSON.parse(raw) : null;
      if (d && d.lastDay === todayKey) {
        s = d.streak || 1;
        done = (d.doneToday || 0) + 1;
      } else if (d && d.lastDay === yKey) {
        s = (d.streak || 0) + 1;
        done = 1;
      } else {
        s = 1;
        done = 1;
      }
      window.localStorage.setItem("recall-r2", JSON.stringify({ streak: s, lastDay: todayKey, doneToday: done }));
    } catch (e) {}
    setStreak(s);
    setSessionsToday(done);
  }

  function startSession() {
    if (finished) return;
    setSession({ i: 0 });
    setPicked(null);
    setScreen("session");
  }
  function closeSession() {
    setSession(null);
    setPicked(null);
    setScreen("today");
  }
  function pick(i) {
    if (!session || picked !== null) return;
    setPicked(i);
  }
  function grade(g) {
    if (!session || picked === null) return;
    const idx = session.i;
    const copy = cards.map((c) => ({ ...c }));
    const c = copy[idx];
    const ok = picked === c.ans;
    let masteredUp = false;
    if (g === 0) {
      c.state = "requeued";
      c.due = addDays(1);
    } else if (g === 1) {
      c.state = "hard";
      c.due = addDays(2);
    } else if (c.rep >= 3) {
      c.state = "mastered";
      masteredUp = true;
    } else {
      c.state = "good";
      c.rep = c.rep + 1;
      c.due = addDays(INTERVALS[c.rep]);
    }
    const ns = {
      attempted: stats.attempted + 1,
      again: stats.again + (g === 0 ? 1 : 0),
      hard: stats.hard + (g === 1 ? 1 : 0),
      good: stats.good + (g === 2 && !masteredUp ? 1 : 0),
      mastered: stats.mastered + (masteredUp ? 1 : 0),
      correct: stats.correct + (ok ? 1 : 0),
      wrong: stats.wrong + (ok ? 0 : 1),
    };
    setCards(copy);
    setStats(ns);
    if (masteredUp) setMasteredCount(masteredCount + 1);
    if (idx + 1 >= copy.length) {
      setSession(null);
      setPicked(null);
      setFinished(true);
      setSummary(ns);
      markSessionDone();
      setScreen("today");
    } else {
      setSession({ i: idx + 1 });
      setPicked(null);
    }
  }
  function logDemo() {
    if (demoLogged) return;
    const entry = {
      topic: "Plant Kingdom",
      src: "AT-13 · Q7",
      st: ["p-mov", "Logged → " + addDays(1) + " → " + addDays(4) + " → " + addDays(11) + " → " + addDays(32)],
    };
    setLogs([entry].concat(logs));
    setDemoLogged(true);
  }

  return (
    <main className="proto">
      <div className="cover" />
      <div className="stage">
        <a className="backlink" href="/projects/spaced-revision-companion">← Case study</a>
        <div className="center">
          <span className="badge-line">Interactive prototype · v0.4</span>
        </div>
        <h1>Recall — spaced revision for test mistakes</h1>
        <p className="sub">Hypothesis build for user research · MVP scoped to NEET Biology · not production UI</p>

        <div className="phone">
          <div className="appbar">
            <div className="row1">
              <div className="logo"><span className="mark">R</span> Recall</div>
              <span className="streak">{mounted ? streakLabel : ""}</span>
            </div>
          </div>

          <div className="screen-wrap">
            {screen === "today" ? (
              <section className="screen">
                <div className="pane">
                  <div className="h-date">{todayDate}</div>
                  <div className="plan-title">Your 15-minute plan</div>
                  <div className="plan-sub">
                    {dueToday > 0
                      ? dueToday + " mistakes resurfacing today · all Biology"
                      : summary
                        ? "Done ✓ " + summary.attempted + " attempted · " + (summary.again + summary.hard) + " requeued for tomorrow"
                        : "All clear for today"}
                  </div>
                  {finished && summary ? (
                    <div className="summary-banner">
                      {summary.good + summary.mastered >= 6 ? "🎯" : "🧠"} Session done —{" "}
                      <b>{summary.correct * 4 - summary.wrong} marks</b> ({summary.correct} × +4 · {summary.wrong} × −1) ·{" "}
                      {summary.mastered} mastered · {summary.again} requeued. NEET-style: +4 correct, −1 wrong, 0 unanswered.
                    </div>
                  ) : null}
                  <div className="chips">
                    <span className="chip">Biology only (MVP)</span>
                    <span className="chip dim">oldest lapses first</span>
                  </div>
                  <button className={"btn" + (finished ? " done" : "")} onClick={startSession}>
                    {finished ? "✓ Today's plan complete" : "Start session →"}
                  </button>
                  {finished && mounted ? (
                    <div className="plan-sub" style={{ marginTop: "8px" }}>
                      This device is at a {streak === 1 ? "1-day" : streak + "-day"} streak ·{" "}
                      {sessionsToday} session(s) already done today.
                    </div>
                  ) : null}
                </div>
                <div className="list-head">Due today</div>
                <div>
                  {cards.map((c) => {
                    const p = statePill(c);
                    return (
                      <div className="row" key={c.id}>
                        <div className="dot" />
                        <div className="txt">
                          <div className="t1">{c.topic}</div>
                          <div className="t2">{c.src}</div>
                        </div>
                        <span className="pill neutral">{repBadge(c)}</span>
                        <span className={"pill " + p[0]}>{p[1]}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="foot-note">Log tonight's AT-13 mistakes — they join tomorrow's queue.</p>
              </section>
            ) : null}

            {screen === "log" ? (
              <section className="screen">
                <div className="stat-inline">
                  <div className="s"><b>{142 + (demoLogged ? 1 : 0)}</b><span>active mistakes</span></div>
                  <div className="s"><b>{masteredCount}</b><span>mastered this month</span></div>
                </div>
                <div className="seg">
                  <button className={logMode === "this" ? "on" : ""} onClick={() => setLogMode("this")}>
                    After AT-13
                  </button>
                  <button className={logMode === "all" ? "on" : ""} onClick={() => setLogMode("all")}>
                    All time
                  </button>
                </div>
                <div>
                  {shownLogs.map((it, i) => (
                    <div className="row" key={it.src + "-" + i}>
                      <div className="dot" />
                      <div className="txt">
                        <div className="t1">{it.topic}</div>
                        <div className="t2">{it.src}</div>
                      </div>
                      <span className={"pill " + it.st[0]}>{it.st[1]}</span>
                    </div>
                  ))}
                </div>
                <div className="pane">
                  <div className="mini-h">✎ Log a mistake · ~30 sec</div>
                  <div className="mini-s">Tap to simulate logging one wrong question from today's test.</div>
                  <button className="btn ghost" disabled={demoLogged} onClick={logDemo}>
                    {demoLogged ? "✓ Logged — scheduled at 1 / 3 / 7 / 21 days" : "+ Log 1 mistake from AT-13"}
                  </button>
                </div>
              </section>
            ) : null}

            {screen === "progress" ? (
              <section className="screen">
                <div className="stat-inline">
                  <div className="s"><b>{masteredCount}</b><span>mastered</span></div>
                  <div className="s"><b>91%</b><span>retention on re-tests</span></div>
                  <div className="s"><b>12 min</b><span>avg session</span></div>
                </div>
                <div className="pane">
                  <div className="mini-h">Weakest topics · by lapse count</div>
                  <div className="bars">
                    <div className="b">
                      <div className="lab">Human Reproduction <span>4 lapses</span></div>
                      <div className="track"><div className="fill" style={{ width: "82%" }} /></div>
                    </div>
                    <div className="b">
                      <div className="lab">Cell Biology <span>3 lapses</span></div>
                      <div className="track"><div className="fill" style={{ width: "64%", background: "#7c3aed" }} /></div>
                    </div>
                    <div className="b">
                      <div className="lab">Genetics <span>2 lapses</span></div>
                      <div className="track"><div className="fill" style={{ width: "48%", background: "#ea580c" }} /></div>
                    </div>
                    <div className="b">
                      <div className="lab">Respiration <span>1 lapse</span></div>
                      <div className="track"><div className="fill" style={{ width: "30%", background: "#16a34a" }} /></div>
                    </div>
                  </div>
                </div>
                <div className="pane">
                  <div className="mini-h">Last 14 days</div>
                  <div className="days">
                    <div className="d hit" /><div className="d hit" /><div className="d hit" />
                    <div className="d soft" /><div className="d hit" /><div className="d hit" />
                    <div className="d hit" /><div className="d hit" /><div className="d soft" />
                    <div className="d hit" /><div className="d hit" /><div className="d hit" />
                    <div className="d hit" /><div className="d" />
                  </div>
                  <p className="foot-note">This screen updates live when you grade your session.</p>
                </div>
              </section>
            ) : null}

            {screen === "session" && current ? (
              <section className="screen sess">
                <div className="sess-top">
                  <button className="x" onClick={closeSession}>✕</button>
                  <div className="q-count">{session.i + 1} / {cards.length}</div>
                  <div className="dots">
                    {cards.map((_, i) => (
                      <i key={i} className={i < session.i ? "done" : i === session.i ? "cur" : ""} />
                    ))}
                  </div>
                </div>
                <div className="qn">
                  <div className="q-tags">
                    <span className="chip">{current.topic}</span>
                    <span className="chip dim">{current.src}</span>
                    <span className="chip dim">
                      {current.rep === 0 ? "1st re-test" : "re-test #" + (current.rep + 1)}
                    </span>
                  </div>
                  <div className="q-text">{current.q}</div>
                  <div>
                    {current.opts.map((o, i) => {
                      let cls = "opt";
                      if (picked !== null) {
                        cls += " lock";
                        if (i === current.ans) cls += " right";
                        else if (i === picked) cls += " wrong";
                      }
                      return (
                        <button key={i} className={cls} onClick={() => pick(i)}>
                          <span className="key">{keys[i]}</span>
                          {o}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== null ? (
                    <>
                      <div className={"verdict " + (picked === current.ans ? "ok" : "no")}>
                        <b>{picked === current.ans ? "✓ Correct · +4" : "✗ Not quite · −1"}</b>
                        {current.why}
                      </div>
                      <div className="grade">
                        <button className="g-again" onClick={() => grade(0)}>Again</button>
                        <button className="g-hard" onClick={() => grade(1)}>Hard</button>
                        <button className="g-good" onClick={() => grade(2)}>Good</button>
                      </div>
                      <div className="grade-hint">
                        Again — I couldn't answer it · Hard — barely got there, with some guesswork · Good — I was sure about it
                      </div>
                    </>
                  ) : null}
                </div>
              </section>
            ) : null}
          </div>

          <div className="navbar">
            <button className={screen === "today" ? "on" : ""} onClick={() => setScreen("today")}>
              <span className="ic">◎</span>Today
            </button>
            <button className={screen === "log" ? "on" : ""} onClick={() => setScreen("log")}>
              <span className="ic">✎</span>Mistakes
            </button>
            <button className={screen === "progress" ? "on" : ""} onClick={() => setScreen("progress")}>
              <span className="ic">▤</span>Progress
            </button>
          </div>
        </div>

        <p className="sub try">
          Try it: <b>Start session → attempt a card → grade it</b> — the schedules on Today move as you grade.
        </p>
      </div>
    </main>
  );
}
