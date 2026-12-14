import { useEffect, useRef } from "react";
import {
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import {
  VscFiles,
  VscAccount,
  VscMail,
  VscSettingsGear,
  VscSourceControl,
  VscCode,
} from "react-icons/vsc";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Theme from "./pages/Theme";

const pages = [
  { path: "/", label: "Inicio", file: "home.js", icon: VscFiles, Page: Home },
  {
    path: "/about",
    label: "Sobre mí",
    file: "about.html",
    icon: VscAccount,
    Page: About,
  },
  {
    path: "/projects",
    label: "Proyectos",
    file: "projects.json",
    icon: VscCode,
    Page: Projects,
  },
  {
    path: "/contact",
    label: "Contacto",
    file: "contact.ts",
    icon: VscMail,
    Page: Contact,
  },
  {
    path: "/theme",
    label: "Temas",
    file: "theme.css",
    icon: VscSettingsGear,
    Page: Theme,
  },
];

export default function App() {
  const { pathname } = useLocation();
  const current = pages.find((p) => p.path === pathname) ?? pages[0];
  const editor = useRef<HTMLElement>(null);
  useEffect(() => {
    document.title = current.label + " | Josué Álvarez Rodríguez";
    editor.current?.scrollTo(0, 0);
    editor.current?.focus({ preventScroll: true });
  }, [current]);
  return (
    <div className="workspace">
      <header>
        <img
          src={import.meta.env.BASE_URL + "assets/vscode_icon.svg"}
          width="19"
          alt=""
        />
        Josué Álvarez Rodríguez · Portafolio
        <span aria-hidden="true" />
      </header>
      <nav className="rail" aria-label="Secciones">
        {pages.map(({ path, label, icon: Icon }) => (
          <NavLink key={path} to={path} aria-label={label} title={label}>
            <Icon />
          </NavLink>
        ))}
      </nav>
      <nav className="files" aria-label="Explorador de archivos">
        <p>EXPLORADOR</p>
        <strong>⌄ PORTAFOLIO</strong>
        {pages.map(({ path, file, label }) => (
          <NavLink key={path} to={path}>
            <span>{file}</span> {label}
          </NavLink>
        ))}
      </nav>
      <div className="editor">
        <nav className="tabs" aria-label="Pestañas">
          {pages.map(({ path, label, file }) => (
            <NavLink key={path} to={path} title={file}>
              {label}
              <small>{file}</small>
            </NavLink>
          ))}
        </nav>
        <main tabIndex={-1} ref={editor}>
          <Routes>
            {pages.map(({ path, Page }) => (
              <Route key={path} path={path} element={<Page />} />
            ))}
            <Route path="*" element={<Navigate replace to="/" />} />
          </Routes>
        </main>
      </div>
      <footer>
        <VscSourceControl /> main <span>{current.file} · UTF-8</span>
      </footer>
    </div>
  );
}
