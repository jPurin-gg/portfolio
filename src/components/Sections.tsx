import { ArchitectureDiagram } from "./ArchitectureDiagram";
import type { ExperienceData, PortfolioData } from "@/lib/data";

type Profile = PortfolioData["profile"];
type Skill = PortfolioData["skills"][number];
type FitLog = PortfolioData["fitlog"] & { githubUrl: string; githubUpdatedAt: string | null };
type ResearchData = PortfolioData["research"];

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="page-shell hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">バックエンド / インフラ志望</p>
        <h1 id="hero-title">{profile.headline}</h1>
        <p className="hero-lead">Web開発，サーバー構築，本番運用を経験しています．</p>
        <div className="hero-actions">
          <a className="button" href={profile.fitlogUrl} target="_blank" rel="noreferrer">
            FitLog
          </a>
          <a className="button secondary" href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export function About({ profile }: { profile: Profile }) {
  return (
    <section className="page-shell section concise-about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">本間 三暉</h2>
      <div>
        <p className="large-copy">{profile.summary}</p>
        <p className="short-facts">
          {profile.affiliation} {profile.grade}
          <br />
          {profile.major}
        </p>
      </div>
    </section>
  );
}

export function SkillList({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map(({ category }) => category)));
  const highlights = skills.filter(({ name }) =>
    ["Go", "TypeScript", "Next.js", "PostgreSQL", "Docker", "Linux", "Cloudflare Tunnel"].includes(name)
  );
  return (
    <section className="page-shell section compact-section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">技術</h2>
      <div>
        <div className="skill-summary">
          {categories.map((category) => (
            <p key={category}>
              <strong>{category}</strong>
              {skills
                .filter((skill) => skill.category === category)
                .map(({ name }) => name)
                .join(" / ")}
            </p>
          ))}
        </div>
        <details className="disclosure-panel">
          <summary>主な使用実績</summary>
          <div className="compact-details">
            {highlights.map((skill) => (
              <p key={skill.name}>
                <strong>{skill.name}</strong>
                <span>{skill.usage}</span>
              </p>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

export function FitLogDetail({ fitlog }: { fitlog: FitLog }) {
  const problem = fitlog.problemSolving;
  return (
    <section className="feature-section" id="fitlog" aria-labelledby="fitlog-title">
      <div className="page-shell">
        <header className="simple-feature-header">
          <div>
            <p className="eyebrow">個人開発</p>
            <h2 id="fitlog-title">{fitlog.title}</h2>
            <p className="large-copy">{fitlog.background}</p>
          </div>
          <div className="feature-actions">
            <a className="button" href={fitlog.liveUrl} target="_blank" rel="noreferrer">
              公開サイト
            </a>
            <a className="text-link" href={fitlog.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </header>
        <div className="fitlog-highlights">
          <p>
            <strong>使いやすさ</strong>最近使った種目とお気に入りへの短い導線
          </p>
          <p>
            <strong>設計</strong>Next.jsとGo APIを分離し，PostgreSQLで記録を管理
          </p>
          <p>
            <strong>運用</strong>DockerとCloudflare Tunnelで自宅サーバーから公開
          </p>
        </div>
        <ArchitectureDiagram title="構成" nodes={fitlog.architecture} />
        <details className="disclosure-panel feature-disclosure">
          <summary>設計と問題解決の詳細</summary>
          <div className="details-grid">
            <section>
              <h3>技術選定</h3>
              {fitlog.technologyChoices.map((choice) => (
                <p key={choice.name}>
                  <strong>{choice.name}</strong>
                  {choice.reason}
                </p>
              ))}
            </section>
            <section>
              <h3>Cloudflare Tunnelを選んだ理由</h3>
              <p>{problem.cause}</p>
              <p>{problem.decision}</p>
              <p>{problem.result}</p>
            </section>
            <section>
              <h3>今後</h3>
              <p>{problem.nextStep}</p>
              <p className="todo-note">TODO: {fitlog.apiTodo}</p>
            </section>
          </div>
        </details>
      </div>
    </section>
  );
}

export function Experience({ experience }: { experience: ExperienceData }) {
  const isNutmeg = experience.id === "nutmeg";
  return (
    <section
      className="page-shell section experience-compact"
      id={experience.id}
      aria-labelledby={`${experience.id}-title`}
    >
      <header>
        <p className="code-label">{experience.period}</p>
        <h2 id={`${experience.id}-title`}>{experience.organization}</h2>
        <p>{experience.role}</p>
      </header>
      <div>
        <p className="large-copy">{experience.summary}</p>
        <ul className="key-points">
          {experience.decisions.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <details className="disclosure-panel">
          <summary>担当と学びを見る</summary>
          <div className="details-grid">
            <section>
              <h3>担当</h3>
              <ul className="plain-list">
                {experience.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h3>チーム</h3>
              <p>{experience.team}</p>
              <h3>学び</h3>
              <p>{experience.learning}</p>
            </section>
          </div>
        </details>
        {isNutmeg ? (
          <ArchitectureDiagram
            title="公開・運用構成"
            nodes={["利用者", "Cloudflare", "Pages / 学内サーバー", "学園祭用Webシステム"]}
          />
        ) : null}
      </div>
    </section>
  );
}

export function Research({ research }: { research: ResearchData }) {
  return (
    <section className="page-shell section compact-section" id="research" aria-labelledby="research-title">
      <h2 id="research-title">研究</h2>
      <div>
        <h3>{research.title}</h3>
        <p className="large-copy">{research.purpose}</p>
        <details className="disclosure-panel">
          <summary>背景と検討課題</summary>
          <p>{research.background}</p>
          <ul className="plain-list">
            {research.questions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section className="page-shell section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">連絡</h2>
          <p>GitHub，FitLog，メールから確認・連絡できます．</p>
        </div>
        <div className="contact-actions">
          <a className="button" href={profile.contactUrl}>
            メール
          </a>
          <a className="button secondary" href={profile.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="text-link" href={profile.fitlogUrl} target="_blank" rel="noreferrer">
            FitLog
          </a>
        </div>
      </div>
    </section>
  );
}
