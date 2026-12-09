import { useEffect, useState } from "react";
import styled from "styled-components";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import logo from "../assets/logo.png";
import { useSite } from "../context/SiteContext";
import { t } from "../translations";

const Progress = styled.div`
  position: fixed;
  inset: 0 0 auto;
  height: 2px;
  z-index: 1400;
  background: transparent;
  > span {
    display: block;
    height: 100%;
    background: var(--gold);
  }
`;
const HeaderShell = styled.header`
  position: fixed;
  inset: 18px 0 auto;
  z-index: 1300;
  pointer-events: none;
  .layout {
    width: min(1460px, calc(100% - 40px));
    margin: auto;
    display: grid;
    grid-template-columns: minmax(260px, 1fr) auto minmax(260px, 1fr);
    align-items: center;
    gap: 20px;
  }
  @media (max-width: 1180px) {
    inset: 12px 0 auto;
    .layout {
      width: min(100% - 24px, 1460px);
      grid-template-columns: 1fr auto;
    }
  }
`;
const Brand = styled.a`
  pointer-events: auto;
  justify-self: start;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 7px 9px;
  img {
    width: 120px;
    height: 120px;
    object-fit: contain;
    background: transparent !important;
    border: 0 !important;
    padding: 0 !important;
    mix-blend-mode: multiply;
  }
  strong {
    display: block;
    font-size: 16px;
    white-space: nowrap;
  }
  .en {
    font-size: 8px;
    letter-spacing: 0.2em;
    color: var(--muted);
    margin-top: 3px;
  }
  :root[data-theme="dark"] & img {
    mix-blend-mode: screen;
  }
  @media (max-width: 640px) {
    strong,
    .en {
      display: none;
    }
    img {
      width: 54px;
      height: 54px;
    }
  }
`;
const NavPill = styled.nav`
  pointer-events: auto;
  justify-self: center;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 7px 10px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(2, 8, 23, 0.52);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 10px 34px rgba(0, 0, 0, 0.1);
  :root[data-theme="light"] & {
    background: rgba(255, 255, 255, 0.42);
    box-shadow: 0 10px 34px rgba(17, 32, 51, 0.07);
  }
  a {
    position: relative;
    font-size: 13px;
    font-weight: 650;
    color: var(--text);
    padding: 10px 13px;
    border-radius: 999px;
    white-space: nowrap;
    transition:
      color 0.2s,
      background 0.2s,
      transform 0.2s;
  }
  a:hover,
  a.active {
    color: var(--text);
    background: rgba(255, 255, 255, 0.055);
  }
  :root[data-theme="light"] & a {
    color: #111820;
  }
  :root[data-theme="light"] & a:hover,
  :root[data-theme="light"] & a.active {
    color: #071b36;
    background: rgba(7, 27, 54, 0.075);
  }
  a.active:after {
    content: "";
    position: absolute;
    inset: auto 16px 4px;
    height: 1px;
    background: var(--gold);
  }
  @media (max-width: 1180px) {
    display: none;
  }
`;
const Actions = styled.div`
  pointer-events: auto;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 8px;
`;
const Control = styled.button`
  height: 42px;
  min-width: 42px;
  padding: 0 12px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(2, 8, 23, 0.45);
  backdrop-filter: blur(16px);
  cursor: pointer;
  display: grid;
  place-items: center;
  font-weight: 800;
  :root[data-theme="light"] & {
    background: rgba(255, 255, 255, 0.44);
  }
`;
const Quote = styled.a`
  height: 42px;
  padding: 0 16px;
  border: 1px solid rgba(199, 154, 59, 0.72);
  border-radius: 12px;
  background: rgba(2, 8, 23, 0.42);
  backdrop-filter: blur(16px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  color: var(--text);
  :root[data-theme="light"] & {
    background: rgba(255, 255, 255, 0.42);
  }
  @media (max-width: 720px) {
    display: none;
  }
`;
const MenuButton = styled(Control)`
  @media (min-width: 1181px) {
    display: none;
  }
`;
const Mobile = styled.div`
  position: fixed;
  inset: 82px 12px auto;
  z-index: 1290;
  background: var(--surface);
  border: 1px solid var(--line-strong);
  border-radius: 22px;
  padding: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  nav {
    display: grid;
  }
  a {
    font-size: 18px;
    font-weight: 700;
    padding: 14px;
    border-bottom: 1px solid var(--line);
  }
  .mobile-quote {
    display: inline-flex;
    margin-top: 16px;
    border: 1px solid var(--gold);
    border-radius: 12px;
    padding: 12px 16px;
    color: var(--gold);
    font-weight: 800;
  }
`;
export default function Header() {
  const { lang, setLang, theme, setTheme } = useSite();
  const c = t[lang];
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const items = [
    "home",
    "about",
    "services",
    "projects",
    "equipment",
    "testimonials",
    "contact",
  ];
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      let current = "home";
      items.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) current = id;
      });
      setActive(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <Progress>
        <span style={{ width: `${progress}%` }} />
      </Progress>
      <HeaderShell>
        <div className="layout">
          <Brand href="#home">
            <img src={logo} alt={c.brand} />
            <div>
              <strong>{c.brand}</strong>
              <div className="en">{c.brandEn}</div>
            </div>
          </Brand>
          <NavPill>
            {items.map((id) => (
              <a
                key={id}
                className={active === id ? "active" : ""}
                href={`#${id}`}
              >
                {c.nav[id]}
              </a>
            ))}
          </NavPill>
          <Actions>
            <Quote href="#contact">{c.quote}</Quote>
            <Control onClick={() => setLang(lang === "ar" ? "en" : "ar")}>
              {c.languageButton}
            </Control>
            <Control
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </Control>
            <MenuButton onClick={() => setOpen((v) => !v)}>
              {open ? <FiX /> : <FiMenu />}
            </MenuButton>
          </Actions>
        </div>
      </HeaderShell>
      {open && (
        <Mobile>
          <nav>
            {items.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                {c.nav[id]}
              </a>
            ))}
          </nav>
          <a
            className="mobile-quote"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            {c.quote}
          </a>
        </Mobile>
      )}
    </>
  );
}
