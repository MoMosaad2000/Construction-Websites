import { useState } from "react";
import styled from "styled-components";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import logo from "../assets/logo.png";
import bg2 from "../assets/bg2.jpg";
import { useSite } from "../context/SiteContext";
import { t } from "../translations";
import DottedJeddahMap from "./DottedJeddahMap";

const Section = styled.footer`
  position: relative;
  overflow: hidden;
  background: var(--bg);
  --map-dot: #f7f9fc;
  --map-glow: rgba(255, 255, 255, 0.82);
  --map-glow-soft: rgba(255, 255, 255, 0.34);
  .cta {
    min-height: 520px;
    display: flex;
    align-items: center;
    position: relative;
    border-bottom: 1px solid var(--line);
  }
  .back {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.28;
  }
  .shade {
    position: absolute;
    inset: 0;
    background: rgba(2, 8, 23, 0.62);
  }
  .cta-layout {
    position: relative;
    z-index: 2;
    width: 100%;
    display: grid;
    grid-template-columns: minmax(360px, 1fr) minmax(520px, 1.05fr);
    gap: clamp(30px, 6vw, 100px);
    align-items: center;
  }
  .map-slot {
    min-width: 0;
    padding: 18px 0;
  }
  .cta-content {
    max-width: 690px;
    justify-self: end;
    width: 100%;
  }
  .cta-content h2 {
    font-size: clamp(38px, 5vw, 68px);
    margin: 0;
  }
  .cta-content p {
    color: #bac3cf;
    line-height: 2;
  }
  .form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 28px;
  }
  .form input,
  .form textarea {
    width: 100%;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(2, 8, 23, 0.72);
    color: #fff;
    padding: 13px 14px;
    outline: none;
  }
  .form textarea {
    grid-column: 1/-1;
    min-height: 110px;
    resize: vertical;
  }
  .form button {
    grid-column: 1/-1;
    justify-self: start;
    background: var(--gold);
    color: #020817;
    border: 1px solid var(--gold);
    padding: 13px 20px;
    font-weight: 800;
    cursor: pointer;
  }
  .footer {
    padding: 58px 0;
  }
  .cols {
    display: grid;
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 44px;
  }
  .brand {
    display: flex;
    gap: 14px;
    align-items: center;
  }
  .brand img {
    width: 82px;
    height: 82px;
    object-fit: contain;
    background: transparent !important;
    border: 0 !important;
    padding: 0;
    filter: none;
    mix-blend-mode: normal;
  }
  .desc {
    color: var(--muted);
    line-height: 1.9;
    font-size: 13px;
    max-width: 390px;
  }
  .links {
    display: grid;
    gap: 10px;
    font-size: 13px;
  }
  .links a {
    color: var(--muted);
    text-decoration: none;
    transition:
      color 0.22s ease,
      text-shadow 0.22s ease,
      transform 0.22s ease;
  }
  .links a:hover {
    color: var(--gold);
    text-shadow: 0 0 10px rgba(199, 154, 59, 0.38);
    transform: translateX(-2px);
  }
  .info {
    display: grid;
    gap: 12px;
    color: var(--muted);
    font-size: 13px;
  }
  .info a,
  .info span {
    display: flex;
    gap: 9px;
    align-items: flex-start;
  }
  .info a {
    color: var(--muted);
    text-decoration: none;
    transition:
      color 0.22s ease,
      text-shadow 0.22s ease;
  }
  .info a:hover {
    color: var(--gold);
    text-shadow: 0 0 10px rgba(199, 154, 59, 0.35);
  }
  .bottom {
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    gap: 16px;
    color: var(--muted);
    font-size: 11px;
  }
  :root[data-theme="light"] & {
    --map-dot: #111111;
    --map-glow: rgba(0, 0, 0, 0.78);
    --map-glow-soft: rgba(0, 0, 0, 0.28);
  }
  @media (max-width: 900px) {
    .cta {
      min-height: 760px;
    }
    .cta-layout {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .map-slot {
      order: 2;
      max-width: 680px;
      width: 100%;
      margin: auto;
    }
    .cta-content {
      order: 1;
      justify-self: stretch;
      max-width: none;
    }
  }
  @media (max-width: 760px) {
    .cta {
      min-height: 780px;
    }
    .form {
      grid-template-columns: 1fr;
    }
    .form textarea,
    .form button {
      grid-column: auto;
    }
    .form button {
      width: 100%;
    }
    .cols {
      grid-template-columns: 1fr;
    }
    .bottom {
      display: block;
    }
    .bottom span {
      display: block;
      margin-top: 8px;
    }
  }
`;
export default function Contact() {
  const { lang } = useSite();
  const c = t[lang];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const msg =
      lang === "ar"
        ? `اسم العميل: ${name}\nرقم الهاتف: ${phone}\nالتفاصيل: ${details}`
        : `Client name: ${name}\nPhone: ${phone}\nDetails: ${details}`;
    window.open(
      `https://wa.me/966509496828?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };
  return (
    <Section id="contact">
      <div className="cta">
        <img className="back" src={bg2} alt="" />
        <span className="shade" />
        <div className="site-container">
          <div className="cta-layout">
            <div className="map-slot">
              <DottedJeddahMap />
            </div>
            <div className="cta-content">
              <div className="section-kicker">{c.contactKicker}</div>
              <h2>{c.contactTitle}</h2>
              <p>{c.contactText}</p>
              <form className="form" onSubmit={submit}>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={c.formName}
                  required
                />
                <input
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder={c.formPhone}
                  pattern="^05\d{8}$"
                  required
                />
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={c.formDetails}
                  required
                />
                <button>{c.send}</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="footer">
        <div className="site-container">
          <div className="cols">
            <div>
              <div className="brand">
                <img src={logo} alt={c.brand} />
                <div>
                  <strong>{c.brand}</strong>
                  <div
                    style={{
                      color: "var(--muted)",
                      fontSize: 9,
                      letterSpacing: ".2em",
                      marginTop: 4,
                    }}
                  >
                    {c.brandEn}
                  </div>
                </div>
              </div>
              <p className="desc">{c.heroText}</p>
            </div>
            <div>
              <h3>{lang === "ar" ? "روابط سريعة" : "Quick links"}</h3>
              <div className="links">
                {Object.entries(c.nav).map(([id, label]) => (
                  <a key={id} href={`#${id}`}>
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3>{c.nav.contact}</h3>
              <div className="info">
                <span>
                  <FiMapPin />
                  {c.address}
                </span>
                <a href="tel:+966537111112">
                  <FiPhone />
                  <span dir="ltr">+966 53 711 1112</span>
                </a>
                <a href="tel:+966557757522">
                  <FiPhone />
                  <span dir="ltr">+966 55 775 7522</span>
                </a>
                <a href="mailto:info@alamkin.com.sa">
                  <FiMail />
                  info@alamkin.com.sa
                </a>
              </div>
            </div>
          </div>
          <div className="bottom">
            <span>© 2026 {c.copyright}</span>
            <span>QUALITY · PRECISION · TRUST</span>
          </div>
        </div>
      </div>
    </Section>
  );
}
