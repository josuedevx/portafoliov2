import { Link } from "react-router-dom";
import { VscArrowRight } from "react-icons/vsc";
import { DownloadCV, Tags } from "../components/Profile";
import { featured } from "../projects";

export default function Home() {
  return (
    <div className="content">
      <section className="hero">
        <div>
          <p className="kicker">Desarrollador Full Stack</p>
          <h1>Josué Álvarez Rodríguez</h1>
          <p className="lead">
            Construyo plataformas web en producción con React, Next.js, Node.js,
            PHP/Laravel y MySQL. Desarrollo APIs REST, autenticación, pagos con
            Stripe y productos SaaS de principio a fin.
          </p>
        </div>
        <img
          src={import.meta.env.BASE_URL + "assets/yo3.jpg"}
          alt="Josué Álvarez Rodríguez"
        />
      </section>
      <Tags
        items={[
          "JavaScript",
          "React",
          "Next.js",
          "Node.js",
          "PHP / Laravel",
          "MySQL",
          "APIs REST",
          "Stripe",
        ]}
      />
      <div className="actions">
        <Link className="button primary" to="/projects">
          Ver proyectos <VscArrowRight />
        </Link>
        <DownloadCV />
        <Link className="button" to="/contact">
          Contactar
        </Link>
      </div>
      <p className="proof">
        Más de 10 plataformas web · Autenticación para más de 1,200 usuarios ·
        Pagos en producción
      </p>
      <Link to="/projects" className="spotlight">
        <div className="art invitations">
          <featured.icon />
        </div>
        <div className="details">
          <p className="kicker">Proyecto destacado</p>
          <h2>{featured.name}</h2>
          <p>
            Plataforma de invitaciones digitales con Next.js y Laravel. Incluye
            planes, pagos con Stripe y confirmación de asistencia (RSVP) con
            códigos de acceso.
          </p>
          <Tags items={featured.stack} />
          <span className="more">Ver en proyectos →</span>
        </div>
      </Link>
    </div>
  );
}
