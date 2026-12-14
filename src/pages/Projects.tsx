import { projects } from "../projects";
import { Tags } from "../components/Profile";
import { VscLock, VscLinkExternal, VscGithub } from "react-icons/vsc";

export default function Projects() {
  return (
    <div className="content">
      <h1>Proyectos</h1>
      <div className="cards">
        {projects.map(
          ({ name, description, role, stack, icon: Icon, repo, demo }) => (
            <article key={name}>
              <div className="art" aria-hidden="true">
                <Icon />
              </div>
              <div className="details">
                <p className="kicker">{role}</p>
                <h2>{name}</h2>
                <p>{description}</p>
                <Tags items={stack} />
                <div className="links">
                  {repo && (
                    <a href={repo} aria-label={"Código de " + name}>
                      <VscGithub /> Código
                    </a>
                  )}
                  {demo && (
                    <a href={demo} aria-label={"Demo de " + name}>
                      <VscLinkExternal /> Demo
                    </a>
                  )}
                  {!repo && !demo && (
                    <span>
                      <VscLock /> Proyecto privado · Disponible para platicar en
                      entrevista
                    </span>
                  )}
                </div>
              </div>
            </article>
          ),
        )}
      </div>
    </div>
  );
}
