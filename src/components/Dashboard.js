 "use client";

import { useState } from "react";
import {
  Github, Search, Bell, Plus, ChevronDown, Menu, Home, BookMarked,
  LayoutDashboard, Package, Star, CircleDot, GitPullRequest, Settings,
  Sun, MapPin, Link as LinkIcon, CalendarDays, Users, GitFork, Code2,
  ArrowUpRight, Activity, MoreHorizontal, X
} from "lucide-react";

const repositories = [
  { name: "APNEX-Complete", description: "Daraz Clone Marketplace", language: "JavaScript", color: "#f1e05a", stars: 125, forks: 78, updated: "Updated 2 days ago" },
  { name: "Saylani-GPT", description: "AI chatbot built with Next.js", language: "JavaScript", color: "#f1e05a", stars: 98, forks: 54, updated: "Updated 5 days ago" },
  { name: "Weather-Finder", description: "A simple weather application", language: "React", color: "#61dafb", stars: 72, forks: 40, updated: "Updated last week" },
  { name: "Instagram-login-page", description: "Responsive login page UI clone", language: "CSS", color: "#563d7c", stars: 60, forks: 32, updated: "Updated 2 weeks ago" },
  { name: "Shadcn-ui-Bio_card", description: "Modern profile card component", language: "TypeScript", color: "#3178c6", stars: 34, forks: 12, updated: "Updated 3 weeks ago" },
  { name: "Saylani-GPT-UI", description: "Clean chat interface concept", language: "JavaScript", color: "#f1e05a", stars: 21, forks: 8, updated: "Updated last month" },
];

const navItems = [
  ["Overview", Home], ["Repositories", BookMarked], ["Projects", LayoutDashboard],
  ["Packages", Package], ["Stars", Star],
];

const activity = [
  { icon: GitFork, title: "Pushed commits to", repo: "APNEX-Complete", time: "2 hours ago" },
  { icon: Plus, title: "Created a new repository", repo: "github-dashboard", time: "Yesterday" },
  { icon: Star, title: "Starred", repo: "next.js", time: "3 days ago" },
  { icon: CircleDot, title: "Opened an issue in", repo: "Weather-Finder", time: "1 week ago" },
];

function ContributionGrid() {
  const cells = Array.from({ length: 364 }, (_, i) => {
    const value = (i * 17 + Math.floor(i / 7) * 11) % 10;
    return value < 3 ? 0 : value < 5 ? 1 : value < 7 ? 2 : value < 9 ? 3 : 4;
  });
  return (
    <div className="contribution-scroll">
      <div className="month-row">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className="graph-wrap">
        <div className="day-labels"><span>Mon</span><span>Wed</span><span>Fri</span></div>
        <div className="contribution-grid">
          {cells.map((level, i) => <span key={i} className={`contribution-cell level-${level}`} title={`${level} contributions`} />)}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredRepos = repositories.filter((repo) =>
    `${repo.name} ${repo.description}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><Github size={31} fill="currentColor" /><span>GitHub</span><button className="mobile-close" onClick={() => setMenuOpen(false)}><X size={20}/></button></div>
        <div className="side-profile">
          <div className="avatar avatar-small">M</div>
          <div><strong>MusaddiqZaheer</strong><small>Personal account</small></div>
        </div>
        <nav className="side-nav">
          {navItems.map(([label, Icon]) => (
            <button key={label} className={active === label ? "nav-item active" : "nav-item"} onClick={() => { setActive(label); setMenuOpen(false); }}>
              <Icon size={18}/><span>{label}</span>{label === "Repositories" && <small className="nav-count">12</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={18}/><span>Settings</span></button>
          <div className="upgrade-card"><div className="upgrade-icon">✦</div><strong>Make it yours</strong><p>Showcase your work and keep your projects organized.</p><button onClick={() => setActive("Repositories")}>Explore repositories</button></div>
          <p className="side-foot">© 2026 GitHub Dashboard UI</p>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={21}/></button>
          <div className="search-box"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search repositories..." /><kbd>/</kbd></div>
          <div className="top-actions"><button aria-label="Notifications"><Bell size={19}/><i /></button><button aria-label="Create"><Plus size={20}/><ChevronDown size={13}/></button><div className="avatar avatar-top">M</div></div>
        </header>

        <div className="profile-tabs">
          {navItems.map(([label, Icon]) => <button key={label} onClick={() => setActive(label)} className={active === label ? "tab active-tab" : "tab"}><Icon size={16}/>{label}{label === "Repositories" && <span>12</span>}</button>)}
        </div>

        <div className="content">
          <section className="profile-header">
            <div className="profile-main">
              <div className="avatar avatar-large">M</div>
              <div className="profile-copy">
                <h1>M Musaddiq</h1><p className="username">MusaddiqZaheer</p>
                <p className="bio">Full Stack Developer | MERN &amp; Next.js Enthusiast</p>
                <div className="profile-meta"><span><MapPin size={15}/> Karachi, Pakistan</span><span><LinkIcon size={15}/> github.com/MusaddiqZaheer</span><span><CalendarDays size={15}/> Joined 2024</span></div>
                <button className="edit-button">Edit profile</button>
              </div>
            </div>
            <div className="stats">
              <div className="stat-card"><BookMarked/><strong>12</strong><span>Repositories</span></div>
              <div className="stat-card"><Users/><strong>250</strong><span>Followers</span></div>
              <div className="stat-card"><Users/><strong>180</strong><span>Following</span></div>
            </div>
          </section>

          <div className="dashboard-grid">
            <div className="left-column">
              <section className="panel contribution-panel">
                <div className="panel-heading"><div><Activity size={19}/><h2>Contribution activity</h2></div><button>Last 12 months <ChevronDown size={14}/></button></div>
                <ContributionGrid />
                <div className="contribution-footer"><span><i className="green-dot"/> 1,240 contributions in the last year</span><div className="legend">Less <i className="level-0"/><i className="level-1"/><i className="level-2"/><i className="level-3"/><i className="level-4"/> More</div></div>
              </section>

              <section className="panel repos-panel">
                <div className="panel-heading"><div><h2>My repositories</h2><span className="pill">12</span></div><button onClick={() => setActive("Repositories")}>View all <ArrowUpRight size={15}/></button></div>
                <div className="repo-grid">
                  {filteredRepos.map((repo) => <article className="repo-card" key={repo.name}>
                    <div className="repo-title"><BookMarked size={17}/><a>{repo.name}</a><MoreHorizontal size={17}/></div>
                    <p>{repo.description}</p>
                    <div className="repo-details"><span><i style={{ background: repo.color }}/>{repo.language}</span><span><Star size={14}/>{repo.stars}</span><span><GitFork size={14}/>{repo.forks}</span></div>
                    <small>{repo.updated}</small>
                  </article>)}
                  {filteredRepos.length === 0 && <p className="empty-state">No repositories match your search.</p>}
                </div>
              </section>
            </div>

            <div className="right-column">
              <section className="panel popular-panel">
                <div className="panel-heading"><h2>Popular repositories</h2><button onClick={() => setActive("Repositories")}>See all <ArrowUpRight size={15}/></button></div>
                {repositories.slice(0, 4).map((repo, i) => <div className="popular-repo" key={repo.name}><div className={`repo-icon repo-icon-${i}`}><Code2 size={17}/></div><div><strong>{repo.name}</strong><small>{repo.description}</small></div><span><Star size={14}/>{repo.stars}</span></div>)}
              </section>
              <section className="panel activity-panel">
                <div className="panel-heading"><div><Activity size={18}/><h2>Recent activity</h2></div><button>See all <ArrowUpRight size={15}/></button></div>
                <div className="timeline">
                  {activity.map((item, i) => <div className="timeline-item" key={i}><div className="timeline-icon"><item.icon size={15}/></div><div><p>{item.title} <b>{item.repo}</b></p><small>{item.time}</small></div></div>)}
                </div>
              </section>
              <section className="panel about-panel"><h2>About</h2><p>Building useful web experiences with modern frontend technologies.</p><div><Code2 size={15}/> JavaScript · React · Next.js</div><div><MapPin size={15}/> Karachi, Pakistan</div></section>
            </div>
          </div>
          <footer className="footer"><span><Github size={16}/> GitHub Dashboard</span><span>Designed for learning · Frontend demo</span></footer>
        </div>
      </section>
    </main>
  );
}
