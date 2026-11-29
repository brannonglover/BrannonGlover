import { useEffect, useState } from "react";
import Icon from "./components/Icon";
import ThemeToggle from "./components/ThemeToggle";
import me from "./assets/me.png";
import {
  education,
  experience,
  links,
  profile,
  skills,
  type Job,
} from "./data/profile";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
] as const;

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function JobCard({ job, current }: { job: Job; current: boolean }) {
  const multiple = job.roles.length > 1;
  const first = job.roles[job.roles.length - 1];
  const last = job.roles[0];

  return (
    <li className={`job${current ? " job--current" : ""}`}>
      <div className="job__head">
        <h3 className="job__company">
          {job.company}
          {current && <span className="badge badge--accent">Current</span>}
          {job.contract && <span className="badge">Contract</span>}
        </h3>
        {multiple && (
          <span className="job__dates">
            {first.start} – {last.end}
          </span>
        )}
      </div>

      <ol className={multiple ? "roles roles--multiple" : "roles"}>
        {job.roles.map((role) => (
          <li key={role.title} className="role">
            <div className="role__head">
              <h4 className="role__title">{role.title}</h4>
              <span className="role__dates">
                {role.start === role.end ? role.start : `${role.start} – ${role.end}`}
              </span>
            </div>
            <ul className="role__highlights">
              {role.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      {job.stack && (
        <ul className="chips chips--small" aria-label={`Tools used at ${job.company}`}>
          {job.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function App() {
  const active = useActiveSection(sections.map((s) => s.id));
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="layout">
        <header className="intro">
          <img
            className="intro__photo"
            src={me}
            alt="Portrait of Brannon Glover"
            width={112}
            height={112}
          />
          <h1 className="intro__name">{profile.name}</h1>
          <p className="intro__role">
            {profile.title} at <strong>{profile.company}</strong>
          </p>
          <p className="intro__location">{profile.location}</p>
          <p className="intro__summary">{profile.summary}</p>

          <nav className="toc" aria-label="Sections">
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={active === s.id ? "true" : undefined}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="intro__actions">
            <a className="button" href={profile.resume.href} download>
              <Icon name="download" />
              {profile.resume.label}
            </a>
            <ul className="social">
              {links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.name} (opens in a new tab)`}
                    title={link.name}
                  >
                    <Icon name={link.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </header>

        <main id="main" className="content">
          <section id="about" aria-labelledby="about-title">
            <h2 id="about-title" className="section-title">
              About
            </h2>
            {profile.about.map((p) => (
              <p key={p} className="prose">
                {p}
              </p>
            ))}
          </section>

          <section id="experience" aria-labelledby="experience-title">
            <h2 id="experience-title" className="section-title">
              Experience
            </h2>
            <ol className="jobs">
              {experience.map((job, i) => (
                <JobCard key={job.company} job={job} current={i === 0} />
              ))}
            </ol>
          </section>

          <section id="skills" aria-labelledby="skills-title">
            <h2 id="skills-title" className="section-title">
              Skills
            </h2>
            <dl className="skills">
              {skills.map((group) => (
                <div key={group.label} className="skills__group">
                  <dt>{group.label}</dt>
                  <dd>
                    <ul className="chips">
                      {group.skills.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="education" aria-labelledby="education-title">
            <h2 id="education-title" className="section-title">
              Education
            </h2>
            {education.map((e) => (
              <div key={e.degree} className="edu">
                <div className="role__head">
                  <h3 className="role__title">
                    {e.degree}, {e.major}
                  </h3>
                  <span className="role__dates">{e.year}</span>
                </div>
                <p className="edu__school">
                  {e.school} · {e.location}
                </p>
              </div>
            ))}
          </section>

          <footer className="footer">
            <p>
              © {year} {profile.name}. Built with React and Vite.
            </p>
            <div className="footer__actions">
              <ThemeToggle />
              <a
                href="https://github.com/brannonglover/BrannonGlover"
                target="_blank"
                rel="noopener noreferrer"
              >
                View source <Icon name="arrow" size={14} />
              </a>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
