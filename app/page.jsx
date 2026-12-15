import TrackSlider from "./TrackSlider";
import HeroSlider from "./HeroSlider";
import { NewsStrip, EventsStrip } from "./HeroStrips";

const ADMISSIONS = "mailto:admissions@hedgre.com";
const ENTERPRISE = "mailto:hello@hedgre.com?subject=Enterprise%20learning";

const heroSlides = [
  {
    image: "/hero/hero-1.jpg", focus: "70% 30%",
    kicker: "Cybersecurity · January batch open",
    title: ["Looking for", "a Career in Cyber?"],
    body: "Classes start on Monday 25 January 2027. Theory on weeknights, labs at weekends: online, in Abuja or in Lagos.",
    cta: "Fees and dates", href: "#fees", note: "₦390,000 in Nigeria · £400 in the UK",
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
    title: ["Twelve weeks of", "practical training."],
    body: "Financial crime operations, digital project delivery and operations analytics — short pathways built around the work employers actually review.",
    cta: "See the pathways", href: "#professional",
  },
  {
    image: "/hero/hero-4.jpg", focus: "50% 40%",
    kicker: "Hedgre for Enterprise",
    title: ["Train the team", "you already have."],
    body: "Closed cohorts of up to 25, delivered online, at our labs or on your site, assessed and credentialed the same way as our open programmes.",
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
  { tag: "Cyb", title: "January batch is open", body: "Twelve teaching weeks of practical cyber defence. Classes start on Monday 25 January 2027.", date: "Apply by 20 January 2027", href: "#fees" },
  { tag: "Lab", title: "Labs online, in Abuja and in Lagos", body: "Join the weekend labs from home, or work through them in person in Abuja or Lagos.", date: "From January 2027", href: "#labs" },
  { tag: "Fee", title: "Fees for every region", body: "₦390,000 in Nigeria and £400 in the UK for the January batch, with prices for other countries.", date: "Until 20 January 2027", href: "#fees" },
  { tag: "Ldn", title: "London labs are coming", body: "In-person labs in London are planned for 2027. UK students can join online from January.", date: "Planned for 2027", href: "#fees" },
];

const events = [
  { title: ["Information Session", "Meet the team, ask questions"], when: "Sat, 09 Jan 2027", where: "Online", price: "Free", image: "/tracks/track-2.jpg", focus: "50% 25%", href: `${ADMISSIONS}?subject=Information%20session%209%20January` },
  { title: ["Cybersecurity", "January batch starts"], when: "Mon, 25 Jan 2027", where: "Online, Abuja and Lagos", price: "₦390,000 in Nigeria · £400 in the UK", image: "/hero/hero-2.jpg", focus: "62% 40%", href: `${ADMISSIONS}?subject=Cybersecurity%20application%20January%202027` },
  { title: ["Three-day Masterclass", "Register your interest"], when: "Thu, 25 – Sat, 27 Feb 2027", where: "Location confirmed on registration", price: "₦100,000 in Nigeria · £95 in the UK", image: "/tracks/track-1.jpg", focus: "60% 35%", href: `${ADMISSIONS}?subject=Three-day%20masterclass` },
];

// Prices depend on where the student lives. January 2027 batch only.
const fees = [
  ["Nigeria", "₦390,000", "40% off the ₦650,000 standard fee."],
  ["Rest of Africa", "$300", "January 2027 price."],
  ["United Kingdom", "£400", "January 2027 price."],
  ["Eurozone", "€475", "January 2027 price."],
  ["US, Canada and other countries", "$500", "January 2027 price."],
];

// Nigeria only. Each payment includes a 1% instalment fee.
const instalments = [
  ["First payment · by 20 January", "₦151,500"],
  ["Second payment · by 20 February", "₦121,200"],
  ["Third payment · by 20 March", "₦121,200"],
  ["Total", "₦393,900"],
];

const batchDates = [
  ["Online information session", "Sat 9 January"],
  ["Applications close", "Wed 20 January"],
  ["Entry assessment completed by", "Fri 22 January"],
  ["Online orientation", "Sat 23 January"],
  ["Classes start", "Mon 25 January"],
  ["Easter break", "22 – 29 March"],
  ["Classes end", "Fri 23 April"],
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
  { n: "02", title: "Weekend labs, online or in person", body: "Join online, or in person in Abuja or Lagos. Live instructor sessions, guided simulations, incident exercises and CTF-style challenges run against the Hedgre lab environment." },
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
  ["Certification", "HulkPage Limited", "UK-registered issuing entity for Hedgre certificates."],
  ["Instruction", "Hedgre Institute London", "Curriculum, instructors, labs and career support."],
];

const offers = [
  ["Corporate bootcamps", "Closed cohorts of up to 25, delivered online, at our labs or on your site, assessed and credentialed the same way."],
  ["Executive workshops", "One and two-day sessions for leadership on security posture, risk and what to ask your own technical teams."],
  ["Government & public sector", "Written for UK procurement, with attendance, assessment records and verifiable credentials per participant. Apprenticeship-levy and framework routes on request."],
];

const family = [
  ["Hedgre Institute London", "Programmes & cohorts"],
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
      ["Fees and dates", "#fees"],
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
        {sub && <span className="brand-sub">Institute London</span>}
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
              items={regions.map(([code, name]) => [name, "#fees", code])}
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

        <NewsStrip items={news} total={news.length} />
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

      <section id="fees" className="wrap section">
        <div className="two-col">
          <div>
            <span className="eyebrow">Cybersecurity · January 2027</span>
            <h2 className="display">Fees and dates.</h2>
            <p className="lede">The Cybersecurity Career Transition Programme runs for twelve teaching weeks, plus a break at Easter. Labs are online, in Abuja and in Lagos. London labs are planned for 2027.</p>
            <p className="lede">You need basic digital skills, and you take a short entry assessment before you join. No cybersecurity experience is required.</p>
            <div className="family" style={{ marginTop: 32 }}>
              {batchDates.map(([name, date]) => (
                <div key={name}><b>{name}</b><span>{date}</span></div>
              ))}
            </div>
            <p className="lede" style={{ marginTop: 40 }}>Living in Nigeria? Pay ₦390,000 in full, or in three instalments. Each instalment includes a 1% fee, and the first secures the January price.</p>
            <div className="family" style={{ marginTop: 24 }}>
              {instalments.map(([name, amount]) => (
                <div key={name}><b>{name}</b><span>{amount}</span></div>
              ))}
            </div>
          </div>
          <div className="ledger">
            {fees.map(([label, price, note]) => (
              <div key={label}><span className="label">{label}</span><b>{price}</b><p>{note}</p></div>
            ))}
            <div><p>Your fee depends on where you live, not your nationality. These prices are for the January 2027 batch and end on 20 January 2027.</p></div>
          </div>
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
            <p className="lede">Hedgre certificates are issued in the United Kingdom by HulkPage Limited, a UK-registered company, so a UK employer is contracting with a UK counterparty and hiring against a credential they can check.</p>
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
            <p>Our cybersecurity training combines guided theory, hands-on labs and proctored assessment. It also runs as a closed programme for your department or team, scheduled around your operations.</p>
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
            <h2>The next cybersecurity batch starts on 25 January 2027.</h2>
            <p>Apply by 20 January. Applications are reviewed as they arrive. Tell us where you are now and which role you are aiming at.</p>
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
            <p>Career education, labs and credentials. Delivered online, in Abuja and in Lagos, certified in the United Kingdom by HulkPage Limited.</p>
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
            <span>Hedgre is a trading name of HulkPage Limited, registered in England and Wales.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
