import { DownloadCV, Tags } from "../components/Profile";
const skills = {
  Frontend: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS"],
  Backend: [
    "Node.js",
    "Express",
    "PHP",
    "Laravel",
    "APIs REST",
    "JWT",
    "Stripe",
  ],
  Datos: ["MySQL", "PostgreSQL"],
  "Infraestructura y herramientas": [
    "Docker",
    "Google Cloud",
    "Cloudflare Workers",
    "Plesk",
    "Vercel",
    "Git/GitHub",
    "Postman",
  ],
};
export default function About() {
  return (
    <div className="content">
      <h1>Sobre mí</h1>
      <div className="bio">
        <section>
          <p>
            Soy Ingeniero en Sistemas Computacionales y desarrollador full
            stack. Trabajo con JavaScript, React, Next.js, Node.js, PHP/Laravel
            y MySQL. Construyo APIs REST e integro autenticación segura y pagos
            en línea con Stripe.
          </p>
          <p>
            Actualmente en Link Socially desarrollo una plataforma SaaS de
            audiolibros con Node.js/Express y MySQL, autenticación JWT y pagos
            con Stripe Checkout y webhooks.
          </p>
          <p>
            En Turing Inteligencia Artificial lideré el desarrollo de más de 10
            plataformas web empresariales con React y Node.js desplegadas en
            Google Cloud. Implementé autenticación federada (Okta/PingOne,
            SAML/JWT) para más de 1,200 usuarios y un portal con más de 5,000
            documentos PDF. También capacité a más de 100 usuarios en el uso de
            esas plataformas.
          </p>
          <p>
            Además, he desarrollado una plataforma de invitaciones digitales con
            Next.js y Laravel, Shutter Terms para contratos de servicios
            fotográficos y DosisClara, una PWA y app móvil de recordatorios. Me
            interesa llevar productos completos a producción, desde el diseño de
            datos y la API hasta los pagos, el despliegue y el monitoreo.
          </p>
          <DownloadCV />
        </section>
        <dl>
          <dt>Formación</dt>
          <dd>
            Ingeniería en Sistemas Computacionales · Universidad Politécnica de
            Atlacomulco (2023)
          </dd>
          <dt>Stack principal</dt>
          <dd>
            JavaScript · React · Next.js · Node.js/Express · PHP/Laravel · MySQL
            · APIs REST
          </dd>
          <dt>Ubicación</dt>
          <dd>Tlalpujahua, Michoacán, México</dd>
          <dt>Idiomas</dt>
          <dd>Español nativo e inglés intermedio con lectura técnica fluida</dd>
        </dl>
      </div>
      <h2>Habilidades</h2>
      <div className="cards">
        {Object.entries(skills).map(([name, items]) => (
          <section key={name}>
            <h3>{name}</h3>
            <Tags items={items} />
          </section>
        ))}
      </div>
    </div>
  );
}
