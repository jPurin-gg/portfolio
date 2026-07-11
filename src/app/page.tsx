import { Header } from "@/components/Header";
import { ProjectList } from "@/components/ProjectList";
import { About, Contact, Experience, FitLogDetail, Hero, Research, SkillList } from "@/components/Sections";
import { getPortfolioData } from "@/lib/data";

export default async function Home() {
  const data = await getPortfolioData();
  return (
    <>
      <Header name={data.profile.name} handle={data.profile.handle} />
      <main id="top">
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <SkillList skills={data.skills} />
        <FitLogDetail fitlog={data.fitlog} />
        {data.experiences.map((experience) => (
          <Experience key={experience.id} experience={experience} />
        ))}
        <Research research={data.research} />
        <section className="page-shell section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">その他の制作物</h2>
          </div>
          <ProjectList projects={data.otherProjects} />
        </section>
        <Contact profile={data.profile} />
      </main>
      <footer className="page-shell site-footer">
        <span>{data.profile.name}</span>
        <span>バックエンド / インフラエンジニア志望</span>
      </footer>
    </>
  );
}
