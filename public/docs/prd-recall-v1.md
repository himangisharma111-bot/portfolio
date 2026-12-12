# PRD v1.0 - Recall (spaced-revision companion for test mistakes)

**Author:** Himangi Sharma · **Status:** v1 **signed off** in the Week 2 author review - grade wording confirmed against target students' reading (Q1), targets committed as-is (Q2), Month-2 route set: pilot → partner → store (Q3)
**Derived from:** [Problem brief](problem-brief.md) (evidence + signed-off decision) · [Interview research kit](interview-script.md) · [Case study + experiment results](/projects/spaced-revision-companion)

---

## 1 · Problem

NEET aspirants at large coaching institutes lose marks to questions they once answered correctly. Coaching structures **teaching** and **testing**; nothing structures **revision** - especially of the highest-density study material a student owns: their own test mistakes. Those questions get one review and never systematically resurface.

> Evidence: 10-interview batch (N=10, batch-level capture) + verbatim Interview #1: *"I just go through with them once."* · Substitute products die of *demotivation*, not time: *"I felt burdened… I stopped."*

**One-line thesis:** *Students repeat mistakes because mistakes are logged nowhere and scheduled by nothing.*

## 2 · Goals and Non-Goals

**Goals (v1):**
1. Prove the core loop with real behavior: students return *unsolicited* to short daily revision sessions. (Leading evidence: Round 2 return experiment - 3/3 unprompted returns, ~3-4 sessions each.)
2. Convert logged mistakes to **Mastered** at a rate that visibly improves revision precision.
3. Keep the emotional contract positive: progress framing (Mastered counts, streaks) beats lapse-shaming.

**Non-Goals (v1, explicit):**
- No content creation, lectures, notes, or doubt-solving features.
- No subjects other than Biology (deliberate MVP scoping).
- No social/leaderboard/competition features.
- No photo-to-OCR question capture, no test-platform integrations (both v2 candidates - open questions below).
- No push notifications in the experiment phase (the *absence* of nudges is a measurement principle).

## 3 · Target Users

- **Primary:** mid-level NEET aspirant (dropper or school-going) whose weekly tests are their main progress signal; loses an estimated 50-80% of avoidable marks to once-learned-since-forgotten material.
- **Secondary:** droppers rebuilding from scratch.
- **Explicit non-user (v1):** toppers with working personal systems (validated concern: Interview #1; to be re-checked in Round 3).

## 4 · The Core Loop (Product Requirements)

| # | Requirement | Spec | Rationale |
|---|---|---|---|
| R1 | Log a mistake in ≤30s | Topic tag + one-line note, from a question-ID source tag (e.g., AT-12 · Q41) | Logging happens test evening / next day (validated window); friction above 30s loses the entire product |
| R2 | Auto-schedule each mistake | Spaced queue: D+1 → D+3 → D+7 → D+21 | Spacing defeats retrieval decay; the four-step ladder is simple enough to trust and explain |
| R3 | Daily revision session | Today's due mistakes as quick re-attempts with instant rationale; hard cap **≤20 min** | Time-poor aspirant; longer sessions become "one more subject to skip" (guardrail metric) |
| R4 | Adaptive grading | **Again → requeue short (next day) · Hard → short-mid · Good → push interval out**; user *cannot proceed without grading* | Forced grading validated as helpful in Round 2 ("helps them analyse the chapter along with the specific question") - a guard-rail that reads as value |
| R5 | Grade labels must be self-explanatory | Plain-language hints under the grade row: *"Again - I couldn't answer it · Hard - barely got there, with some guesswork · Good - I was sure about it"* | Research-mandated (batch #1 confusion); fix verified in Round 2 |
| R6 | Mastery framing everywhere | Mastered counts, streaks, visible scheduled dates; no lapse-shaming | Substitute products died of demotivation; framing is a design decision from research |
| R7 | Exit condition | Mistake marked **Mastered** after surviving the 21-day interval | Closes the loop; feeds the core metric |
| R8 | Streak persistence | Streak counts consecutive days a device returned; resets on a skipped day; lives on the student's device | Doubles as the return-experiment instrument (v0.3) |
| R9 | End-of-session scoring | +4 per correct · −1 per incorrect · 0 for unattempted - shown at the end of every session, and on each verdict card | Mirrors NEET's own marking scheme, so students calibrate to the exam's scoring math; unanswered = 0, exactly like the exam, so every attempt carries real stakes (shipped v0.4) |

## 5 · Success Metrics

| Metric | Definition | Target (first real cohort) |
|---|---|---|
| **Mistakes mastered / student / week** | Mistakes surviving the 21-day ladder per week | 10+ by Month 2 |
| **Weekly active revision rate** | Students running ≥3 sessions per week / all logged students | ≥60% |
| **D7 retention of logged mistakes** | Share of mistakes still active at D7 | ≥70% |
| **Guardrail: session length** | Median session duration | ≤20 min |

**Validation principle:** hypotheses are pre-registered with thresholds *before* data is read (practice established in Round 1; Round 2 read-out followed pre-set bars).

## 6 · Validation So Far (what supports this PRD)

1. **Direction (batch of 10):** unstructured revision, one-time mistake review, register churn by demotivation - converged across the batch (with honest capture limitation recorded).
2. **Behavior (Round 2 return experiment, n=3):** 3/3 unprompted returns in the ~4-day window; reported 3-4 sessions each; streak understood as intended; grade-hint fix verified by all three students.
3. **UX fix (shipped + verified):** grading hints shipped in v0.2, confirmed effective in Round 2.

## 7 · Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Logging friction kills adoption ("fantasy UX") | ≤30s flow; anchor on the validated window (test eve/next day); Round 3 measures actual logging behavior |
| Demotivation churn (substitutes' death cause) | Mastery-first framing; streaks; no lapse-shaming; ≤20-min sessions |
| Per-student data still batch-captured | Round 3 protocol: streak-chip screenshots per student → countable distribution |
| Question-capture mechanism unproven | v1 uses source-tag manual entry; OCR/platform sync are v2 experiments, not assumptions |
| Coaching-platform dependency | Deliberately standalone-first; partnership path (Allen Digital-style) is a distribution option, not a v1 requirement |

## 8 · Open Questions (owners: me - research ongoing)

1. Will students log mistakes on tiring test days at scale, or only the day after? *(Round 3 primary.)*
2. Manual tag vs photo-OCR vs platform integration - which input wins a real week of use? *(v2 experiments.)*
3. Standalone app or embedded in a coaching brand's app? *(Depends on distribution evidence.)*
4. What makes students *trust* the schedule over cramming? *(Interview probe, Round 3.)*

## 9 · Next Steps

1. **Round 3 (next weekly test cycle):** chip screenshots per student; logging-behavior observation; topper re-check.
2. **Prototype v1:** wireframe polish of Today + Session screens from all research; the grading moment stays research-mandated as built.
3. **Distribution test:** 10+ students via the deployed URL; start measuring the metrics table above with real telemetry.
4. **Decision point (Month 2):** if metrics pass - **(1) controlled pilot inside the coaching ecosystem first** ("if anything crashes, I'll handle it with my team"), **(2) platform partnership for distribution**, **(3) store build last** - highest cost, taken once pilot retention is proven. Route set by the author in the Week 2 review.

## 10 · Appendix

- Live case study: [/projects/spaced-revision-companion](/projects/spaced-revision-companion)
- Interactive prototype (v0.3): [/prototype](/prototype)
- Problem brief with evidence table + signed decision: [problem-brief.md](problem-brief.md)
- Research kit (interview script + capture templates): [interview-script.md](interview-script.md)
- Research record: interview notes incl. Round 2 read-out (batch-level capture honestly labelled)
