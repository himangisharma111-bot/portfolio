export const metadata = {
  title: "Case study: Swiggy vs Zomato - comparative teardown",
};

export default function CaseStudySwiggyZomato() {
  return (
    <div className="doc">
      <a className="crumb" href="/">← Back to portfolio</a>

      <div className="wip">📘 Case study published - desk research, 6 field captures, synthesis and PM recommendations live. (Week 3 of the portfolio build.)</div>

      <h1>Swiggy vs Zomato: two doors into the same kitchen</h1>
      <p className="lead">
        A comparative teardown of India's two food-delivery giants - what they optimize for, where
        they genuinely differ, and the gaps both leave open. Written from public information plus
        my own dual-usage field notes, recorded at the moment of use: observation first, opinions second.
      </p>

      <h2>TL;DR</h2>
      <table>
        <tbody>
          <tr>
            <th className="w-tn">The format</th>
            <td>A head-to-head teardown: same flows, run on both apps, compared side by side - closing with a gap analysis of features <i>neither</i> has built.</td>
          </tr>
          <tr>
            <th className="w-tn">The products</th>
            <td>Swiggy (est. 2014, Bengaluru - food delivery + Instamart quick-commerce) and Zomato (est. 2008, Gurugram - discovery-first origin, food delivery + Blinkit, operating as Eternal Limited since its 2025 rename).</td>
          </tr>
          <tr>
            <th className="w-tn">My role</th>
            <td>Solo analyst: category desk research, structured dual-usage field study, gap analysis and feature proposals.</td>
          </tr>
          <tr>
            <th className="w-tn">Status</th>
            <td>Published final: desk research + 6 field captures + synthesis. Case study complete.</td>
          </tr>
        </tbody>
      </table>

      <h2>1 · Why compare instead of dissect one</h2>
      <p>
        A single-product teardown shows you <i>one company's logic</i>. A comparative teardown shows you the
        <i> category's logic</i>: where competitors converged (features users now take for granted), where they
        <i>the category's logic</i>: where competitors converged (features users now take for granted), where
        they deliberately diverged (each one's bet on the future), and what <strong>neither</strong> has
        built - because convergence across two giants is the best evidence something is genuinely missing from the market.
      </p>
      <p>
        My method, declared upfront: use <strong>both apps for the full cycle - search, order, pay, track, eat,
        complain</strong> - for 4 days of normal life, capturing notes at the moment of use (the capture discipline
        I built in case study #1, applied here: <i>capture within minutes or lose the data</i>).
      </p>

      <h2>2 · Business models: same plate, different kitchens</h2>
      <table>
        <tbody>
          <tr>
            <th>Layer</th>
            <th>Swiggy</th>
            <th>Zomato (Eternal)</th>
          </tr>
          <tr>
            <td>Core: marketplace</td>
            <td>Commission per order + delivery fees + surge/weather fees + restaurant ads</td>
            <td>Same core engine - commissions, delivery fees, advertised listings</td>
          </tr>
          <tr>
            <td>Membership</td>
            <td>Swiggy One (delivery waivers, priority, bundled across apps)</td>
            <td>Zomato Gold (free delivery tiers, exclusives; older Gold dining program rebranded into the stack)</td>
          </tr>
          <tr>
            <td>Bet on the next wave</td>
            <td><b>Instamart</b> - 10-20 minute groceries (dark-store network)</td>
            <td><b>Blinkit</b> - acquired 2022; now a headline growth engine of the parent</td>
          </tr>
          <tr>
            <td>Other bets</td>
            <td>Dineout (acquired 2024 - dining-out reservations)</td>
            <td>District (going-out app: events, movies, dining) · Hyperpure (B2B supply to restaurants)</td>
          </tr>
          <tr>
            <td>Tell me it's a duopoly</td>
            <td>The two giants keep buying or building the <i>same adjacency: quick-commerce + dining-out + supply chain</i>. When rivals converge on strategy, competition shifts to execution: ETAs, ad-load, dark-store density.</td>
            <td>…</td>
          </tr>
        </tbody>
      </table>
      <p className="logline">
        <b>PM reading of the table:</b> both companies are racing to own "everything between you and food."
        When two market leaders make identical strategic bets, the differentiator that matters next is not features
        everyone copies - it's the gaps <i>neither sees as revenue</i> (section 7).
      </p>

      <h2>3 · Same flows, run on both - the field study</h2>
      <p>
        Both apps pass nearly identical flows. The interesting data lives in how each handles the
        <i> edges</i>: peak-hour ETAs, wrong addresses, refunds, customer service, and the moment something
        goes wrong with a ₹300 dinner.
      </p>
      <table>
        <tbody>
          <tr>
            <th>Flow</th>
            <th>What I compare</th>
            <th>Status</th>
          </tr>
          <tr>
            <td>Search &amp; discovery</td>
            <td>Ads vs organic results (count sponsored listings above the fold); filter quality; dish vs restaurant search</td>
            <td>Desk-level analysis done - field validation scheduled in the next study round</td>
          </tr>
          <tr>
            <td>Cart &amp; checkout</td>
            <td>Fee transparency (itemised? surge disclosed upfront?); group ordering; schedule-ahead support</td>
            <td>Desk-level analysis done - field validation scheduled in the next study round</td>
          </tr>
          <tr>
            <td>Live tracking &amp; ETA honesty</td>
            <td>Promise vs reality on peak-hour orders (promised time vs delivered time, recorded per order)</td>
            <td>Early data: Swiggy over-promised (30-35 → ~40); Zomato's wider band landed in-range. New capture: the tracker chip froze at <b>"5 min away"</b> for 15+ minutes while the order wasn't moving - and support gave no reason</td>
          </tr>
          <tr>
            <td>When it goes wrong</td>
            <td>Wrong/missing item, refund speed, chat quality, how each app treats the "angry at 9pm" user</td>
            <td>Swiggy: 2 runs - failure deflected to restaurant + refund-as-coupon; Zomato: email-only deflection, no human reached. Platform ownership missing on both sides</td>
          </tr>
          <tr>
            <td>Post-order loop</td>
            <td>Do they learn my preferences for MY benefit - or only to sell me better ads?</td>
            <td>Desk-level analysis done - field validation scheduled in the next study round</td>
          </tr>
        </tbody>
      </table>

      <h2>4 · Early field observations (raw, captured at point of use)</h2>
      <p className="logline">
        Rule from case study #1 applies: capture within minutes of the moment. Entries below are
        reproduced with the author's original wording - facts first, feelings second.
      </p>

      <h3>Field entry 1 - Swiggy, peak-hour order (+ the failure test, triggered organically)</h3>
      <p>
        8:41 pm · red sauce pasta + veg sandwich. Promised <b>30-35 min</b>, delivered in <b>~40 min</b>.
        Checkout showed <b>₹135 in fees, no surprise charges</b>; discount coupon applied. Taste below par for the pasta.
      </p>
      <p>
        <b>The failure experience</b> (complaint filed the same evening): support bot first; on "issue not
        resolved", a human representative was queued - <b>~8 minutes of waiting</b>; the representative's
        final word: "we cannot do anything in such issues as these are in the hands of restaurants" - and
        the chat was <b>closed from their end</b>.
      </p>
      <p>
        <b>Author's field observation (PM lens):</b> an 8-minute support queue is already customer-hostile at the
        highest-emotion moment of a food order. Worse, the deflection is broken customer logic:
        <i> "as a consumer ordering through a third-party app, I file the complaint in that app - I'm least
        bothered about the restaurant's dealings behind it; I rely on Swiggy for resolution."</i> The resolution
        duty belongs to the platform, which can recover costs from the restaurant off-stage. Deflection
        language should never reach the user.
      </p>

      <h3>Field entry 2 - Zomato, peak-hour order</h3>
      <p>
        8:37 pm · sweet corn &amp; paneer pizza. Promised 40-45 min, arrived 9:04 - <b>within the band</b>.
        No fee surprises. Friction: the pizza was <b>not cut into slices</b> - small, daily, exactly the kind of
        detail users notice and neither app's post-order flow asks about.
      </p>

      <h3>Field entry 3 - Zomato, an earlier order (before this study)</h3>
      <p>
        A prior order (Maggi, UPI payment) never arrived - yet the app status flipped to <b>"Delivered"</b>.
        The delivery partner had <b>blocked</b> the author's calls; the restaurant didn't answer; support's
        stance: "the order shows delivered; if you have a problem, mail us within 24 hours." The mail was sent -
        <i> "still it was of no use. They didn't accept that it was not delivered."</i>
      </p>
      <p>
        <b>PM lens:</b> a false "Delivered" status is the most trust-destroying event in delivery commerce:
        the user paid, waited for nothing, and carried the proof burden against the platform's own status
        record.
      </p>

      <h3>Field entry 4 - Swiggy, second failure test: the refund that wasn't</h3>
      <p>
        Ordered bhindi fry sabzi; received a different dry-fry thali. Help-desk outcome: a generalized coupon of
        roughly the same order value - usable anywhere on Swiggy, <b>but with only 7-day validity</b>.
      </p>
      <p>
        Applied on the next order: the coupon redeemed, but the <b>effective post-coupon price barely moved</b>
        from the item's normal listed price. The credit's face value got eaten by inflated menu pricing - so a
        "full refund coupon" felt, in the user's pocket, like a small discount off a higher price.
      </p>
      <p>
        <b>PM lens:</b> compensation is a product surface, not a support cost. A time-boxed coupon measured
        against inflated menu bases is not restitution - it's a re-acquisition coupon wearing a refund's clothes.
        The author's felt refund rounded to almost zero - and trust follows felt value, not face value. Instant,
        flat credit (or refund to the original payment method) for quality failures would cost little more and
        feel nothing alike.
      </p>

      <h3>Field entry 5 - Zomato, the support channel that never opens</h3>
      <p>
        Every complaint attempt follows one script: "sorry for the inconvenience - please mail us." The mail
        channel answers late or never. Author's line for the record: <i>"Zomato is giving discounts, coupon
        codes - but it is not working properly over support."</i>
      </p>
      <p>
        <b>PM lens:</b> both giants run flawless discount machinery at checkout and starved support channels the
        moment something breaks. Discounts protect <i>acquisition</i>; support protects <i>retention</i> - and the
        second surface has been left unpriced. In this study's data: Swiggy at least reaches a human (eight
        minutes, then a denial); Zomato never reaches anyone at all. Neither takes ownership as the platform.
      </p>

      <h3>Field entry 6 - the tracker that stops telling the truth</h3>
      <p>
        While tracking an order, the chip shows <b>"5 minutes away"</b> - and stays at 5 minutes for
        <b> 15+ minutes</b> while the order isn't moving. To a hungry customer watching that screen, one
        frozen detail reads as <b>cheating</b> - not as a delay.
      </p>
      <p>
        On checking with help support about exactly this, the answer was: <i>"sorry, your order is delayed -
        we will try to ship it as soon as possible."</i> No reason. No revised time. The only two questions
        a customer has in that moment - <b>"why did the tracker lie to me?"</b> and <b>"when is it really
        coming?"</b> - both stay unanswered.
      </p>
      <p>
        <b>PM lens:</b> show <b>exact, real timing inside tracking</b> - even when the delay exists because
        of xyz reason. A delay stated with its cause ("rider stuck in rain near you - new ETA 25 min")
        keeps trust; a frozen "5 minutes" manufactures anxiety and ends in betrayal. The frustration comes
        from uncertainty, not from the delay itself - and clarity inside tracking reduces that frustration
        more than any coupon offered after it.
      </p>

      <h2>5 · Gap analysis: what NEITHER has built</h2>
      <p>
        Declared as <b>hypotheses</b> - each one gets field-tested during the study before I'll stand behind it.
        (Case study #1's rule: pre-register, then verify.)
      </p>
      <ol>
        <li>
          <b>The peak-hour honesty layer.</b> Both apps quote optimistic ETAs and bury surge fees late in checkout.
          Feature proposal: a probability band ("Friday 9pm delivery: ~45 min ± 10, surge ₹25 - shown before you
          build the cart") - trading a short-term conversion dip for long-term trust. Neither has dared, because
          ads and surge are monetization; honesty is not.
          <b> Field capture (Week 3):</b> the stall isn't only at quote time - the tracking chip itself froze
          at "5 minutes away" for 15+ minutes on a live order (field entry 6). So the honesty layer must cover
          the tracking moment too: live truth while the order is moving, not just the promise at checkout.
        </li>
        <li>
          <b>The user-owned preference engine.</b> Both platforms learn enormous amounts about me - and spend it
          almost entirely on <i>their</i> monetization (sponsored listings shaped by my behavior). Missing: the
          "for me" loop - persistent diet/allergy profiles that actually filter menus, and a personal memory of
          my failures ("never order biryani from X at 9pm on a Friday"). Data spent on the user, not just the ad
          marketplace.
        </li>
        <li>
          <b>Routine baskets &amp; meal planning.</b> Weekly staples are re-ordered from scratch every time.
          Missing: a scheduled recurring basket ("same 6 items every Monday evening") and a light meal-planning
          view tying the week's dinners to one checkout. Quick-commerce's dark stores make this cheap to build -
          neither has made it central.
        </li>
      </ol>
      <p className="todo">
        Verification plan: each gap gets checked inside the field study (does an equivalent feature already
        exist? does my observation hold across both apps?) and the section above gets rewritten with the
        surviving set - plus anything the field study surfaces that my desk list missed.
      </p>

      <h2>6 · If I were the PM</h2>
      <h3>Top 3 - if I were the PM</h3>
      <ol>
        <li><b>Platform owns resolution - never defect to the restaurant.</b> The contract is with the app; the user should never hear "restaurants' issue." Refunds resolve on-platform and are recovered from restaurants off-stage. For money-loss cases (undelivered items, payment debited): a live human inside <b>2 minutes</b> - eight-minute queues at the highest-emotion moment convert angry users into churned ones.</li>
                  <b>Fair, transparent recovery - the author's refund framework, designed in four layers from field data.</b> Compensation is where consumer trust is won or lost, so this isn't one policy - it's a layered system:
          <ul>
            <li><b>Layer 1 - the validity check.</b> Before any refund, a quality-check by the support agent: is the complaint literally valid or not? No blind refunds in either direction - and no deflection either (field entry 1: "restaurant's issue" is not an answer).</li>
            <li><b>Layer 2 - engagement-tiered quantum.</b> Once validated, the refund amount scales with the customer's relationship to the platform: frequent users (3-4 orders a week) get 75-80% of order value instantly; lighter users (once a week) get 40-45%. The platform repays loyalty with speed and coverage, not just money.</li>
            <li><b>Layer 3 - the fraud shield.</b> Complaint history drives a background check: frequent complainers get pattern-verified, and accounts raising fake complaints are warned and moved to a red-zone before refunds continue - so generosity to real victims never gets gamed.</li>
            <li><b>Layer 4 - delivery mechanics.</b> Refunds land as instant app-credit at face value (or original payment method) - never as expiring coupons discounted off inflated menu bases (field entry 4).</li>
          </ul>
          One tension I hold honestly: my instinct says the user-visible refund for the same failure should stay equal regardless of order frequency - so Layer 2 must read as <i>speed and goodwill tiering</i>, never as justice being sold to frequent buyers. Where that line sits is a design judgment worth an A/B test.
        <li><b>Spend on the recovery surface what you spend on coupons.</b> Both giants run flawless discount machinery at checkout and starve the moment of recovery. The "for me" preference loop (diet/allergy profiles that actually filter menus) and a peak-hour honesty layer are cheap on modern stacks - unbuilt because recovery isn't priced into the org. Price it.</li>
      </ol>
      <p className="logline">
        Every recommendation traces to field evidence: (1) Swiggy's bot → 8-min human wait → deflection; (2) the
        refund-as-coupon case - 7-day validity, face value eaten by inflated menu pricing; (3) Zomato's email-only
        channel - "discounts work, support doesn't." The four-layer refund framework in (2) is designed by the
        author from those cases: validity check → engagement-tiered quantum → fraud shield → instant delivery.
      </p>

      <h2>7 · Build log</h2>
      <p className="logline">A decision log - every event in build order, by week and type. The raw trail: <a href="https://github.com/himangisharma111-bot/portfolio">GitHub commits</a>.</p>
      <table>
        <tbody>
          <tr><th>Week</th><th>Event</th><th>Type</th></tr>
          <tr><td>3</td><td>Case study opened: dual-usage field-study format set; business-model research published; 3 gap hypotheses pre-registered</td><td>Structure</td></tr>
          <tr><td>3</td><td>Captures 1-3: Swiggy failure test (bot → 8-min human → deflection), Zomato ETA in-band, earlier undelivered case (pre-study)</td><td>Field data</td></tr>
          <tr><td>3</td><td>Captures 4-5: refund-as-coupon (7-day validity, face value eaten by inflated pricing); Zomato email-only deflection → platform-owns-resolution thesis</td><td>Field data</td></tr>
          <tr><td>3</td><td>Capture 6: tracker chip stalled at "5 min away" for 15+ minutes; support gave no reason</td><td>Field data</td></tr>
          <tr><td>3</td><td>Study closed (6 captures): synthesis + "If I were the PM" top-3 published; 4-layer refund framework designed from field data</td><td>Decision</td></tr>
          <tr><td>Next</td><td>Field validation of flows not captured this round (search, checkout, post-order loop)</td><td>Plan</td></tr>
        </tbody>
      </table>
    </div>
  );
}
