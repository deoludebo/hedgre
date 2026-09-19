const pathways = [
  { code: "01", name: "Cybersecurity", status: "Now enrolling" },
  { code: "02", name: "AI & Automation", status: "Coming soon" },
  { code: "03", name: "Software Engineering", status: "Coming soon" },
  { code: "04", name: "Cloud & Data", status: "Coming soon" },
];

const proof = ["Practical labs", "AI learning support", "ProctorEdge verified"];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <header className="nav shell">
          <a className="brand" href="#top" aria-label="Hedgre home">
            <span className="brand-mark"><img src="/hedgre-logo.png" alt="" /></span>
            <span>HEDGRE</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#programmes">Programmes</a>
            <a href="#model">How it works</a>
            <a href="#enterprise">For enterprise</a>
          </nav>
          <a className="nav-cta" href="mailto:admissions@hedgre.com">Talk to admissions <span>↗</span></a>
        </header>

        <div className="contour contour-one" aria-hidden="true" />
        <div className="contour contour-two" aria-hidden="true" />

        <div className="hero-content shell">
          <p className="eyebrow"><span className="dot" /> Hedgre Institute / Abuja + online</p>
          <h1>Learn the work.<br /><em>Lead</em> what&apos;s next.</h1>
          <div className="hero-lower">
            <p className="intro">A new kind of professional education institution—built around practice, intelligent guidance and work the world can verify.</p>
            <a className="button button-light" href="#programmes">Explore programmes <span>→</span></a>
          </div>
        </div>

        <div className="hero-foot shell">
          <span>Independent learning</span><i /> <span>Weekend labs</span><i /> <span>Verified outcomes</span>
          <span className="scroll">Scroll to discover <b>↓</b></span>
        </div>
      </section>

      <section className="statement shell" id="model">
        <div className="section-label">01 / THE HEDGRE WAY</div>
        <div>
          <p className="kicker">Not another training centre.</p>
          <h2>Serious careers are not made by watching.</h2>
          <p className="body-copy">Hedgre brings together structured learning, high-stakes practical labs and an AI tutor that meets you where you are. You build fluency by doing the work—not just studying it.</p>
          <div className="proof-row">{proof.map((item) => <span key={item}>{item} <b>✦</b></span>)}</div>
        </div>
      </section>

      <section className="programmes" id="programmes">
        <div className="programmes-top shell">
          <div className="section-label">02 / EXPLORE YOUR PATH</div>
          <div><p className="kicker">Technology education for consequential work.</p><h2>Choose the frontier<br />you&apos;re ready to enter.</h2></div>
        </div>
        <div className="pathway-list shell">
          {pathways.map((pathway, index) => (
            <a href={index === 0 ? "mailto:admissions@hedgre.com?subject=Cybersecurity%20admissions" : "#programmes"} className={`pathway ${index === 0 ? "active" : ""}`} key={pathway.code}>
              <span className="path-code">{pathway.code}</span>
              <span className="path-name">{pathway.name}</span>
              <span className="path-status">{pathway.status}</span>
              <span className="path-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="cyber shell">
        <div className="cyber-panel">
          <div className="grid-lines" aria-hidden="true" />
          <div className="cyber-copy">
            <p className="eyebrow"><span className="dot" /> First cohort / Cybersecurity</p>
            <h2>Defend systems<br />that <em>matter.</em></h2>
            <p>Begin with our hands-on cybersecurity pathway: theory on your schedule, practical labs every weekend, and a real environment to learn in.</p>
            <a className="button button-dark" href="mailto:admissions@hedgre.com?subject=Cybersecurity%20admissions">Request a prospectus <span>→</span></a>
          </div>
          <div className="cyber-fact"><span>Learning mode</span><strong>Hybrid</strong><small>Online theory + practical Saturday labs</small></div>
          <div className="cyber-fact fact-two"><span>Assessment</span><strong>Verified</strong><small>Practical assessments through ProctorEdge</small></div>
          <div className="cyber-emblem" aria-hidden="true">H</div>
        </div>
      </section>

      <section className="enterprise" id="enterprise">
        <div className="shell enterprise-inner">
          <p className="section-label">03 / FOR TEAMS</p>
          <h2>Build capability<br />where it counts.</h2>
          <div><p>Custom bootcamps and executive workshops for teams navigating a changing technical landscape.</p><a href="mailto:hello@hedgre.com?subject=Enterprise%20learning" className="text-link">Start a conversation <span>↗</span></a></div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><img src="/hedgre-logo.png" alt="" /></span><span>HEDGRE</span></a>
        <p>Professional education for what&apos;s next.</p>
        <p>© 2026 Hedgre Institute</p>
      </footer>
    </main>
  );
}


