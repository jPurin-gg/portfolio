"use client";

import type { OtherProjectData } from "@/lib/data";

type EnrichedProject = OtherProjectData & {
  githubUrl: string;
  githubLanguage: string | null;
  githubUpdatedAt: string | null;
};

export function ProjectList({ projects }: { projects: EnrichedProject[] }) {
  function openDialog(id: string) {
    const dialog = document.getElementById(id);
    if (dialog instanceof HTMLDialogElement) dialog.showModal();
  }

  function closeDialog(id: string) {
    const dialog = document.getElementById(id);
    if (dialog instanceof HTMLDialogElement) dialog.close();
  }

  return (
    <div className="project-list">
      {projects.map((project) => {
        const dialogId = `project-${project.id}`;
        const technologies = Array.from(
          new Set([project.githubLanguage, ...project.technologies].filter(Boolean))
        );
        return (
          <article className="project-row" key={project.id}>
            <div>
              <p className="code-label">{project.repo}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="technology-line">{technologies.join(" / ")}</p>
            </div>
            <div className="project-actions">
              {project.liveUrl ? (
                <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
                  公開サイト
                </a>
              ) : null}
              <button
                className={project.liveUrl ? "button secondary" : "button"}
                type="button"
                onClick={() => openDialog(dialogId)}
              >
                詳細
              </button>
              <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                GitHubでコードを見る
              </a>
            </div>
            <dialog
              className="project-popover"
              id={dialogId}
              onClick={(event) => {
                if (event.currentTarget === event.target) closeDialog(dialogId);
              }}
            >
              <div className="popover-header">
                <div>
                  <p className="code-label">{project.repo}</p>
                  <h3>{project.title}</h3>
                </div>
                <button
                  className="button secondary compact"
                  type="button"
                  onClick={() => closeDialog(dialogId)}
                >
                  閉じる
                </button>
              </div>
              <dl className="detail-list">
                <div>
                  <dt>開発背景</dt>
                  <dd>{project.background}</dd>
                </div>
                <div>
                  <dt>工夫</dt>
                  <dd>{project.ingenuity}</dd>
                </div>
                <div>
                  <dt>課題</dt>
                  <dd>{project.challenge}</dd>
                </div>
                <div>
                  <dt>今後</dt>
                  <dd>{project.nextStep}</dd>
                </div>
                <div>
                  <dt>制作情報</dt>
                  <dd>
                    {project.developmentType} / {project.period} / {project.role}
                  </dd>
                </div>
              </dl>
              <div className="popover-actions">
                {project.liveUrl ? (
                  <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
                    公開サイト
                  </a>
                ) : null}
                <a className="text-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                  GitHubでコードを見る
                </a>
              </div>
            </dialog>
          </article>
        );
      })}
    </div>
  );
}
