 import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a08;
    --surface: #111110;
    --border: #222220;
    --text: #f0ede6;
    --muted: #7a7870;
    --accent: #c8a96e;
    --accent2: #7eb8a4;
    --font-display: 'Playfair Display', serif;
    --font-body: 'DM Sans', sans-serif;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

  .app { min-height: 100vh; }

  /* NAV */
  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.2rem 3rem;
    background: rgba(10,10,8,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 1.4rem; font-weight: 700;
    color: var(--accent); letter-spacing: 0.02em;
    cursor: pointer;
  }
  .nav-links { display: flex; gap: 2.5rem; }
  .nav-link {
    font-size: 0.85rem; font-weight: 400; letter-spacing: 0.12em; text-transform: uppercase;
    color: var(--muted); cursor: pointer;
    position: relative; padding-bottom: 2px;
    transition: color 0.25s;
    background: none; border: none;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: 0; left: 0;
    width: 0; height: 1px; background: var(--accent);
    transition: width 0.3s ease;
  }
  .nav-link:hover, .nav-link.active { color: var(--text); }
  .nav-link:hover::after, .nav-link.active::after { width: 100%; }

  /* PAGE WRAPPER */
  .page { min-height: 100vh; padding-top: 70px; animation: fadeUp 0.6s ease both; }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* ========= HOME ========= */
  .hero {
    min-height: calc(100vh - 70px);
    display: grid; grid-template-columns: 1fr 1fr;
    position: relative; overflow: hidden;
  }
  .hero-left {
    display: flex; flex-direction: column; justify-content: center;
    padding: 5rem 4rem 5rem 5rem;
    position: relative; z-index: 2;
  }
  .hero-eyebrow {
    font-size: 0.75rem; letter-spacing: 0.25em; text-transform: uppercase;
    color: var(--accent2); margin-bottom: 1.5rem;
    display: flex; align-items: center; gap: 0.8rem;
  }
  .hero-eyebrow::before {
    content: ''; display: block;
    width: 2rem; height: 1px; background: var(--accent2);
  }
  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(3rem, 5vw, 5.5rem);
    line-height: 1.05; font-weight: 900;
    margin-bottom: 1.5rem;
    color: var(--text);
  }
  .hero-title em { color: var(--accent); font-style: italic; }
  .hero-desc {
    font-size: 1.05rem; line-height: 1.75; color: var(--muted);
    max-width: 420px; margin-bottom: 3rem;
  }
  .btn-group { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn {
    padding: 0.85rem 2rem; font-size: 0.85rem; font-weight: 500;
    letter-spacing: 0.08em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s; border: none;
    font-family: var(--font-body);
  }
  .btn-primary {
    background: var(--accent); color: #0a0a08;
  }
  .btn-primary:hover { background: #d9bc85; transform: translateY(-2px); }
  .btn-outline {
    background: transparent; color: var(--text);
    border: 1px solid var(--border);
  }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }

  .hero-right {
    position: relative; overflow: hidden;
  }
  .hero-grid {
    position: absolute; inset: 0;
    display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;
    gap: 2px; padding: 2px;
  }
  .hero-tile {
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display); font-size: 0.9rem;
    color: var(--muted); position: relative; overflow: hidden;
    transition: all 0.4s ease;
  }
  .hero-tile:nth-child(1) { background: #13130f; }
  .hero-tile:nth-child(2) { background: #0f1210; }
  .hero-tile:nth-child(3) { background: #0f1210; }
  .hero-tile:nth-child(4) { background: #13130f; }
  .hero-tile:hover { background: #1c1c18; }
  .hero-tile-icon {
    font-size: 3rem; opacity: 0.25;
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    transition: all 0.4s ease;
  }
  .hero-tile:hover .hero-tile-icon { opacity: 0.6; transform: translate(-50%, -55%) scale(1.1); }
  .hero-tile-label {
    position: absolute; bottom: 1.5rem; left: 1.5rem;
    font-family: var(--font-body); font-size: 0.75rem;
    letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
  }

  .stats-bar {
    border-top: 1px solid var(--border);
    display: grid; grid-template-columns: repeat(3, 1fr);
  }
  .stat {
    padding: 2rem 3rem; border-right: 1px solid var(--border);
    animation: fadeUp 0.6s ease both;
  }
  .stat:last-child { border-right: none; }
  .stat-num {
    font-family: var(--font-display);
    font-size: 2.8rem; font-weight: 700; color: var(--accent);
    line-height: 1;
  }
  .stat-label {
    font-size: 0.8rem; color: var(--muted);
    letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.4rem;
  }

  /* ========= ABOUT ========= */
  .about-hero {
    padding: 6rem 5rem 4rem;
    display: grid; grid-template-columns: 1fr 1fr; gap: 6rem;
    align-items: center; border-bottom: 1px solid var(--border);
  }
  .section-tag {
    font-size: 0.72rem; letter-spacing: 0.25em; text-transform: uppercase;
    color: var(--accent); margin-bottom: 1.2rem;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 4vw, 4rem);
    line-height: 1.1; font-weight: 700; margin-bottom: 1.5rem;
  }
  .section-title em { color: var(--accent); font-style: italic; }
  .section-body { font-size: 1rem; line-height: 1.8; color: var(--muted); }
  .section-body p + p { margin-top: 1rem; }

  .about-visual {
    position: relative; height: 420px;
  }
  .about-box {
    position: absolute; border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display);
  }
  .about-box-1 {
    inset: 0; background: var(--surface);
    font-size: 5rem; color: var(--border);
  }
  .about-box-2 {
    bottom: -1.5rem; right: -1.5rem;
    width: 55%; height: 55%;
    background: var(--bg); border-color: var(--accent);
    font-size: 1.5rem; font-style: italic; color: var(--accent);
    flex-direction: column; gap: 0.3rem; text-align: center;
    padding: 1.5rem;
  }
  .about-box-2 span { font-family: var(--font-body); font-size: 0.75rem; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; }

  .values {
    padding: 5rem;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px;
    background: var(--border);
  }
  .value-card {
    background: var(--surface); padding: 3rem 2.5rem;
    transition: background 0.3s;
  }
  .value-card:hover { background: #161614; }
  .value-num {
    font-family: var(--font-display); font-size: 3.5rem; font-weight: 900;
    color: var(--border); line-height: 1; margin-bottom: 1.5rem;
  }
  .value-title {
    font-family: var(--font-display); font-size: 1.4rem;
    font-weight: 700; margin-bottom: 1rem; color: var(--text);
  }
  .value-desc { font-size: 0.9rem; line-height: 1.7; color: var(--muted); }

  .team {
    padding: 5rem; border-top: 1px solid var(--border);
  }
  .team-header { margin-bottom: 3rem; }
  .team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
  .team-card {
    background: var(--surface); border: 1px solid var(--border);
    padding: 2rem; transition: all 0.3s;
    cursor: default;
  }
  .team-card:hover { border-color: var(--accent); transform: translateY(-4px); }
  .team-avatar {
    width: 56px; height: 56px; border-radius: 50%;
    background: var(--border); display: flex; align-items: center; justify-content: center;
    font-family: var(--font-display); font-size: 1.3rem; font-weight: 700;
    color: var(--accent); margin-bottom: 1.2rem;
  }
  .team-name { font-size: 1rem; font-weight: 500; margin-bottom: 0.3rem; }
  .team-role { font-size: 0.78rem; color: var(--accent2); letter-spacing: 0.1em; text-transform: uppercase; }

  /* ========= CONTACT ========= */
  .contact-hero {
    padding: 5rem 5rem 3rem;
    display: grid; grid-template-columns: 5fr 7fr; gap: 6rem;
    border-bottom: 1px solid var(--border);
  }
  .contact-info { padding-top: 1rem; }
  .contact-detail {
    display: flex; gap: 1.2rem; align-items: flex-start;
    padding: 1.5rem 0; border-bottom: 1px solid var(--border);
  }
  .contact-detail:first-of-type { border-top: 1px solid var(--border); margin-top: 2.5rem; }
  .contact-icon {
    width: 36px; height: 36px; border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.9rem; flex-shrink: 0; color: var(--accent);
  }
  .contact-detail-label { font-size: 0.72rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); margin-bottom: 0.3rem; }
  .contact-detail-value { font-size: 0.95rem; color: var(--text); }

  .contact-form { padding: 3rem; background: var(--surface); border: 1px solid var(--border); }
  .form-title { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; margin-bottom: 2rem; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
  .form-group { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
  .form-group label { font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
  .form-group input, .form-group textarea, .form-group select {
    background: var(--bg); border: 1px solid var(--border);
    color: var(--text); padding: 0.85rem 1rem;
    font-family: var(--font-body); font-size: 0.95rem;
    transition: border-color 0.2s; resize: none; outline: none;
  }
  .form-group input:focus, .form-group textarea:focus, .form-group select:focus {
    border-color: var(--accent);
  }
  .form-group select option { background: var(--bg); }
  .form-submit {
    width: 100%; padding: 1rem; background: var(--accent); color: #0a0a08;
    border: none; font-family: var(--font-body); font-size: 0.85rem;
    font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    cursor: pointer; transition: all 0.25s; margin-top: 0.5rem;
  }
  .form-submit:hover { background: #d9bc85; }

  .success-msg {
    text-align: center; padding: 3rem;
    border: 1px solid var(--accent2);
    background: rgba(126,184,164,0.05);
    margin-top: 1rem;
  }
  .success-msg .check { font-size: 2.5rem; margin-bottom: 1rem; }
  .success-msg h3 { font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 0.5rem; }
  .success-msg p { color: var(--muted); font-size: 0.9rem; }

  .map-area {
    margin: 4rem 5rem;
    height: 280px; border: 1px solid var(--border);
    background: var(--surface);
    display: grid; grid-template-columns: repeat(8, 1fr); grid-template-rows: repeat(4, 1fr);
    overflow: hidden; position: relative;
  }
  .map-cell {
    border: 1px solid rgba(255,255,255,0.03);
  }
  .map-pin {
    position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    display: flex; flex-direction: column; align-items: center; gap: 0.3rem;
  }
  .map-dot {
    width: 16px; height: 16px; border-radius: 50%;
    background: var(--accent); box-shadow: 0 0 0 6px rgba(200,169,110,0.15);
    animation: pulse 2s ease infinite;
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 6px rgba(200,169,110,0.15); }
    50% { box-shadow: 0 0 0 14px rgba(200,169,110,0.05); }
  }
  .map-label { font-size: 0.75rem; color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; }

  /* FOOTER */
  footer {
    border-top: 1px solid var(--border);
    padding: 2rem 5rem;
    display: flex; align-items: center; justify-content: space-between;
  }
  footer .logo { font-family: var(--font-display); font-size: 1.1rem; color: var(--accent); }
  footer p { font-size: 0.78rem; color: var(--muted); }
`;

// ─── Data ──────────────────────────────────────────────
const teamMembers = [
  { name: "Ariana Wells", role: "Founder & CEO", init: "AW" },
  { name: "Marcus Chen", role: "Lead Designer", init: "MC" },
  { name: "Sofia Reyes", role: "Head of Dev", init: "SR" },
  { name: "James Okafor", role: "Strategy Lead", init: "JO" },
];

const values = [
  { num: "01", title: "Craft", desc: "Every pixel, every line of code — refined until nothing can be removed without loss." },
  { num: "02", title: "Clarity", desc: "We strip away noise and deliver work that communicates instantly and endures." },
  { num: "03", title: "Courage", desc: "We take bold creative risks because safe is the most dangerous path of all." },
];

// ─── Pages ─────────────────────────────────────────────
function Home({ setPage }) {
  return (
    <div className="page">
      <div className="hero">
        <div className="hero-left">
          <div className="hero-eyebrow">Design Studio</div>
          <h1 className="hero-title">
            We make the <em>world</em> look better
          </h1>
          <p className="hero-desc">
            A boutique creative studio crafting digital experiences that move people — 
            and move businesses forward. Bold by design, precise by discipline.
          </p>
          <div className="btn-group">
            <button className="btn btn-primary" onClick={() => setPage("contact")}>Start a Project</button>
            <button className="btn btn-outline" onClick={() => setPage("about")}>Our Story</button>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-grid">
            {[
              { icon: "✦", label: "Brand Identity" },
              { icon: "◈", label: "Web Design" },
              { icon: "⬡", label: "Strategy" },
              { icon: "◉", label: "Motion" },
            ].map((t, i) => (
              <div className="hero-tile" key={i}>
                <div className="hero-tile-icon">{t.icon}</div>
                <div className="hero-tile-label">{t.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="stats-bar">
        {[["180+", "Projects Delivered"], ["12yr", "Of Excellence"], ["98%", "Client Retention"]].map(([n, l], i) => (
          <div className="stat" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="stat-num">{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <div className="about-hero">
        <div>
          <div className="section-tag">About Us</div>
          <h2 className="section-title">Built on <em>obsession</em>, not compromise</h2>
          <div className="section-body">
            <p>
              Founded in 2012, we are a small team of designers, strategists, and developers 
              who believe exceptional work comes from genuine care — about the craft, the client, 
              and the people who interact with what we make.
            </p>
            <p>
              We don't scale endlessly. We stay intentionally small so every project 
              receives our full attention. Quality over volume — always.
            </p>
          </div>
        </div>
        <div className="about-visual">
          <div className="about-box about-box-1">✦</div>
          <div className="about-box about-box-2">
            "Great design is the absence of indifference."
            <span>Studio Manifesto</span>
          </div>
        </div>
      </div>

      <div className="values">
        {values.map((v, i) => (
          <div className="value-card" key={i}>
            <div className="value-num">{v.num}</div>
            <div className="value-title">{v.title}</div>
            <div className="value-desc">{v.desc}</div>
          </div>
        ))}
      </div>

      <div className="team">
        <div className="team-header">
          <div className="section-tag">The Team</div>
          <h2 className="section-title" style={{ fontSize: "2rem" }}>The people behind the work</h2>
        </div>
        <div className="team-grid">
          {teamMembers.map((m, i) => (
            <div className="team-card" key={i}>
              <div className="team-avatar">{m.init}</div>
              <div className="team-name">{m.name}</div>
              <div className="team-role">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSent(true);
  };

  return (
    <div className="page">
      <div className="contact-hero">
        <div className="contact-info">
          <div className="section-tag">Contact</div>
          <h2 className="section-title" style={{ fontSize: "2.8rem" }}>
            Let's build something <em>great</em>
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.75, marginBottom: "0.5rem" }}>
            We work with a select number of clients each year. 
            Tell us about your project — we'd love to hear from you.
          </p>

          {[
            { icon: "✉", label: "Email", value: "hello@studio.co" },
            { icon: "☎", label: "Phone", value: "+1 (555) 012-3456" },
            { icon: "⊙", label: "Location", value: "New York, NY 10001" },
          ].map((d, i) => (
            <div className="contact-detail" key={i}>
              <div className="contact-icon">{d.icon}</div>
              <div>
                <div className="contact-detail-label">{d.label}</div>
                <div className="contact-detail-value">{d.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="contact-form">
          {sent ? (
            <div className="success-msg">
              <div className="check">✦</div>
              <h3>Message received.</h3>
              <p>We'll get back to you within 1–2 business days.</p>
            </div>
          ) : (
            <>
              <div className="form-title">Send a message</div>
              <form onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" placeholder="Your name" value={form.name} onChange={handle} />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handle} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Service</label>
                  <select name="service" value={form.service} onChange={handle}>
                    <option value="">Select a service…</option>
                    <option>Brand Identity</option>
                    <option>Web Design</option>
                    <option>Strategy</option>
                    <option>Motion & Animation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" rows={5} placeholder="Tell us about your project…" value={form.message} onChange={handle} />
                </div>
                <button type="submit" className="form-submit">Send Message →</button>
              </form>
            </>
          )}
        </div>
      </div>

      <div className="map-area">
        {Array.from({ length: 32 }).map((_, i) => <div className="map-cell" key={i} />)}
        <div className="map-pin">
          <div className="map-dot" />
          <div className="map-label">New York</div>
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ─────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");

  const pages = { home: Home, about: About, contact: Contact };
  const PageComponent = pages[page];

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <nav>
          <div className="nav-logo" onClick={() => setPage("home")}>Studio◈</div>
          <div className="nav-links">
            {["home", "about", "contact"].map((p) => (
              <button key={p} className={`nav-link ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>
                {p}
              </button>
            ))}
          </div>
        </nav>

        <PageComponent setPage={setPage} />

        <footer>
          <div className="logo">Studio◈</div>
          <p>© 2026 Studio. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
