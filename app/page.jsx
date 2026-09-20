import TrackSlider from "./TrackSlider";
import HeroSlider from "./HeroSlider";
import { NewsStrip, EventsStrip } from "./HeroStrips";

const ADMISSIONS = "mailto:admissions@hedgre.com";
const ENTERPRISE = "mailto:hello@hedgre.com?subject=Enterprise%20learning";

const heroSlides = [
  {
    image: "/hero/hero-1.jpg", focus: "70% 30%",
    kicker: "Cybersecurity · Enrolling now",
    title: ["Looking for", "a Career in Cyber?"],
    body: "Here is how Hedgre students in London learn defence — weeknights on theory, Saturdays on the lab bench.",
    cta: "Full story", href: "#apply", note: "Fee on application · instalments",
  },
  {
    image: "/hero/hero-2.jpg", focus: "60% 40%",
    kicker: "Hedgre Labs",
    title: ["A working range,", "not a screenshot of one."],
    body: "Attacker tooling on one side, a defended Windows domain and Wazuh monitoring on the other. You break it, you see it, you fix it.",
    cta: "Inside the lab", href: "#labs",
  },
  {
    image: "/hero/hero-3.jpg", focus: "65% 35%",
    kicker: "Hedgre Professional",
    title: ["Twelve weeks", "to a new role."],
    body: "Financial crime operations, digital project delivery and operations analytics — short pathways built around the work employers actually review.",
    cta: "See the pathways", href: "#professional",
  },
  {
    image: "/hero/hero-4.jpg", focus: "50% 40%",
    kicker: "Hedgre for Enterprise",
    title: ["Train the team", "you already have."],
    body: "Closed cohorts of up to 25, delivered on campus or on your site, assessed and credentialed the same way as our open programmes.",
    cta: "Talk to us", href: "#enterprise",
  },
  {
    image: "/hero/hero-5.jpg", focus: "70% 40%",
    kicker: "Where this goes",
    title: ["Many countries.", "One AI tutor."],
    body: "The same lesson teaches a student in London, Dublin or Lagos — adapted to them, with instructors kept where they matter: the lab bench.",
    cta: "Our approach", href: "#ambition",
  },
];

const news = [
  { tag: "Cyb", title: "Wazuh detections, live", body: "Saturday cohort builds a full alerting pipeline against a compromised domain...", date: "Sat, 03 Oct 2026" },
  { tag: "Lab", title: "The range doubles in size", body: "Two new segments join the lab so teams can attack and defend at the same time...", date: "Fri, 25 Sep 2026" },
  { tag: "Cer", title: "UK-issued certificates", body: "Hulkpage UK Limited becomes the issuing entity for every Hedgre credential...", date: "Mon, 14 Sep 2026" },
  { tag: "Ent", title: "A closed public-sector cohort", body: "Twenty-five council IT staff start the twelve-week defence programme in November...", date: "Tue, 08 Sep 2026" },
];

const events = [
  { title: ["Open Lab Evening", "Capture the Flag"], when: "Tue, 06 Oct 2026 / 18:00", where: "Hedgre Labs, London", price: "Free", image: "/hero/hero-2.jpg", focus: "62% 40%", href: `${ADMISSIONS}?subject=Open%20Lab%20Evening` },
  { title: ["Cyber Careers Clinic", "CV and interview review"], when: "Sat, 10 Oct 2026 / 12:00 – 18:00", where: "Hedgre Institute, London", price: "Free", image: "/tracks/track-2.jpg", focus: "50% 25%", href: `${ADMISSIONS}?subject=Cyber%20Careers%20Clinic` },
  { title: ["Employer Showcase", "Blue-team hiring panel"], when: "Wed, 21 Oct 2026 / 17:30", where: "Hedgre Institute, London", price: "Free · registration required", image: "/tracks/track-1.jpg", focus: "60% 35%", href: `${ADMISSIONS}?subject=Employer%20Showcase` },
];

const tracks = [
  { n: "01", name: "Cybersecurity", live: true, image: "/tracks/track-1.jpg", focus: "60% 35%", body: "Blue-team foundations, network and endpoint defence, SIEM monitoring on Wazuh, Active Directory attack and defence, CTF-style exercises.", cta: "Apply →", href: `${ADMISSIONS}?subject=Cybersecurity%20application` },
  { n: "02", name: "Artificial Intelligence", image: "/tracks/track-2.jpg", focus: "50% 15%", body: "Applied machine learning, model evaluation and the practical engineering of AI systems for teams that have to ship them." },
  { n: "03", name: "Software Engineering", image: "/tracks/track-3.jpg", focus: "55% 35%", body: "Fundamentals, version control, testing and delivery practice, built around code review rather than tutorial completion." },
  { n: "04", name: "Cloud", image: "/tracks/track-4.jpg", focus: "50% 30%", body: "Linux administration, networking, infrastructure provisioning and the operational habits cloud roles are actually hired for." },
  { n: "05", name: "Data Analytics", image: "/tracks/track-5.jpg", focus: "60% 40%", body: "SQL, modelling and reporting work taken from real operational datasets, assessed on the analysis rather than the tooling." },
];

const professionalPathways = [
  {
    n: "P01",
    name: "Financial Crime Operations",
    role: "KYC / AML / CDD Analyst",
    body: "Twelve weeks of customer-risk assessment, due diligence, screening, alert investigation and defensible casework. Build a portfolio around the work a financial-crime operations team actually reviews.",
    signal: "KYC · CDD · sanctions · casework",
  },
  {
    n: "P02",
    name: "Digital Project Delivery",
    role: "PMO / Project Delivery Analyst",
    body: "Learn how digital work moves: Agile and Scrum in practice, Jira, RAID logs, reporting, stakeholder communication and governance—applied to one assessed transformation project.",
    signal: "Agile · Scrum · Jira · PMO",
  },
  {
    n: "P03",
    name: "Data & Operations Analytics",
    role: "Operations / Junior Data Analyst",
    body: "Work from messy operational data to a clear decision: Excel, SQL, Power BI and reporting, with a portfolio built for roles in financial services and growing teams.",
    signal: "Excel · SQL · Power BI · reporting",
  },
];

const steps = [
  { n: "01", title: "Theory, asynchronously", body: "Structured lessons, recorded demonstrations and reading you work through around a full-time job. Nothing in the lab session is spent on slides." },
  { n: "02", title: "Weekend labs on campus", body: "Live instructor sessions, guided simulations, incident exercises and CTF-style challenges run against the Hedgre lab environment." },
  { n: "03", title: "Assessment and credential", body: "Written tests and practical assessments are delivered, proctored, graded and verified on ProctorEdge Assess. The credential records what you did, not attendance." },
];

const stack = [
  ["Kali Linux", "Offensive tooling"],
  ["Ubuntu", "Server & hardening"],
  ["Active Directory", "Windows domain"],
  ["Wazuh", "SIEM & detection"],
];

const ledger = [
  ["Assessment", "ProctorEdge Assess", "Tests, practical assessments, remote invigilation, grading and verification."],
  ["Certification", "Hulkpage UK Limited", "UK-registered issuing entity for Hedgre certificates."],
  ["Instruction", "Hedgre Institute", "Curriculum, instructors, labs and career support."],
];

const offers = [
  ["Corporate bootcamps", "Closed cohorts of up to 25, delivered on campus or on your site, assessed and credentialed the same way."],
  ["Executive workshops", "One and two-day sessions for leadership on security posture, risk and what to ask your own technical teams."],
  ["Government & public sector", "Written for UK procurement, with attendance, assessment records and verifiable credentials per participant. Apprenticeship-levy and framework routes on request."],
];

const family = [
  ["Hedgre Institute", "Programmes & cohorts"],
  ["Hedgre Labs", "Practical environment"],
  ["Hedgre Professional", "Short-form upskilling"],
  ["Hedgre for Enterprise", "Organisations"],
  ["ProctorEdge", "Assessment infrastructure"],
];

const menus = [
  {
    label: "Training",
    items: [
      ["Cybersecurity", "#programs"],
      ["Artificial Intelligence", "#programs"],
      ["Software Engineering", "#programs"],
      ["Cloud", "#programs"],
      ["Data Analytics", "#programs"],
      ["Hedgre Professional", "#professional"],
    ],
  },
  {
    label: "Solutions",
    items: [
      ["Corporate bootcamps", "#enterprise"],
      ["Executive workshops", "#enterprise"],
      ["Government & public sector", "#enterprise"],
      ["Talk to us about a cohort", ENTERPRISE],
    ],
  },
  {
    label: "Our Approach",
    items: [
      ["The hybrid model", "#model"],
      ["Hedgre Labs", "#labs"],
      ["Credentials & assessment", "#credentials"],
      ["Where this goes", "#ambition"],
    ],
  },
  {
    label: "Resources",
    items: [
      ["News", "#news"],
      ["Events", "#events"],
      ["Download the syllabus", `${ADMISSIONS}?subject=Syllabus%20request`],
      ["Admissions", "#apply"],
    ],
  },
];

const regions = [
  ["gb", "UK"],
  ["ng", "Nigeria"],
  ["ca", "Canada"],
];

function Chevron() {
  return (
    <svg className="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
  );
}

function Flag({ code }) {
  return <img className="flag" src={`/flags/${code}.svg`} width="20" height="20" alt="" />;
}

function Menu({ label, items, className = "", trigger }) {
  return (
    <div className={`menu ${className}`}>
      <button type="button" className="menu-btn" aria-haspopup="true">{trigger ?? label}<Chevron /></button>
      <ul className="menu-panel">
        {items.map(([name, href, code]) => (
          <li key={name}><a href={href}>{code && <Flag code={code} />}{name}</a></li>
        ))}
      </ul>
    </div>
  );
}

function Brand({ sub = true }) {
  return (
    <a className="brand" href="#top" aria-label="Hedgre home">
      <span className="brand-mark"><img src="/hedgre-logo.png" alt="" /></span>
      <span className="brand-text">
        <span className="brand-name">Hedgre</span>
        {sub && <span className="brand-sub">Institute</span>}
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <header className="nav">
          <Brand />
          <nav className="nav-links" aria-label="Primary navigation">
            <Menu
              className="region"
              label="Region"
              trigger={<><Flag code="gb" />UK</>}
              items={regions.map(([code, name]) => [name, "#top", code])}
            />
            {menus.map((m) => <Menu key={m.label} label={m.label} items={m.items} />)}
          </nav>
          <div className="nav-tools">
            <a href="#programs" aria-label="Search">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            </a>
            <a href="#programs" className="burger" aria-label="Menu"><span /><span /><span /></a>
          </div>
        </header>

        <HeroSlider slides={heroSlides} />

        <NewsStrip items={news} />
        <EventsStrip items={events} />
      </section>

      <section id="programs" className="wrap section" style={{ paddingBottom: 20 }}>
        <div className="head-split">
          <div>
            <span className="eyebrow">Programmes</span>
            <h2 className="display">Five career tracks. One is open, the rest are in build.</h2>
          </div>
          <p>Every track follows the same structure: asynchronous theory, weekend practical labs, invigilated assessment, credential. We open a track only when the lab environment behind it is real.</p>
        </div>
        <TrackSlider tracks={tracks} admissions={ADMISSIONS} />
        <aside className="placement">
          <div>
            <h3>Not sure which track fits the role you want?</h3>
            <p>Book a fifteen-minute placement call with an instructor.</p>
          </div>
          <a className="caps-link" href={`${ADMISSIONS}?subject=Placement%20call`}>Book a call →</a>
        </aside>
      </section>

      <section id="model" className="wrap section model">
        <span className="eyebrow">The hybrid model</span>
        <h2 className="display">Learn during the week. Prove it on Saturday.</h2>
        <div className="steps">
          {steps.map((s) => (
            <div className="step" key={s.n}>
              <span className="num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="professional" className="professional">
        <div className="wrap section">
          <div className="head-split">
            <div>
              <span className="eyebrow">Hedgre Professional</span>
              <h2 className="display">Career pathways for the work behind trust, risk and delivery.</h2>
            </div>
            <p>These are role-led programmes, not a loose catalogue of certificates. Each pathway combines guided study, AI tutoring, realistic scenarios, assessed work and a portfolio for the role you want next.</p>
          </div>
          <div className="professional-grid">
            {professionalPathways.map((pathway) => (
              <article className="professional-card" key={pathway.n}>
                <div className="track-top">
                  <span className="label">Pathway {pathway.n}</span>
                  <span className="pill">Waitlist open</span>
                </div>
                <p className="professional-role">{pathway.role}</p>
                <h3>{pathway.name}</h3>
                <p>{pathway.body}</p>
                <span className="skill-line">{pathway.signal}</span>
                <a className="caps-link" href={`${ADMISSIONS}?subject=${encodeURIComponent(`${pathway.name} waitlist`)}&body=${encodeURIComponent(`Please add me to the Hedgre Professional waitlist for ${pathway.name}.\n\nCurrent role:\nTarget role:\n`)}`}>Join the waitlist →</a>
              </article>
            ))}
          </div>
          <p className="professional-note">Hedgre delivers practical career preparation. References to Agile, Scrum, PRINCE2, KYC or AML describe the skills studied; they do not imply an official qualification or provider affiliation.</p>
        </div>
      </section>

      <section id="labs" className="labs">
        <div className="wrap">
          <div className="labs-grid">
            <div className="labs-copy">
              <span className="eyebrow on-dark">Hedgre Labs</span>
              <h2 className="display">A working environment, not a screenshot of one.</h2>
              <p className="lede">Students get accounts on a live range: attacker tooling on one side, a defended Windows domain and monitoring stack on the other, reachable from home during the week and on the bench at weekends. Exercises break things on purpose, and you are the one who has to see it happen.</p>
              <div className="stack">
                {stack.map(([name, role]) => (
                  <div key={name}><b>{name}</b><small>{role}</small></div>
                ))}
              </div>
            </div>
            <div className="labs-photo" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section id="credentials" className="wrap section">
        <div className="two-col">
          <div>
            <span className="eyebrow">Credentials</span>
            <h2 className="display">Assessed on infrastructure built for examinations.</h2>
            <p className="lede">Hedgre certificates are issued in the United Kingdom by Hulkpage UK Limited, a UK-registered company, so a UK employer is contracting with a UK counterparty and hiring against a credential they can check.</p>
            <p className="lede">Hedgre does not build assessment technology. Every test, practical and grade runs on ProctorEdge Assess — the invigilation and credentialing platform used for high-stakes examinations — so what the certificate records is verified work, not attendance.</p>
          </div>
          <div className="ledger">
            {ledger.map(([label, name, body]) => (
              <div key={label}><span className="label">{label}</span><b>{name}</b><p>{body}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="enterprise" className="enterprise">
        <div className="wrap">
          <div className="head-split">
            <div>
              <span className="eyebrow on-forest">Hedgre for Enterprise</span>
              <h2 className="display">Train the team you already have.</h2>
            </div>
            <p>The cybersecurity model was proven with public-sector IT staff. The same delivery runs as a closed programme for your department or team, scheduled around your operations.</p>
          </div>
          <div className="offers">
            {offers.map(([title, body]) => (
              <div key={title}><h3>{title}</h3><p>{body}</p></div>
            ))}
          </div>
          <a className="btn-paper" href={ENTERPRISE}>Talk to us about a cohort</a>
        </div>
      </section>

      <section id="ambition" className="wrap section ambition">
        <div className="two-col">
          <div>
            <span className="eyebrow">Where this goes</span>
            <h2 className="display">One lesson. Many countries. An AI tutor in between.</h2>
            <p className="lede">Weekend labs do not scale by hiring more instructors. Hedgre is building an AI tutor layer over its curriculum: scripted lessons, screen-recorded demonstrations, narrated delivery, and a tutor that answers a student&apos;s question at the moment they are stuck.</p>
            <p className="lede">The same underlying lesson then teaches a student in London, Dublin or Lagos, with the explanation and language adapted to them — without re-recording the course. Instructors stay where they matter: the lab bench.</p>
          </div>
          <div className="family">
            {family.map(([name, role]) => (
              <div key={name}><b>{name}</b><span>{role}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="apply">
        <div className="wrap">
          <div className="apply-copy">
            <h2>The next cybersecurity batch takes 25 students.</h2>
            <p>Applications are reviewed on a rolling basis. Tell us where you are now and which role you are aiming at.</p>
          </div>
          <div className="apply-actions">
            <a className="btn-dark" href={`${ADMISSIONS}?subject=Cybersecurity%20application`}>Start an application</a>
            <a className="btn-ghost" href={`${ADMISSIONS}?subject=Syllabus%20request`}>Download the syllabus</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Brand sub={false} />
            <p>Career education, labs and credentials. Delivered in London, certified in the United Kingdom by Hulkpage UK Limited.</p>
          </div>
          <div className="footer-col">
            <span className="label">Programmes</span>
            {tracks.map((t) => <a href="#programs" key={t.n}>{t.name}</a>)}
            <a href="#professional">Hedgre Professional</a>
          </div>
          <div className="footer-col">
            <span className="label">Institute</span>
            <a href="#model">How it works</a>
            <a href="#labs">Hedgre Labs</a>
            <a href="#credentials">Credentials</a>
            <a href="#enterprise">For Enterprise</a>
          </div>
          <div className="footer-col">
            <span className="label">Contact</span>
            <a href={ADMISSIONS}>Admissions</a>
            <a href={ENTERPRISE}>Corporate training</a>
            <a href="https://institute.proctoredge.com">institute.proctoredge.com</a>
          </div>
        </div>
        <div className="wrap footer-legal">
          <div>
            <span>© 2026 Hedgre. Assessment infrastructure by ProctorEdge.</span>
            <span>Hedgre is a trading name of Hulkpage UK Limited, registered in England and Wales.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
