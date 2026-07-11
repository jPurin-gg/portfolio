import { Header } from "@/components/Header";
import {
  About,
  Contact,
  Education,
  Hero,
  SkillList,
  TechnicalWork,
  WorkHistory
} from "@/components/Sections";
import { getPortfolioData } from "@/lib/data";

export default async function Home() {
  const data = await getPortfolioData();
  const nutmeg = data.experiences.find(({ id }) => id === "nutmeg");

  if (!nutmeg) return null;

  return (
    <>
      <Header name={data.profile.name} handle={data.profile.handle} />
      <main id="top">
        <Hero profile={data.profile} />
        <About profile={data.profile} />
        <TechnicalWork fitlog={data.fitlog} nutmeg={nutmeg} projects={data.otherProjects} />
        <Education profile={data.profile} research={data.research} />
        <WorkHistory experiences={data.workExperiences} />
        <SkillList skills={data.skills} />
        <Contact profile={data.profile} />
      </main>
      <footer className="page-shell site-footer">
        <span>{data.profile.name}</span>
        <span>バックエンド / インフラエンジニア志望</span>
      </footer>
    </>
  );
}
