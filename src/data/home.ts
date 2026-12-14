import { FaLocationDot, FaGraduationCap } from "react-icons/fa6";
import { FaUniversity } from "react-icons/fa";
import { contactInfo } from "./contact";

export const homeData = {
  myImage: import.meta.env.BASE_URL + "assets/yo3.jpg",
  contactInfo: [
    contactInfo[0],
    {
      Icon: FaLocationDot,
      Label: "Tlalpujahua, Michoacán",
      Link: "https://www.google.com/maps/search/?api=1&query=Tlalpujahua%2C+Michoacan",
    },
  ],
  education: [
    { Icon: FaGraduationCap, Label: "Ingeniero en Sistemas Computacionales" },
    {
      Icon: FaUniversity,
      Label: "Universidad Politécnica de Atlacomulco (2023)",
    },
  ],
  social: contactInfo.slice(1),
};
