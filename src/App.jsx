import { useMemo, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";

/** Tarot aspect ~909×1293 (portrait). Stock imagery; no visible text on the home screen. */
const IMG = (w, h, photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&h=${h}&q=85`;

const STANDS = [
  {
    id: "projects",
    numeral: "I",
    title: "Projects",
    meaning: "Manifestations of Skill",
    path: "/projects/",
    color: "#2a23ff",
    summary: "Interactive builds, experiments, and product work.",
    coverFront: IMG(909, 1293, "photo-1462331940025-496dfbfc7564"),
    coverBack: IMG(909, 1293, "photo-1618005182384-a83a8bd57fbe"),
  },
  {
    id: "resume",
    numeral: "II",
    title: "Resume",
    meaning: "Recorded Power",
    path: "/resume/",
    color: "#ffd21a",
    summary: "Experience timeline, impact metrics, and capabilities.",
    coverFront: IMG(909, 1293, "photo-1543722530-d2c3201371e7"),
    coverBack: IMG(909, 1293, "photo-1557683316-973673baf926"),
  },
  {
    id: "about",
    numeral: "III",
    title: "About",
    meaning: "The User Behind the Stand",
    path: "/about/",
    color: "#ff6fd8",
    summary: "Origin story, mindset, and what drives the craft.",
    coverFront: IMG(909, 1293, "photo-1419242902214-272b3f66ee7a"),
    coverBack: IMG(909, 1293, "photo-1558591710-4b4a1ae0f04d"),
  },
  {
    id: "contact",
    numeral: "IV",
    title: "Contact",
    meaning: "Summon the User",
    path: "/contact/",
    color: "#ff2a2a",
    summary: "Reach out for collaborations or opportunities.",
    coverFront: IMG(909, 1293, "photo-1446776811953-b23d7bd21fda"),
    coverBack: IMG(909, 1293, "photo-1614850523459-f29c31fe6294"),
  },
];

const PAGE_THEMES = {
  projects: "from-[#2a23ff] via-[#1a103d] to-[#0f0f1a]",
  resume: "from-[#ffd21a] via-[#8a6f0f] to-[#1a103d]",
  about: "from-[#ff6fd8] via-[#762f64] to-[#0f0f1a]",
  contact: "from-[#ff2a2a] via-[#671a1a] to-[#1a103d]",
};

function StandCard({ stand, slotClass, isActive, dimmed, onHover, onLeave, onClick }) {
  const label = `${stand.title} — open section`;
  return (
    <div className={`stand-card-slot ${slotClass ?? ""}`}>
      <button
        type="button"
        aria-label={label}
        className={`stand-card ${isActive ? "is-active" : ""} ${dimmed ? "is-dimmed" : ""}`}
        onMouseEnter={() => onHover(stand.id)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(stand.id)}
        onBlur={onLeave}
        onClick={() => onClick(stand.path)}
        style={{ "--stand-color": stand.color }}
      >
        <div className="stand-card-float">
          <div className="stand-card-inner">
            <div className="stand-face stand-face-front">
              <img
                src={stand.coverFront}
                alt=""
                width={909}
                height={1293}
                className="stand-cover-img"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="stand-face stand-face-back" aria-hidden="true">
              <img
                src={stand.coverBack}
                alt=""
                width={909}
                height={1293}
                className="stand-cover-img stand-cover-img--back"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

function LandingPage() {
  const [active, setActive] = useState(null);
  const [flash, setFlash] = useState(false);
  const navigate = useNavigate();

  const handleClick = (path) => {
    setFlash(true);
    window.setTimeout(() => {
      navigate(path);
    }, 160);
    window.setTimeout(() => {
      setFlash(false);
    }, 500);
  };

  const slotClasses = ["stand-card-slot--a", "stand-card-slot--b", "stand-card-slot--c", "stand-card-slot--d"];

  return (
    <div className={`landing-screen ${active ? "has-active" : ""}`}>
      <div className={`transition-flash ${flash ? "is-on" : ""}`} />
      <div className="space-layer space-layer--deep" aria-hidden="true" />
      <div className="space-layer space-layer--stars" aria-hidden="true" />
      <div className="space-layer space-layer--dust" aria-hidden="true" />
      <main className="landing-content">
        <section className="stand-grid" aria-label="Stand selection">
          {STANDS.map((stand, i) => (
            <StandCard
              key={stand.id}
              stand={stand}
              slotClass={slotClasses[i]}
              isActive={active === stand.id}
              dimmed={active !== null && active !== stand.id}
              onHover={setActive}
              onLeave={() => setActive(null)}
              onClick={handleClick}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

function StandPage({ standId }) {
  const stand = useMemo(() => STANDS.find((item) => item.id === standId), [standId]);
  if (!stand) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${PAGE_THEMES[standId]} text-[#f5f5f5]`}>
      <div className="inner-page-overlay" />
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-[#f5f5f5]/85">
            Stand {stand.numeral}
          </p>
          <a
            href="/"
            className="rounded-full border border-[#f5f5f5]/45 px-4 py-2 text-sm text-[#f5f5f5] transition hover:bg-[#f5f5f5]/10"
          >
            Return to Selection
          </a>
        </div>
        <section className="rounded-3xl border border-[#f5f5f5]/20 bg-black/30 p-8 backdrop-blur-sm">
          <h1 className="mb-2 text-4xl font-extrabold md:text-6xl">{stand.title}</h1>
          <p className="text-xl font-semibold text-[#f5f5f5]/90">{stand.meaning}</p>
          <p className="mt-6 max-w-2xl text-lg text-[#f5f5f5]/85">{stand.summary}</p>
        </section>
      </main>
    </div>
  );
}

function TrailingSlashGuard() {
  const location = useLocation();
  if (location.pathname !== "/" && !location.pathname.endsWith("/")) {
    return <Navigate to={`${location.pathname}/`} replace />;
  }
  return null;
}

export default function App() {
  return (
    <>
      <TrailingSlashGuard />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/projects/" element={<StandPage standId="projects" />} />
        <Route path="/resume/" element={<StandPage standId="resume" />} />
        <Route path="/about/" element={<StandPage standId="about" />} />
        <Route path="/contact/" element={<StandPage standId="contact" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
