import { FaGithub, FaLinkedin } from "react-icons/fa";
import { VscMail, VscLinkExternal } from "react-icons/vsc";
const email = "josuealvro@gmail.com";
const channels = [
  { icon: VscMail, label: "Correo", value: email, href: "mailto:" + email },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "Josué Álvarez Rodríguez",
    href: "https://www.linkedin.com/in/josu%C3%A9-alvarez-rodr%C3%ADguez-012249264/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "@josuedevx",
    href: "https://github.com/josuedevx",
  },
];
export default function Contact() {
  return (
    <div className="content contact">
      <h1>Contacto</h1>
      <p className="lead">
        ¿Tienes una vacante o un proyecto en mente? Escríbeme y te respondo a la
        brevedad.
      </p>
      {channels.map(({ icon: Icon, label, value, href }) => (
        <a key={label} href={href}>
          <Icon />
          <span>
            <strong>{label}</strong>
            {value}
          </span>
          <VscLinkExternal />
        </a>
      ))}
    </div>
  );
}
