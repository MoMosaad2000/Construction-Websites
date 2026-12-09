import styled from 'styled-components'
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiLayers, FiPlayCircle, FiShield, FiUsers } from 'react-icons/fi'
import bg1 from '../assets/bg1.png'
import img1 from '../assets/1.jpg'
import Counter from './Counter'
import { useSite } from '../context/SiteContext'
import { t } from '../translations'

const Hero=styled.section`
  min-height:100vh;padding-top:84px;position:relative;border-bottom:1px solid var(--line);overflow:hidden;
  .shell{width:min(1360px,calc(100% - 48px));margin:auto;min-height:calc(100vh - 84px);display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:58px;position:relative}
  .copy{grid-column:1;text-align:start;z-index:2;padding-block:70px}.visual{grid-column:2;grid-row:1;position:relative;padding:10px;border:1px solid var(--line);align-self:center}
  .visual:before,.visual:after{content:'';position:absolute;width:34px;height:34px}.visual:before{top:-12px;right:-12px;border-top:1px solid var(--gold);border-right:1px solid var(--gold)}
  .visual:after{bottom:-12px;left:-12px;border-bottom:1px solid var(--blue);border-left:1px solid var(--blue)}
  .visual img{width:100%;height:min(65vh,650px);min-height:500px;object-fit:cover;filter:saturate(.9) contrast(1.03)}
  .quality{position:absolute;inset:auto 18px -22px auto;background:var(--surface);border:1px solid var(--line);padding:15px 20px;text-align:left}.quality small{display:block;color:var(--gold);font-size:9px;letter-spacing:.3em}.quality strong{font-size:16px;letter-spacing:.03em}
  .eyebrow{display:flex;align-items:center;gap:14px;color:var(--gold);font-size:14px;font-weight:800;letter-spacing:.02em;margin-bottom:26px;line-height:1.8}.eyebrow:before{content:'';width:42px;height:1px;background:var(--gold)}
  h1{font-size:clamp(48px,5.3vw,82px);line-height:1.12;margin:0;letter-spacing:-.04em;max-width:720px}.gold{color:var(--gold)}
  p{max-width:620px;color:var(--muted);font-size:16px;line-height:2;margin:24px 0 0}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}
  .primary,.secondary{display:inline-flex;align-items:center;gap:10px;padding:14px 19px;border:1px solid var(--line);font-size:13px;font-weight:700}.primary{background:var(--gold);border-color:var(--gold);color:#071327;transition:background .25s ease,border-color .25s ease,color .25s ease,transform .25s ease}.primary:hover{background:var(--gold-soft);border-color:var(--gold-soft);color:#020817;transform:translateY(-2px)}.secondary{background:var(--surface)}
  :root[dir='ltr'] & .copy{grid-column:2;grid-row:1}:root[dir='ltr'] & .visual{grid-column:1;grid-row:1}
  @media(max-width:900px){.shell{width:min(100% - 28px,1360px);grid-template-columns:1fr;gap:30px;padding-bottom:54px}.copy{grid-column:1;grid-row:1;padding:60px 0 20px}.visual{grid-column:1;grid-row:2}.visual img{height:58vh;min-height:420px}}
  @media(max-width:560px){h1{font-size:42px}.visual img{min-height:360px}.actions>a{width:100%;justify-content:center}}
`
const Stats=styled.section`
  border-bottom:1px solid var(--line); .row{width:min(1360px,100%);margin:auto;display:grid;grid-template-columns:repeat(4,1fr)}
  .cell{padding:30px 24px;border-inline-end:1px solid var(--line);text-align:center}.cell:last-child{border-inline-end:0}
  strong{font-size:clamp(30px,4vw,52px);line-height:1}.label{display:block;color:var(--muted);font-size:11px;margin-top:8px}
  @media(max-width:700px){.row{grid-template-columns:repeat(2,1fr)}.cell:nth-child(2){border-inline-end:0}.cell:nth-child(-n+2){border-bottom:1px solid var(--line)}}
`
const Values=styled.section`
  padding:110px 0;border-bottom:1px solid var(--line); .head{margin-bottom:36px}.grid{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line)}
  article{padding:30px;min-height:190px;border-inline-end:1px solid var(--line);position:relative;background:var(--bg-2);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transition:border-color .2s,box-shadow .2s,background .2s}article:last-child{border-inline-end:0}
  article:hover{border-color:rgba(60,157,255,.35);box-shadow:inset 0 0 34px rgba(18,104,255,.09),0 0 24px rgba(18,104,255,.08);z-index:2}
  .icon{width:48px;height:48px;border:1px solid var(--line-strong);border-radius:50%;display:grid;place-items:center;color:var(--blue);font-size:19px;margin-bottom:23px}.dot{position:absolute;top:20px;inset-inline-start:20px;width:5px;height:5px;background:var(--gold);transform:rotate(45deg)}
  h3{font-size:16px;margin:0 0 5px}.sub{color:var(--muted);font-size:12px}
  @media(max-width:850px){.grid{grid-template-columns:repeat(2,1fr)}article:nth-child(2){border-inline-end:0}article:nth-child(-n+2){border-bottom:1px solid var(--line)}}
  @media(max-width:500px){.grid{grid-template-columns:1fr}article{border-inline-end:0!important;border-bottom:1px solid var(--line)}}
`
const About=styled.section`
  padding:110px 0;border-bottom:1px solid var(--line);background:var(--bg-2); .wrap{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.photo{position:relative;border:1px solid var(--line);padding:9px}.photo img{width:100%;aspect-ratio:1/1;object-fit:cover}.badge{position:absolute;bottom:-20px;inset-inline-start:20px;background:var(--surface);border:1px solid var(--line);padding:14px 18px}.badge strong{font-size:28px;color:var(--gold)}.badge span{display:block;color:var(--muted);font-size:10px}.copy p{color:var(--muted);line-height:2;font-size:15px}.points{display:grid;grid-template-columns:1fr 1fr;margin-top:30px;border-top:1px solid var(--line)}.point{padding:20px 0;border-bottom:1px solid var(--line)}.point:nth-child(odd){padding-inline-end:18px;border-inline-end:1px solid var(--line)}.point:nth-child(even){padding-inline-start:18px}.point strong{display:block;margin-bottom:5px}.point span{color:var(--muted);font-size:12px;line-height:1.7}
  @media(max-width:860px){.wrap{grid-template-columns:1fr}.photo{order:2}.copy{order:1}.points{grid-template-columns:1fr}.point{border-inline-end:0!important;padding-inline:0!important}}
`

export default function Home(){const{lang}=useSite();const c=t[lang];const Arrow=lang==='ar'?FiArrowLeft:FiArrowRight;const icons=[FiShield,FiUsers,FiCheckCircle,FiLayers];return <>
  <Hero id="home" className="technical-grid"><div className="shell"><div className="copy"><div className="eyebrow">{c.heroCompany}</div><h1>{c.heroLine1}<br/><span className="gold">{c.heroLine2}</span></h1><p>{c.heroText}</p><div className="actions"><a className="primary" href="#contact">{c.start}<Arrow/></a><a className="secondary" href="#projects"><FiPlayCircle/>{c.viewProjects}</a></div></div><div className="visual"><img src={bg1} alt={c.brand}/><div className="quality"><small>QUALITY</small><strong>BUILDS TRUST</strong></div></div></div></Hero>
  <Stats><div className="row">{c.stats.map(([v,s,l])=><div className="cell" key={l}><strong><Counter value={v} suffix={s}/></strong><span className="label">{l}</span></div>)}</div></Stats>
  <Values><div className="site-container"><div className="head"><div className="section-kicker">{c.valuesKicker}</div><h2 className="section-title">{c.valuesTitle}</h2></div><div className="grid">{c.values.map(([title,sub],i)=>{const Icon=icons[i];return <article key={title}><span className="dot"/><div className="icon"><Icon/></div><h3>{title}</h3><span className="sub">{sub}</span></article>})}</div></div></Values>
  <About id="about"><div className="site-container wrap"><div className="copy"><div className="section-kicker">{c.aboutKicker}</div><h2 className="section-title">{c.aboutTitle}</h2><p>{c.aboutText}</p><div className="points"><div className="point"><strong>{c.vision}</strong><span>{c.visionText}</span></div><div className="point"><strong>{c.mission}</strong><span>{c.missionText}</span></div></div></div><div className="photo"><img src={img1} alt={c.aboutTitle}/><div className="badge"><strong>10+</strong><span>{c.stats[1][2]}</span></div></div></div></About>
</>}
