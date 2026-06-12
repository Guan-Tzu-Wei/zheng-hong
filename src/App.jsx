import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  ExternalLink,
  Menu,
  Microscope,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const scholarUrl =
  "https://scholar.google.com.tw/citations?user=6hsfgVwAAAAJ&hl=zh-TW";
const orcidUrl = "https://orcid.org/0009-0008-4728-4975";
const thesisDatabaseUrl =
  "https://ndltd.ncl.edu.tw/cgi-bin/gs32/gsweb.cgi?o=d";

const publications = [
  {
    year: 2025,
    type: "Journal",
    title:
      "Investigating multiple-text reading process under high and low topic familiarity using eye-tracking technology: Which task instruction is more effective?",
    authors: "Z.-H. Guan, S. S. J. Lin, & Y.-C. Chen",
    venue: "Educational Technology & Society, 28(4), 183–204",
    link: "https://doi.org/10.30191/ETS.202510_28(4).RP11",
    tag: "Multiple-text reading",
  },
  {
    year: 2025,
    type: "Journal",
    title:
      "When and how learners engage with source information in digital multiple-text reading: Effects of task instruction and text trustworthiness from eye-tracking technology",
    authors: "Z.-H. Guan & S. S. J. Lin",
    venue: "Computers & Education, 236, 105362",
    link: "https://doi.org/10.1016/j.compedu.2025.105362",
    tag: "Source evaluation",
  },
  {
    year: 2025,
    type: "Journal",
    title:
      "Craving and attentional bias in gaming: Comparing esports, casual, and high-risk gamers using eye-tracking",
    authors: "S.-M. Chang, D.-Y. Wang, & Z.-H. Guan",
    venue: "Computers in Human Behavior, 168, 108662",
    link: "https://doi.org/10.1016/j.chb.2025.108662",
    tag: "Attentional bias",
  },
  {
    year: 2025,
    type: "Conference",
    title:
      "Profiling Readers in Multiple-Text Reading: Affective Engagement, Metacognition, and Mediation Effects",
    authors: "Z.-H. Guan, S. S. J. Lin, & L.-F. Hsu",
    venue:
      "2025 IEEE International Conference on Advanced Learning Technologies",
    link: "https://doi.org/10.1109/ICALT64023.2025.00104",
    tag: "Reader profiles",
  },
  {
    year: 2023,
    type: "Conference",
    title:
      "How Can We Set Up Eye Trackers in a Real Classroom? Using Mobile Eye Trackers to Record Learners’ Visual Attention During Learning Statistical Graphs with Different Complex Levels",
    authors: "Z.-H. Guan, S. S. J. Lin, & J. N. C. Li",
    venue: "International Conference on Innovative Technologies and Learning",
    link: "https://doi.org/10.1007/978-3-031-40113-8_31",
    tag: "Mobile eye-tracking",
  },
  {
    year: 2023,
    type: "Conference",
    title:
      "The Effect of Genres and Reading Orders on Interest, Reading Comprehension, and Process: Evidence from Eye Movement of Multiple-text Reading",
    authors: "C.-Y. Li, Z.-H. Guan, & S. Lin",
    venue: "International Conference on Computers in Education",
    link: "https://doi.org/10.58459/icce.2023.1399",
    tag: "Reading order",
  },
  {
    year: 2023,
    type: "Conference",
    title:
      "Reader Characteristics, Reading Order, and Facial Emotions Expressed in Reading Science Texts",
    authors: "Y.-S. Hsiang, Z.-H. Guan, & S. Lin",
    venue: "International Conference on Computers in Education",
    link: "https://doi.org/10.58459/icce.2023.1397",
    tag: "Affective engagement",
  },
  {
    year: 2023,
    type: "Conference",
    title:
      "Investigating Trustworthiness and Conflict in Historical Multiple Texts: From Eye-Tracking Data of Source and Content Processing",
    authors: "Z.-H. Guan & S. Lin",
    venue: "International Conference on Computers in Education",
    link: scholarUrl,
    tag: "Text trustworthiness",
  },
];

const education = [
  {
    level: "Ph.D.",
    field: "Educational Psychology",
    school: "National Yang Ming Chiao Tung University",
    schoolZh: "國立陽明交通大學 教育研究所教育心理組",
    note: "Learning sciences, multiple-text reading, and eye-tracking",
  },
  {
    level: "M.S.",
    field: "Educational Psychology",
    school: "National Chiao Tung University",
    schoolZh: "國立交通大學 教育研究所教育心理組",
    note: "Reading processes and individual differences",
  },
  {
    level: "B.A.",
    field: "Chinese Literature",
    school: "National Tsing Hua University",
    schoolZh: "國立清華大學 中國文學系",
    note: "Language, literature, and close reading",
  },
];

const theses = [
  {
    degree: "Doctoral dissertation",
    year: "2025",
    title:
      "多文本閱讀的動態研究：結合眼動證據的多模態資料以理解文本特徵、讀者輪廓以及教學支持",
    titleEn:
      "The Dynamics of Multiple-Text Reading: Integrating Multimodal and Eye-Tracking Evidence",
    school: "National Yang Ming Chiao Tung University",
  },
  {
    degree: "Master’s thesis",
    year: "2020",
    title: "閱讀不同結構順序的文言文寓言體：來自兩類閱讀者的眼動證據",
    titleEn:
      "Reading Classical Chinese Fables in Different Structural Orders: Eye-Tracking Evidence from Two Reader Groups",
    school: "National Chiao Tung University",
  },
];

const researchAreas = [
  {
    number: "01",
    title: "Multiple-text reading",
    description:
      "How readers compare, integrate, and evaluate information distributed across multiple sources.",
  },
  {
    number: "02",
    title: "Eye movement",
    description:
      "Using eye-tracking to make the hidden temporal dynamics of reading and learning visible.",
  },
  {
    number: "03",
    title: "Educational psychology",
    description:
      "Connecting cognition, metacognition, affect, and instruction to improve how people learn.",
  },
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p className="section-intro">{text}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  const [publicationFilter, setPublicationFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const updateScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handlePointer = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointer);
  }, []);

  const filteredPublications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return publications.filter((publication) => {
      const matchesFilter =
        publicationFilter === "All" || publication.type === publicationFilter;
      const matchesQuery =
        !normalizedQuery ||
        [
          publication.title,
          publication.authors,
          publication.venue,
          publication.tag,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [publicationFilter, query]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="pointer-glow" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Ken Gaun home">
          <span>KG</span>
          <strong>Ken Gaun</strong>
        </a>

        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          {["About", "Research", "Education", "Publications"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a href="#theses" onClick={closeMenu}>
            Theses
          </a>
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>
              Reading
              <span>between the lines.</span>
            </h1>
            <p className="hero-summary">
              I study the cognitive and affective processes behind learning,
              with a focus on multiple-text reading and eye movement.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#publications">
                Explore my work <ArrowDown size={17} />
              </a>
              <a
                className="text-link"
                href={scholarUrl}
                target="_blank"
                rel="noreferrer"
              >
                Google Scholar <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Abstract reading research visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="source-node source-a"><i />Source A</div>
            <div className="source-node source-b"><i />Source B</div>
            <div className="source-node source-c"><i />Source C</div>
            <div className="visual-center">
              <span className="monogram">KG</span>
              <span className="pulse-ring" />
              <span className="pulse-ring ring-delay" />
            </div>
            <div className="reading-lines" aria-hidden="true">
              <span /><span /><span />
              <span /><span /><span />
            </div>
            <div className="data-dot dot-one" />
            <div className="data-dot dot-two" />
            <div className="data-dot dot-three" />
          </div>

          <div className="hero-footnote">
            <span>Based in Taiwan</span>
            <span>Scroll to discover</span>
          </div>
        </section>

        <section className="about section-shell" id="about">
          <div className="about-grid">
            <div className="about-statement reveal">
              <p className="eyebrow">About</p>
              <h2>
                From literature
                <br />
                to learning science.
              </h2>
            </div>
            <div className="about-copy reveal">
              <p className="large-copy">
                My academic path began with Chinese literature and developed
                into a curiosity about how readers build meaning.
              </p>
              <p>
                Today, I use behavioral, eye-tracking, and multimodal evidence
                to understand how people navigate complex information,
                evaluate sources, and connect ideas across texts.
              </p>
              <div className="profile-links">
                <a href={orcidUrl} target="_blank" rel="noreferrer">
                  <span>ORCID</span>
                  <small>0009-0008-4728-4975</small>
                  <ExternalLink size={16} />
                </a>
                <a href={scholarUrl} target="_blank" rel="noreferrer">
                  <span>Google Scholar</span>
                  <small>View research profile</small>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="research section-shell" id="research">
          <SectionHeading
            eyebrow="Research focus"
            title="Making the invisible process of learning visible."
            text="Three connected lines of inquiry guide my work."
          />
          <div className="research-grid">
            {researchAreas.map((area) => (
              <article className="research-card reveal" key={area.number}>
                <span className="research-number">{area.number}</span>
                <div className="research-icon">
                  {area.number === "01" && <BookOpen />}
                  {area.number === "02" && <Microscope />}
                  {area.number === "03" && <Sparkles />}
                </div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="card-line" />
              </article>
            ))}
          </div>
        </section>

        <section className="education section-shell" id="education">
          <SectionHeading
            eyebrow="Education"
            title="A cross-disciplinary foundation."
          />
          <div className="timeline">
            {education.map((item, index) => (
              <article className="timeline-item reveal" key={item.level}>
                <div className="timeline-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="degree">
                  <span>{item.level}</span>
                  <h3>{item.field}</h3>
                </div>
                <div className="institution">
                  <strong>{item.school}</strong>
                  <span lang="zh-Hant">{item.schoolZh}</span>
                </div>
                <p>{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="publications section-shell" id="publications">
          <div className="publications-heading">
            <SectionHeading
              eyebrow="Selected works"
              title="Publications"
              text="Peer-reviewed journal articles and conference papers."
            />
            <div className="publication-count reveal">
              <strong>{publications.length}</strong>
              <span>works listed</span>
            </div>
          </div>

          <div className="publication-tools reveal">
            <div className="filter-group" aria-label="Filter publications">
              {["All", "Journal", "Conference"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={publicationFilter === filter ? "active" : ""}
                  onClick={() => setPublicationFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <label className="publication-search">
              <Search size={17} />
              <span className="sr-only">Search publications</span>
              <input
                type="search"
                placeholder="Search by topic or title"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="publication-columns" aria-hidden="true">
            <span>Year / Type</span>
            <span>Title</span>
            <span>Authors</span>
            <span>Venue</span>
            <span />
          </div>
          <div className="publication-list" aria-live="polite">
            {filteredPublications.map((publication, index) => (
              <a
                className="publication-row"
                href={publication.link}
                target="_blank"
                rel="noreferrer"
                key={publication.title}
                style={{ "--row-index": index }}
              >
                <div className="publication-meta">
                  <span>{publication.year}</span>
                  <span>{publication.type}</span>
                </div>
                <div className="publication-main">
                  <span className="topic-tag">{publication.tag}</span>
                  <h3>{publication.title}</h3>
                </div>
                <p className="publication-authors">{publication.authors}</p>
                <p className="publication-venue">{publication.venue}</p>
                <span className="publication-arrow">
                  <ArrowUpRight />
                </span>
              </a>
            ))}
            {filteredPublications.length === 0 && (
              <div className="empty-state">
                <Search />
                <p>No publications match that search.</p>
                <button type="button" onClick={() => setQuery("")}>
                  Clear search
                </button>
              </div>
            )}
          </div>

          <a
            className="outline-button"
            href={scholarUrl}
            target="_blank"
            rel="noreferrer"
          >
            View complete profile on Google Scholar
            <ArrowUpRight size={17} />
          </a>
        </section>

        <section className="theses section-shell" id="theses">
          <SectionHeading
            eyebrow="Degree research"
            title="Theses & dissertation"
            text="Titles verified through Taiwan’s National Digital Library of Theses and Dissertations."
          />
          <div className="thesis-grid">
            {theses.map((thesis) => (
              <article className="thesis-card reveal" key={thesis.degree}>
                <div className="thesis-topline">
                  <span>{thesis.degree}</span>
                  <strong>{thesis.year}</strong>
                </div>
                <div className="thesis-content">
                  <h3 lang="zh-Hant">{thesis.title}</h3>
                  <p>{thesis.titleEn}</p>
                </div>
                <div className="thesis-school">
                  <Check size={14} />
                  <span>{thesis.school}</span>
                </div>
              </article>
            ))}
          </div>
          <a
            className="database-link"
            href={thesisDatabaseUrl}
            target="_blank"
            rel="noreferrer"
          >
            Verified in the national thesis database
            <ChevronRight size={17} />
          </a>
        </section>

        <section className="contact-band">
          <div>
            <p className="eyebrow">Connect</p>
            <h2>Ideas grow through conversation.</h2>
          </div>
          <div className="contact-links">
            <a href={scholarUrl} target="_blank" rel="noreferrer">
              Google Scholar <ArrowUpRight />
            </a>
            <a href={orcidUrl} target="_blank" rel="noreferrer">
              ORCID <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <span>KG</span>
          <strong>Ken Gaun</strong>
        </a>
        <p>Educational psychology · Multiple-text reading · Eye movement</p>
        <p>© {new Date().getFullYear()} Ken Gaun</p>
      </footer>
    </>
  );
}

export default App;
