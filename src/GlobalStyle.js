import { createGlobalStyle } from 'styled-components'

export const palette = { navy:'#020817', navySoft:'#071327', navyPanel:'#0A1830', blue:'#1268FF', gold:'#C79A3B', goldSoft:'#D9B45A', white:'#F5F7FA' }

export const GlobalStyle = createGlobalStyle`
  *,*::before,*::after{box-sizing:border-box} html{scroll-behavior:smooth}
  :root{--bg:#020817;--bg-2:#071327;--surface:#0A1830;--surface-2:#0D1D38;--text:#F5F7FA;--muted:#A9B4C6;--line:rgba(255,255,255,.11);--line-strong:rgba(255,255,255,.20);--blue:#1268FF;--gold:#C79A3B;--gold-soft:#D9B45A;--field:#071327;--shadow:rgba(0,0,0,.25);--grid-glow:rgba(255,255,255,.50);--grid-soft:rgba(255,255,255,.17)}
  :root[data-theme='light']{--bg:#F7F4EE;--bg-2:#EFEAE1;--surface:#FFFFFF;--surface-2:#FAF8F3;--text:#101923;--muted:#5C6875;--line:rgba(10,22,38,.13);--line-strong:rgba(10,22,38,.22);--blue:#0D55C7;--gold:#A97B29;--gold-soft:#B99045;--field:#FFF;--shadow:rgba(17,32,51,.10);--grid-glow:rgba(0,0,0,.38);--grid-soft:rgba(0,0,0,.10)}
  body{margin:0;min-width:320px;background:var(--bg);color:var(--text);font-family:"IBM Plex Sans Arabic","Cairo",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden}
  body,button,input,textarea{font-family:inherit}a{color:inherit;text-decoration:none}button{color:inherit}img,video{display:block;max-width:100%}section,footer{scroll-margin-top:86px}::selection{background:var(--gold);color:#020817}
  .site-container{width:min(1360px,calc(100% - 48px));margin-inline:auto}.section-kicker{display:inline-flex;align-items:center;gap:12px;color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.08em;margin-bottom:12px}.section-kicker::before{content:'';width:34px;height:1px;background:var(--gold)}.section-title{margin:0;font-size:clamp(34px,4.2vw,62px);line-height:1.15;letter-spacing:-.02em}.section-subtitle{color:var(--muted);line-height:2;font-size:15px;max-width:700px;margin:16px 0 0}

  /* luminous technical grid: black glow in light mode, white glow in dark mode */
  .technical-grid{position:relative;isolation:isolate;background-color:var(--bg)}
  .technical-grid::before{content:'';position:absolute;inset:0;z-index:-2;pointer-events:none;background-image:linear-gradient(var(--grid-soft) 1px,transparent 1px),linear-gradient(90deg,var(--grid-soft) 1px,transparent 1px);background-size:72px 72px;filter:drop-shadow(0 0 3px var(--grid-glow));opacity:.95}
  .technical-grid::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 24% 22%,var(--grid-glow) 0 1.5px,transparent 2.5px),radial-gradient(circle at 72% 62%,var(--grid-glow) 0 1.5px,transparent 2.5px);background-size:216px 216px;opacity:.35;filter:blur(.15px)}
  @media(max-width:760px){.site-container{width:min(100% - 28px,1360px)}.technical-grid::before{background-size:44px 44px}}
`
