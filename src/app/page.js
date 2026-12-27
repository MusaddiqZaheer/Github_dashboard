
"use client";

import {
  Github,
  Search,
  Plus,
  CircleDot,
  GitPullRequest,
  Bell,
  Menu,
  BookOpen,
  FolderKanban,
  Package,
  Star,
  Users,
  MapPin,
  Link as LinkIcon,
  Building2,
  CalendarDays,
  ChevronDown,
  MoreHorizontal,
} from "lucide-react";

const repositories = [
  { name: "APNEX-Complete", description: "Full Stack E-commerce Marketplace", language: "JavaScript", color: "#f1e05a", stars: 12, forks: 4 },
  { name: "Saylani-GPT", description: "AI powered chat application", language: "JavaScript", color: "#f1e05a", stars: 8, forks: 2 },
  { name: "Weather-Finder", description: "Weather application using API", language: "HTML", color: "#e34c26", stars: 5, forks: 1 },
  { name: "Instagram-login-page", description: "Instagram login page UI clone", language: "CSS", color: "#563d7c", stars: 3, forks: 0 },
  { name: "Shadcn-ui-Bio_card", description: "Modern responsive bio card", language: "TypeScript", color: "#3178c6", stars: 2, forks: 0 },
  { name: "github-dashboard", description: "GitHub profile dashboard UI", language: "JavaScript", color: "#f1e05a", stars: 1, forks: 0 },
];

// Reduced green contribution squares
const contributionDays = Array.from({ length: 371 }, (_, i) => {
  const levels = [0, 0, 0, 0, 0, 0, 0, 1, 1, 2];
  return levels[(i * 7 + Math.floor(i / 7) * 3) % levels.length];
});

const levelClass = (level) => `contribution level-${level}`;

export default function Home() {
  return (
    <main className="github-page">
      <header className="topbar">
        <div className="topbar-left">
          <button className="icon-button menu-button">
            <Menu size={20} />
          </button>
          <Github className="github-logo" size={34} fill="white" />
          <span className="top-username">MusaddiqZaheer</span>
        </div>

        <div className="topbar-right">
          <div className="search-box">
            <Search size={16} />
            <span>Type / to search</span>
            <kbd>/</kbd>
          </div>

          <button className="icon-button">
            <Plus size={19} />
            <ChevronDown size={13} />
          </button>

          <button className="icon-button">
            <CircleDot size={19} />
          </button>

          <button className="icon-button">
            <GitPullRequest size={19} />
          </button>

          <button className="icon-button">
            <Bell size={19} />
          </button>

          <div className="mini-avatar">M</div>
        </div>
      </header>

      <nav className="profile-tabs">
        <a className="tab active">
          <BookOpen size={16} /> Overview
        </a>

        <a className="tab">
          <BookOpen size={16} /> Repositories
          <span className="tab-count">6</span>
        </a>

        <a className="tab">
          <FolderKanban size={16} /> Projects
        </a>

        <a className="tab">
          <Package size={16} /> Packages
        </a>

        <a className="tab">
          <Star size={16} /> Stars
        </a>
      </nav>

      <div className="profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-avatar">M</div>

          <h1>M Musaddiq</h1>

          <p className="profile-handle">MusaddiqZaheer</p>

          <p className="profile-bio">
            Full Stack Developer | Learning and building modern web applications.
          </p>

          <button className="follow-button">Follow</button>

          <div className="profile-stats">
            <span>
              <Users size={16} />
              <b>0</b> followers
            </span>

            <span>
              <span className="following-dot">●</span>
              <b>0</b> following
            </span>
          </div>

          <div className="profile-details">
            <p>
              <Building2 size={16} /> Developer
            </p>

            <p>
              <MapPin size={16} /> Pakistan
            </p>

            <p>
              <LinkIcon size={16} />
              <a href="https://github.com/MusaddiqZaheer">
                github.com/MusaddiqZaheer
              </a>
            </p>

            <p>
              <CalendarDays size={16} /> Joined GitHub
            </p>
          </div>

          <div className="sidebar-divider" />

          <p className="block-link">Block or report user</p>
        </aside>

        <section className="profile-content">
          <div className="section-heading">
            <h2>Popular repositories</h2>

            <button className="customize-button">
              <MoreHorizontal size={18} />
              Customize your pins
            </button>
          </div>

          <div className="repo-grid">
            {repositories.slice(0, 6).map((repo) => (
              <article className="repo-card" key={repo.name}>
                <div className="repo-title-row">
                  <a
                    href={`https://github.com/MusaddiqZaheer/${repo.name}`}
                    className="repo-name"
                  >
                    {repo.name}
                  </a>

                  <span className="public-label">Public</span>
                </div>

                <p className="repo-description">
                  {repo.description}
                </p>

                <div className="repo-meta">
                  <span>
                    <i style={{ background: repo.color }} />
                    {repo.language}
                  </span>

                  <span>
                    <Star size={14} /> {repo.stars}
                  </span>

                  <span>
                    <GitPullRequest size={14} /> {repo.forks}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="contributions-heading">
            <h2>0 contributions in the last year</h2>

            <div className="year-buttons">
              <button className="year-button">
                2025 <ChevronDown size={14} />
              </button>

              <button className="year-button">
                2026 <ChevronDown size={14} />
              </button>
            </div>
          </div>

          <div className="contribution-panel">
            <div className="months">
              {[
                "Dec", "Jan", "Feb", "Mar", "Apr",
                "May", "Jun", "Jul", "Aug", "Sep",
                "Oct", "Nov", "Dec"
              ].map((month, i) => (
                <span key={`${month}-${i}`}>{month}</span>
              ))}
            </div>

            <div className="graph-area">
              <div className="weekdays">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              <div className="contribution-grid">
                {contributionDays.map((level, i) => (
                  <span
                    className={levelClass(level)}
                    key={i}
                    title="Contribution activity"
                  />
                ))}
              </div>
            </div>

            <div className="graph-footer">
              <a href="https://docs.github.com/en/account-and-profile">
                Learn how we count contributions
              </a>

              <div className="legend">
                <span>Less</span>

                {[0, 1, 2, 3, 4].map((n) => (
                  <i key={n} className={levelClass(n)} />
                ))}

                <span>More</span>
              </div>
            </div>
          </div>

          <div className="activity-heading">
            <h2>Contribution activity</h2>
          </div>

          <div className="activity-month">
            <span className="activity-line" />
            <b>December 2026</b>
          </div>

          <p className="no-activity">
            MusaddiqZaheer has no activity yet for this period.
          </p>

          <div className="show-more">
            <button>Show more activity</button>
          </div>

          <footer className="github-footer">
            <Github size={19} />
            <span>© 2026 GitHub, Inc.</span>
            <a href="https://docs.github.com/">Docs</a>
            <a href="https://support.github.com/">Support</a>
          </footer>
        </section>
      </div>
    </main>
  );
}
