import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";

export const email = "josuealvro@gmail.com";
export const contactInfo = [
  { Icon: IoMdMail, Label: email, Link: "mailto:" + email },
  { Icon: FaGithub, Label: "GitHub", Link: "https://github.com/josuedevx" },
  {
    Icon: FaLinkedin,
    Label: "LinkedIn",
    Link: "https://www.linkedin.com/in/josu%C3%A9-alvarez-rodr%C3%ADguez-012249264/",
  },
];
