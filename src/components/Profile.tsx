import { VscCloudDownload } from "react-icons/vsc";
export function DownloadCV() {
  return (
    <a
      className="button"
      href={import.meta.env.BASE_URL + "assets/CV.pdf"}
      download="CV-Josue-Alvarez-Rodriguez.pdf"
    >
      <VscCloudDownload /> Descargar CV
    </a>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
