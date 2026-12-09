import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import PageHead from "@/components/layout/PageHead";
import CtaBanner from "@/components/ui/CtaBanner";
import PageHero from "@/components/ui/PageHero";
import {
  DIFFICULTY_RANK,
  DURATION_RANK,
  GENERAL_IDEAS,
  SUSTAINABILITY_IDEAS,
  SUSTAINABILITY_KEYWORDS,
} from "@/data/studentProjects";

const TRACK_OPTIONS = [
  "Web & Software",
  "AI & Data",
  "IoT & Hardware",
  "Security & Trust",
  "Cloud & Engineering",
  "Mobile & Field",
];

const DIFFICULTY_OPTIONS = ["Easy", "Easy-Medium", "Medium", "Medium-High", "High"];

export default function StudentProjectsPage({ sustainabilityMode = false }) {
  const [query, setQuery] = useState(sustainabilityMode ? "sustainability" : "");
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [course, setCourse] = useState("all");
  const [technology, setTechnology] = useState("all");
  const [duration, setDuration] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [limit, setLimit] = useState(sustainabilityMode ? 70 : 24);
  useEffect(() => {
    setQuery(sustainabilityMode ? "sustainability" : "");
    setCategory("all");
    setDifficulty("all");
    setCourse("all");
    setTechnology("all");
    setDuration("all");
    setSortBy("featured");
    setLimit(sustainabilityMode ? 70 : 24);
  }, [sustainabilityMode]);

  const courses = useMemo(
    () => [...new Set(GENERAL_IDEAS.map((item) => item.course))].sort(),
    [],
  );
  const technologies = useMemo(
    () => [...new Set(GENERAL_IDEAS.map((item) => item.technology))].sort(),
    [],
  );
  const durations = useMemo(
    () => [...new Set(GENERAL_IDEAS.map((item) => item.duration))].sort(),
    [],
  );

  const featuredIdeas = useMemo(() => GENERAL_IDEAS.filter((item) => item.featured), []);

  const filteredIdeas = useMemo(() => {
    const q = query.trim().toLowerCase();
    const isSustainabilitySearch =
      sustainabilityMode ||
      (q.length >= 3 &&
        (SUSTAINABILITY_KEYWORDS.some((kw) => q.includes(kw) || kw.includes(q)) ||
          SUSTAINABILITY_IDEAS.some((item) => item.search.includes(q))));

    let pool;
    if (isSustainabilitySearch) {
      const broadSustainability =
        !q ||
        q === "sustainable" ||
        q === "sustainability" ||
        SUSTAINABILITY_KEYWORDS.some((kw) => q === kw);
      pool = broadSustainability
        ? [...SUSTAINABILITY_IDEAS]
        : SUSTAINABILITY_IDEAS.filter((item) => item.search.includes(q));
    } else {
      pool = GENERAL_IDEAS.filter((item) => !q || item.search.includes(q));
    }

    const narrowed = pool.filter(
      (item) =>
        (category === "all" || item.category === category) &&
        (difficulty === "all" || item.difficulty === difficulty) &&
        (course === "all" || item.course === course) &&
        (technology === "all" || item.technology === technology) &&
        (duration === "all" || item.duration === duration),
    );

    const sorted = [...narrowed];
    if (sortBy === "name-asc") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === "name-desc") sorted.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === "difficulty-asc")
      sorted.sort((a, b) => (DIFFICULTY_RANK[a.difficulty] || 0) - (DIFFICULTY_RANK[b.difficulty] || 0));
    else if (sortBy === "difficulty-desc")
      sorted.sort((a, b) => (DIFFICULTY_RANK[b.difficulty] || 0) - (DIFFICULTY_RANK[a.difficulty] || 0));
    else if (sortBy === "duration-asc")
      sorted.sort((a, b) => (DURATION_RANK[a.duration] || 0) - (DURATION_RANK[b.duration] || 0));
    else if (sortBy === "duration-desc")
      sorted.sort((a, b) => (DURATION_RANK[b.duration] || 0) - (DURATION_RANK[a.duration] || 0));
    else if (sortBy === "newest") sorted.sort((a, b) => Number(b.id) - Number(a.id));
    else
      sorted.sort(
        (a, b) => Number(b.featured) - Number(a.featured) || a.id.localeCompare(b.id),
      );

    return sorted;
  }, [category, course, difficulty, duration, query, sortBy, sustainabilityMode, technology]);

  const visibleIdeas = sustainabilityMode ? filteredIdeas : filteredIdeas.slice(0, limit);

  const resetAll = () => {
    setQuery(sustainabilityMode ? "sustainability" : "");
    setCategory("all");
    setDifficulty("all");
    setCourse("all");
    setTechnology("all");
    setDuration("all");
    setSortBy("featured");
    setLimit(sustainabilityMode ? 70 : 24);
  };

  const abstractHref = (name) => `/contact/?type=student&service=Academic%20project&project=${encodeURIComponent(name)}`;

  return (
    <>
      <PageHead />
      <PageHero
        kicker={sustainabilityMode ? "Green Tech & Sustainability Ideas" : "Student Project Ideas Library"}
        crumb={sustainabilityMode ? "Sustainability" : undefined}
        title={sustainabilityMode ? "Sustainability and green tech project ideas" : "Build a project you can explain, demonstrate and extend"}
        description={sustainabilityMode
          ? "70 concise project directions across smart energy, water conservation, circular economy, sustainable agriculture, climate intelligence, electric mobility and green buildings."
          : "500 structured final-year project directions across software, AI, analytics, IoT, cloud engineering, cybersecurity, mobile systems and green technology."}
        actions={<>
          <a href="#idea-library" className="btn btn--accent">{sustainabilityMode ? "Browse 70 ideas" : "Browse project ideas"} <ArrowRight size={18} aria-hidden="true" /></a>
          {sustainabilityMode
            ? <Link to="/student-project-ideas/" className="tlink">All 500 project ideas <ArrowUpRight size={17} aria-hidden="true" /></Link>
            : <Link to="/student-project-ideas/sustainability/" className="tlink">70 sustainability ideas <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        </>}
        meta={sustainabilityMode ? "70 green-tech ideas · 7 themes" : "500 project directions · 70 sustainability concepts"}
      />

      {!sustainabilityMode && (
        <section className="section section--deep" aria-labelledby="featured-title">
          <div className="wrap">
            <div className="section-head section-head--split">
              <h2 id="featured-title" className="h2">Strong starting points for different student profiles</h2>
              <p className="lede">Each idea can be scoped down or extended to match your course, team size and deadline.</p>
            </div>
            <div className="schedule">
              {featuredIdeas.map((idea) => (
                <article key={idea.id} className="schedule__row">
                  <div className="schedule__mark"><span className="tag">{idea.id}</span></div>
                  <div className="schedule__title">
                    <h3>{idea.name}</h3>
                    <p>{idea.problem}</p>
                  </div>
                  <dl className="spec" style={{ marginTop: 0 }}>
                    <div><dt>Track</dt><dd>{idea.category}</dd></div>
                    <div><dt>Stack</dt><dd style={{ fontWeight: 500 }}>{idea.stack}</dd></div>
                  </dl>
                  <Link to={abstractHref(idea.name)} className="tlink schedule__link">Request the full abstract <ArrowUpRight size={17} aria-hidden="true" /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="idea-library" className="section" aria-labelledby="library-title">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="library-title" className="h2">{sustainabilityMode ? "Search by title or green-tech theme" : "Search, sort and filter project ideas"}</h2>
            <p className="lede">Search an exact project title or keywords such as sustainability, green tech, climate, water, waste, solar, EV or carbon.</p>
          </div>

          <div className="filters" role="search">
            <label className="field span-2">
              <span>Search ideas</span>
              <input className="input" type="search" value={query} onChange={(e) => { setQuery(e.target.value); if (!sustainabilityMode) setLimit(24); }} placeholder="Project name, climate, water, AI, IoT…" />
            </label>
            <label className="field">
              <span>Technology track</span>
              <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="all">All tracks</option>
                {TRACK_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Difficulty</span>
              <select className="input" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="all">All levels</option>
                {DIFFICULTY_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </label>
            {!sustainabilityMode && (
              <>
                <label className="field">
                  <span>Course focus</span>
                  <select className="input" value={course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="all">All course tracks</option>
                    {courses.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Primary technology</span>
                  <select className="input" value={technology} onChange={(e) => setTechnology(e.target.value)}>
                    <option value="all">All technologies</option>
                    {technologies.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Duration</span>
                  <select className="input" value={duration} onChange={(e) => setDuration(e.target.value)}>
                    <option value="all">Any duration</option>
                    {durations.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </label>
              </>
            )}
            <label className="field">
              <span>Sort by</span>
              <select className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Featured first</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                <option value="difficulty-asc">Difficulty: low to high</option>
                <option value="difficulty-desc">Difficulty: high to low</option>
                <option value="duration-asc">Duration: shortest first</option>
                <option value="duration-desc">Duration: longest first</option>
                <option value="newest">Project number: newest first</option>
              </select>
            </label>
            <div className="actions span-2" style={{ alignSelf: "end" }}>
              <button type="button" onClick={resetAll} className="btn btn--line btn--sm">{sustainabilityMode ? "Show all sustainability ideas" : "Clear filters"}</button>
              {!sustainabilityMode && (
                <button type="button" onClick={() => { setQuery("sustainability"); setLimit(70); }} className="btn btn--line btn--sm">Show sustainability ideas</button>
              )}
            </div>
          </div>

          <p className="label" role="status" aria-live="polite" style={{ margin: "24px 0 12px" }}>
            {filteredIdeas.length} matching ideas · {visibleIdeas.length} shown
          </p>

          {visibleIdeas.length === 0 ? (
            <div className="sheet" style={{ padding: "40px 24px", textAlign: "center" }}>
              <p className="lede" style={{ marginInline: "auto" }}>No ideas match these filters. Clear a filter or try a broader word such as AI, web or water.</p>
              <button type="button" onClick={resetAll} className="btn btn--line btn--sm" style={{ marginTop: 20 }}>Clear filters</button>
            </div>
          ) : (
            <div className="ideas">
              {visibleIdeas.map((idea) => (
                <details className="idea" key={idea.id}>
                  <summary>
                    <span className="tag">{idea.id}</span>
                    <span>
                      <h3>{idea.name}</h3>
                      <p>{idea.isSustainability ? `Sustainability and green tech · ${idea.domain}` : `${idea.category} · ${idea.domain}`}</p>
                    </span>
                    <p className="hide-sm">{idea.type}</p>
                    <p className="hide-sm label">{idea.difficulty} · {idea.duration}</p>
                    <Plus size={22} aria-hidden="true" />
                  </summary>
                  <div className="idea__body">
                    <div><h4>Problem and direction</h4><p>{idea.problem}</p>{!idea.isSustainability && <p style={{ marginTop: 8 }}>{idea.summary}</p>}</div>
                    <div><h4>Suggested first version</h4><p>{idea.mvp}</p></div>
                    <div><h4>Suggested technology</h4><p>{idea.stack}</p></div>
                    <div><h4>Expected outcome</h4><p>{idea.outcome}</p></div>
                    <dl className="spec" style={{ marginTop: 0 }}>
                      <div><dt>Course</dt><dd>{idea.course}</dd></div>
                      <div><dt>Technology</dt><dd>{idea.technology}</dd></div>
                    </dl>
                    <div style={{ alignSelf: "end" }}><Link to={abstractHref(idea.name)} className="btn btn--accent btn--sm">Request the full abstract <ArrowRight size={16} aria-hidden="true" /></Link></div>
                  </div>
                </details>
              ))}
            </div>
          )}

          {!sustainabilityMode && visibleIdeas.length < filteredIdeas.length && (
            <div style={{ marginTop: 40, textAlign: "center" }}>
              <button type="button" onClick={() => setLimit((prev) => prev + 24)} className="btn btn--line">Show 24 more ideas</button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Found an idea worth building?"
        description="Send the idea, your course and your deadline. We check feasibility and reply with a scope you can take to your guide."
        primaryLabel="Discuss your project"
        primaryHref="/contact/?type=student"
      />
    </>
  );
}
