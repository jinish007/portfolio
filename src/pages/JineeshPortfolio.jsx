import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Experience", "Contact"];

const SKILLS = {
  "Frontend": ["Flutter", "React JS", "HTML / CSS", "Bootstrap", "Laravel"],
  "Backend": ["Spring Boot", "Node.js", "Laravel", "Python (Django, Flask, FastAPI)", "JWT", "Socket.io / WebSockets"],
  "Databases": ["MySQL", "MongoDB", "Firebase"],
  "Tools": ["Git", "NPM", "Jira", "Linux / Unix", "Microsoft Teams"],
  "Publishing": ["App Store (iOS)", "Google Play (Android)", "App Submission & Review", "Release Management"],
};

const ACCENT = {
  Frontend: "56,189,248",
  Backend: "52,211,153",
  Databases: "244,114,182",
  Tools: "251,191,36",
  Publishing: "167,139,250",
};

const HEX = {
  Frontend: "#38BDF8",
  Backend: "#34D399",
  Databases: "#F472B6",
  Tools: "#FBBF24",
  Publishing: "#A78BFA",
};

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Fade({ children, delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
    }}>
      {children}
    </div>
  );
}

function Container({ children, style = {} }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 clamp(1.25rem, 3vw, 2.5rem)", ...style }}>
      {children}
    </div>
  );
}

function Cursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [hov, setHov] = useState(false);
  useEffect(() => {
    const mv = (e) => setPos({ x: e.clientX, y: e.clientY });
    const ov = (e) => setHov(!!e.target.closest("a,button,[data-hover]"));
    window.addEventListener("mousemove", mv);
    window.addEventListener("mouseover", ov);
    return () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseover", ov); };
  }, []);
  return (
    <>
      <div style={{ position: "fixed", left: pos.x - 5, top: pos.y - 5, width: 10, height: 10, borderRadius: "50%", background: "#38BDF8", pointerEvents: "none", zIndex: 9999, transition: "transform 0.1s", transform: hov ? "scale(0)" : "scale(1)" }} />
      <div style={{ position: "fixed", left: pos.x - 18, top: pos.y - 18, width: 36, height: 36, borderRadius: "50%", border: "1.5px solid #38BDF8", pointerEvents: "none", zIndex: 9998, transition: "transform 0.18s ease, left 0.12s, top 0.12s", transform: hov ? "scale(1.9)" : "scale(1)" }} />
    </>
  );
}

function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 60,
      background: scrolled ? "rgba(2,8,23,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(56,189,248,0.1)" : "none",
      transition: "background 0.35s, border-color 0.35s",
    }}>
      <Container style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "'Space Mono',monospace", color: "#38BDF8", fontSize: 17, fontWeight: 700, letterSpacing: 3 }}>
          JR<span style={{ color: "#fff" }}>.</span>
        </span>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => go(l)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'Space Mono',monospace", fontSize: 11, letterSpacing: 2,
              textTransform: "uppercase",
              color: active === l ? "#38BDF8" : "rgba(255,255,255,0.55)",
              borderBottom: active === l ? "1px solid #38BDF8" : "1px solid transparent",
              paddingBottom: 2, transition: "color 0.2s",
            }}>{l}</button>
          ))}
        </div>
      </Container>
    </nav>
  );
}

function Hero() {
  const [ref, inView] = useInView(0.05);
  const a = (d) => ({
    opacity: inView ? 1 : 0,
    transform: inView ? "none" : "translateY(28px)",
    transition: `opacity 0.7s ease ${d}s, transform 0.7s ease ${d}s`,
  });
  
  return (
    <section 
      id="about" 
      ref={ref} 
      style={{ 
        minHeight: "100vh", 
        position: "relative", 
        overflow: "hidden", 
        display: "flex", 
        alignItems: "center",
        width: "100%",
      }}
    >
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(56,189,248,0.034) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,0.034) 1px,transparent 1px)", backgroundSize: "64px 64px", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "15%", right: "5%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(56,189,248,0.07) 0%,transparent 68%)", pointerEvents: "none" }} />

      <Container style={{ paddingTop: 72, paddingBottom: 72, position: "relative", zIndex: 1, width: "100%" }}>
        {/* Changed to block on mobile, grid on desktop */}
        <div style={{ 
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}>
          <div>
            <div style={{ ...a(0.1), fontFamily: "'Space Mono',monospace", color: "#38BDF8", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", marginBottom: 20 }}>
              &lt; Software Engineer /&gt;
            </div>
            <h1 style={{ ...a(0.25), fontFamily: "'Sora',sans-serif", fontSize: "clamp(2rem,5.5vw,5rem)", fontWeight: 800, lineHeight: 1.06, margin: "0 0 1.4rem", color: "#fff", letterSpacing: -2 }}>
              Jineesh R<br />
            </h1>
            <p
              style={{
                ...a(0.4),
                fontFamily: "'Sora',sans-serif",
                fontSize: "clamp(0.85rem,1.3vw,1rem)",
                color: "rgba(255,255,255,0.52)",
                lineHeight: 1.82,
                maxWidth: "100%",
                margin: "0 0 2.4rem",
              }}
            >
              Engineer with <span style={{ color: "#38BDF8" }}>3+ years</span> of hands-on experience building and shipping
              scalable applications using Flutter, Spring Boot, React.js, and Laravel. From idea to launch,
              I've worked across the full development cycle — including deploying apps to the App Store and Google Play.
            </p>
            <div style={{ ...a(0.52), display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href="mailto:jineeshr007@gmail.com"
                style={{ padding: "11px 26px", background: "#38BDF8", color: "#020817", borderRadius: 3, fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: 2, fontWeight: 700, textDecoration: "none", textTransform: "uppercase", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#7DD3FC"}
                onMouseLeave={e => e.currentTarget.style.background = "#38BDF8"}>
                Get in Touch
              </a>
              <button
                onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
                style={{ padding: "11px 26px", background: "transparent", border: "1px solid rgba(56,189,248,0.4)", color: "#38BDF8", borderRadius: 3, fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#38BDF8"; e.currentTarget.style.background = "rgba(56,189,248,0.07)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)"; e.currentTarget.style.background = "transparent"; }}>
                View Skills &rarr;
              </button>
            </div>
            <div style={{ ...a(0.65), display: "flex", gap: 40, marginTop: 52, flexWrap: "wrap" }}>
              {[["3+", "Years Exp."], ["15+", "Technologies"], ["iOS & Android", "Published"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 20, fontWeight: 700, color: "#38BDF8" }}>{n}</div>
                  <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 10, color: "rgba(255,255,255,0.36)", letterSpacing: 1, marginTop: 3 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right strip - hidden on mobile, shown on desktop with media query */}
          <div 
            className="hero-right" 
            style={{ 
              display: "flex", 
              flexDirection: "row",  // Changed to row for mobile
              flexWrap: "wrap",       // Allow wrapping
              gap: 9, 
              opacity: 0.3, 
              userSelect: "none",
              justifyContent: "center"
            }}
          >
            {["Flutter", "React", "Spring Boot", "Laravel", "Node.js", "MySQL", "Firebase", "iOS", "Android"].map(t => (
              <span key={t} style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 2, color: "#38BDF8", padding: "4px 9px", border: "1px solid rgba(56,189,248,0.3)", borderRadius: 2, whiteSpace: "nowrap" }}>{t}</span>
            ))}
          </div>
        </div>
      </Container>

      <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: inView ? 0.45 : 0, transition: "opacity 1s ease 1.3s" }}>
        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>scroll</span>
        <div style={{ width: 1, height: 36, background: "linear-gradient(to bottom,rgba(56,189,248,0.7),transparent)" }} />
      </div>
    </section>
  );
}

function Skills() {
  const [active, setActive] = useState("Frontend");
  return (
    <section id="skills" style={{ padding: "6rem 0" }}>
      <Container>
        <Fade>
          <div style={{ fontFamily: "'Space Mono',monospace", color: "#38BDF8", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>02. what I use</div>
          <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", margin: "0 0 2.8rem", letterSpacing: -1 }}>
            Skills &amp; <span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)", color: "transparent" }}>Technologies</span>
          </h2>
        </Fade>

        <Fade delay={0.12}>
          <div style={{ display: "flex", gap: 8, marginBottom: 26, flexWrap: "wrap" }}>
            {Object.keys(SKILLS).map(cat => (
              <button key={cat} onClick={() => setActive(cat)} data-hover style={{
                padding: "7px 18px", borderRadius: 2,
                border: `1px solid ${active === cat ? `rgba(${ACCENT[cat]},0.7)` : "rgba(255,255,255,0.1)"}`,
                background: active === cat ? `rgba(${ACCENT[cat]},0.09)` : "transparent",
                color: active === cat ? HEX[cat] : "rgba(255,255,255,0.4)",
                fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: 2,
                textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s",
              }}>{cat}</button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {SKILLS[active].map(skill => (
              <div key={skill} data-hover style={{
                display: "flex", alignItems: "center", gap: 9,
                padding: "10px 18px",
                border: `1px solid rgba(${ACCENT[active]},0.2)`,
                borderRadius: 4, background: "rgba(255,255,255,0.02)",
                transition: "all 0.22s",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.055)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.transform = "none"; }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: HEX[active], flexShrink: 0 }} />
                <span style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.78)", fontWeight: 500 }}>{skill}</span>
              </div>
            ))}
          </div>
        </Fade>

        <Fade delay={0.24}>
          <div style={{ marginTop: 50, paddingTop: 22, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,0.2)", textTransform: "uppercase", marginBottom: 13 }}>proficient in</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["Flutter", "React JS", "Spring Boot", "Laravel", "Node.js", "MySQL", "MongoDB", "Firebase", "Python", "iOS Publishing", "Android Publishing"].map(t => (
                <span key={t} style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 2, color: "#38BDF8", padding: "4px 9px", border: "1px solid rgba(56,189,248,0.18)", borderRadius: 2 }}>{t}</span>
              ))}
            </div>
          </div>
        </Fade>
      </Container>
    </section>
  );
}

function Card({ color, label, children, style = {} }) {
  const rgb = { "#38BDF8": "56,189,248", "#34D399": "52,211,153", "#F472B6": "244,114,182", "#FBBF24": "251,191,36", "#A78BFA": "167,139,250" }[color] || "255,255,255";
  return (
    <div style={{ padding: "26px 26px 26px 34px", border: `1px solid rgba(${rgb},0.15)`, borderRadius: 8, background: `linear-gradient(135deg,rgba(${rgb},0.04) 0%,transparent 100%)`, position: "relative", overflow: "hidden", height: "100%", boxSizing: "border-box", ...style }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(to bottom,${color},transparent)` }} />
      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 3, color, textTransform: "uppercase", marginBottom: 10 }}>{label}</div>
      {children}
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "6rem 0", background: "rgba(255,255,255,0.008)" }}>
      <Container>
        <Fade>
          <div style={{ fontFamily: "'Space Mono',monospace", color: "#38BDF8", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>03. where I&apos;ve worked</div>
          <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", margin: "0 0 3rem", letterSpacing: -1 }}>
            Experience &amp; <span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)", color: "transparent" }}>Education</span>
          </h2>
        </Fade>

        {/* row 1: work (wider) + edu+langs column */}
        <div className="exp-top" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 22, marginBottom: 22, alignItems: "start" }}>
          <Fade delay={0.1}>
            <Card color="#38BDF8" label="Work Experience">
              <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: 19, fontWeight: 700, color: "#fff", margin: "0 0 3px" }}>Software Developer</h3>
              <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: "#38BDF8", marginBottom: 3 }}>Niyukta Infotech</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", marginBottom: 20, letterSpacing: 1 }}>Oct 2022 &bull; Palakkad, India</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
                {[
                  "Collaborated across full SDLC from requirement gathering to production releases",
                  "Reviewed code, debugged problems, and corrected issues across multiple projects",
                  "Developed functional databases, applications, and servers to support web back-ends",
                  "Upgraded legacy codebases to modern standards, improving functionality & performance",
                  "Built database schemas and table structures for scalable web applications",
                  "Participated in software field testing to verify performance of developed projects",
                ].map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: "#38BDF8", marginTop: 4, flexShrink: 0, fontSize: 9 }}>&#9654;</span>
                    <span style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.57)", lineHeight: 1.65 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Fade>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Fade delay={0.18}>
              <Card color="#34D399" label="Education">
                <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: 16, fontWeight: 700, color: "#fff", margin: "0 0 3px" }}>BSc. Information Technology</h3>
                <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: "#34D399", marginBottom: 3 }}>Bharathiar University</div>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>Dec 2020 onwards</div>
              </Card>
            </Fade>
            <Fade delay={0.26}>
              <Card color="#F472B6" label="Languages">
                {[["English", "Full Professional", 90], ["Malayalam", "Native / Bilingual", 100], ["Tamil", "Limited Working", 40]].map(([lang, level, pct]) => (
                  <div key={lang} style={{ marginBottom: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontFamily: "'Sora',sans-serif", fontSize: 12, color: "#fff", fontWeight: 600 }}>{lang}</span>
                      <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.3)" }}>{level}</span>
                    </div>
                    <div style={{ height: 2, background: "rgba(255,255,255,0.07)", borderRadius: 1 }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "#F472B6", borderRadius: 1 }} />
                    </div>
                  </div>
                ))}
              </Card>
            </Fade>
          </div>
        </div>

        {/* row 2: additional skills + publishing */}
        <div className="exp-bottom" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, alignItems: "start" }}>
          <Fade delay={0.3}>
            <Card color="#FBBF24" label="Additional Skills">
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 4 }}>
                {["Linux / Unix", "Touch typing 45–50 wps", "Reverse engineering UI", "Communication", "Collaboration"].map(s => (
                  <span key={s} style={{ fontFamily: "'Sora',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.65)", padding: "5px 12px", border: "1px solid rgba(251,191,36,0.2)", borderRadius: 3 }}>{s}</span>
                ))}
              </div>
            </Card>
          </Fade>
          <Fade delay={0.38}>
            <Card color="#A78BFA" label="App Publishing">
              <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: 16, fontWeight: 700, color: "#fff", margin: "0 0 14px" }}>iOS &amp; Android</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                {[
                  ["App Store", "End-to-end submission, provisioning profiles, certificates & review management"],
                  ["Google Play", "APK / AAB release, signing, store listing & staged rollouts"],
                  ["Release Mgmt", "Version control, changelogs, production & beta track management"],
                ].map(([title, desc]) => (
                  <div key={title} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: "#A78BFA", marginTop: 4, flexShrink: 0, fontSize: 9 }}>&#9654;</span>
                    <div>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#A78BFA", marginBottom: 2 }}>{title}</div>
                      <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 12, color: "rgba(255,255,255,0.47)", lineHeight: 1.6 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </Fade>
        </div>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "6rem 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 700, height: 300, background: "radial-gradient(ellipse,rgba(56,189,248,0.06) 0%,transparent 70%)", pointerEvents: "none" }} />
      <Container style={{ position: "relative", zIndex: 1 }}>
        <Fade>
          <div style={{ fontFamily: "'Space Mono',monospace", color: "#38BDF8", fontSize: 10, letterSpacing: 4, textTransform: "uppercase", marginBottom: 10 }}>04. what&apos;s next</div>
          <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", margin: "0 0 1rem", letterSpacing: -1 }}>
            Get In <span style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)", color: "transparent" }}>Touch</span>
          </h2>
          <p style={{ fontFamily: "'Sora',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.42)", maxWidth: 440, lineHeight: 1.82, marginBottom: 44 }}>
            Open to new opportunities. Whether you have a project in mind or just want to connect — my inbox is always open.
          </p>
        </Fade>

        <Fade delay={0.14}>
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, maxWidth: 720 }}>
            {[
              { icon: "@", label: "Email", value: "jineeshr007@gmail.com", href: "mailto:jineeshr007@gmail.com", rgb: "56,189,248", hex: "#38BDF8" },
              { icon: "#", label: "Phone", value: "+91 75608 29613", href: "tel:+917560829613", rgb: "52,211,153", hex: "#34D399" },
              { icon: "~", label: "Location", value: "Palakkad, Kerala", href: null, rgb: "244,114,182", hex: "#F472B6" },
            ].map(({ icon, label, value, href, rgb, hex }) => (
              <div key={label} style={{ padding: "22px", border: `1px solid rgba(${rgb},0.17)`, borderRadius: 8, background: "rgba(255,255,255,0.012)", transition: "all 0.22s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.036)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.012)"; e.currentTarget.style.transform = "none"; }}>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 15, fontWeight: 700, color: hex, marginBottom: 10, lineHeight: 1 }}>{icon}</div>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, letterSpacing: 3, color: "rgba(255,255,255,0.26)", textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
                {href
                  ? <a href={href} style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: hex, textDecoration: "none", fontWeight: 600 }}>{value}</a>
                  : <div style={{ fontFamily: "'Sora',sans-serif", fontSize: 13, color: hex, fontWeight: 600 }}>{value}</div>}
              </div>
            ))}
          </div>
        </Fade>

        <Fade delay={0.28}>
          <div style={{ marginTop: 64, paddingTop: 26, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.17)", letterSpacing: 2 }}>JINEESH.R &copy; 2025</span>
            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.17)", letterSpacing: 2 }}>BUILT WITH CARE IN KERALA</span>
          </div>
        </Fade>
      </Container>
    </section>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  useEffect(() => {
    const fn = () => {
      for (const l of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(l.toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 100) { setActive(l); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #020817; color: #fff; overflow-x: hidden; cursor: none; }
        ::selection { background: rgba(56,189,248,0.28); color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #020817; }
        ::-webkit-scrollbar-thumb { background: rgba(56,189,248,0.35); border-radius: 2px; }
        @media (max-width: 900px) { body { cursor: auto; } .hero-right { display: none !important; } }
        @media (max-width: 700px) {
          .exp-top { grid-template-columns: 1fr !important; }
          .exp-bottom { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <div style={{ minHeight: "100vh", background: "#020817" }}>
        <Cursor />
        <Navbar active={active} />
        <Hero />
        <Skills />
        <Experience />
        <Contact />
      </div>
    </>
  );
}
