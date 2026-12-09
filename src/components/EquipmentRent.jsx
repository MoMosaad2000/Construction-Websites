// src/components/EquipmentRent.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";

import roller0 from "../assets/roller0.jpg";
import roller1 from "../assets/roller1.jpg";
import roller2 from "../assets/roller2.jpg";
import roller3 from "../assets/roller3.jpg";
import roller4 from "../assets/roller4.jpg";
import roller5 from "../assets/roller5.jpg";

import boklen0 from "../assets/boklensm0.jpg";
import boklen1 from "../assets/boklensm.jpg";
import boklen2 from "../assets/boklensm2.jpg";

import folfJCB0 from "../assets/folf0.jpg";
import folfJCB1 from "../assets/folf1.jpg";
import folfJCB2 from "../assets/folf2.jpg";
import folfJCB3 from "../assets/folf3.jpg";
import folfJCB4 from "../assets/folf4.jpg";
import folfJCB5 from "../assets/folf5.jpg";
import folfJCB6 from "../assets/folf6.jpg";

import bokat0 from "../assets/bokat0.jpg";
import bokat1 from "../assets/bokat1.jpg";
import bokat2 from "../assets/bokat2.jpg";
import bokat3 from "../assets/bokat3.jpg";
import bokat4 from "../assets/bokat4.jpg";
import bokat5 from "../assets/bokat5.jpg";

import Lexcavator0 from "../assets/Lexcavator0.jpg";
import Lexcavator1 from "../assets/Lexcavator1.jpg";
import Lexcavator2 from "../assets/Lexcavator2.jpg";
import Lexcavator3 from "../assets/Lexcavator3.jpg";
import Lexcavator4 from "../assets/Lexcavator4.jpg";

import rosasa0 from "../assets/rosasa0.jpg";
import rosasa1 from "../assets/rosasa1.jpg";
import rosasa2 from "../assets/rosasa2.jpg";
import rosasa3 from "../assets/rosasa3.jpg";
import rosasa4 from "../assets/rosasa4.jpg";

import sheyolS0 from "../assets/sheyolS0.jpg";
import sheyolS1 from "../assets/sheyolS1.jpg";
import sheyolS2 from "../assets/sheyolS2.jpg";
import sheyolS3 from "../assets/sheyolS3.jpg";

import sheyolL0 from "../assets/sheyolL0.jpg";
import sheyolL1 from "../assets/sheyolL1.jpg";
import sheyolL2 from "../assets/sheyolL2.jpg";
import sheyolL3 from "../assets/sheyolL3.jpg";
import sheyolL4 from "../assets/sheyolL4.jpg";
import sheyolL5 from "../assets/sheyolL5.jpg";

import kren0 from "../assets/kren0.jpg";
import kren1 from "../assets/kren1.jpg";
import kren2 from "../assets/kren2.jpg";
import kren3 from "../assets/kren3.jpg";
import kren4 from "../assets/kren4.jpg";
import kren5 from "../assets/kren5.jpg";
import kren6 from "../assets/kren6.jpg";

import waite0 from "../assets/waite0.jpg";
import waite1 from "../assets/waite1.jpg";
import waite2 from "../assets/waite2.jpg";

import manoal0 from "../assets/manoal0.jpg";
import manoal1 from "../assets/manoal1.jpg";
import manoal2 from "../assets/manoal2.jpg";
import manoal3 from "../assets/manoal3.jpg";
import manoal4 from "../assets/manoal4.jpg";


import { FiX } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';
import { equipmentTranslations, t } from '../translations';

const Section=styled.section`padding:110px 0;border-bottom:1px solid var(--line);.head{margin-bottom:40px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.card{border:1px solid var(--line);background:var(--bg-2);padding:0;cursor:pointer;text-align:inherit}.cover{aspect-ratio:4/3;overflow:hidden;background:var(--surface)}.cover img{width:100%;height:100%;object-fit:cover}.body{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:16px}.body h3{margin:0;font-size:16px}.body span{color:var(--gold);font-size:11px}.count{position:absolute;inset:auto 12px 12px auto;background:rgba(2,8,23,.82);border:1px solid rgba(255,255,255,.12);color:#fff;padding:6px 9px;font-size:10px}.rel{position:relative}@media(max-width:950px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:620px){padding:82px 0;.grid{grid-template-columns:1fr}}`;
const Overlay=styled.div`position:fixed;inset:0;z-index:1600;background:rgba(0,0,0,.84);display:grid;place-items:center;padding:18px`;
const Modal=styled.div`width:min(1180px,100%);max-height:92vh;background:var(--surface);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column;.top{padding:14px 16px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:14px}.top h3{margin:0}.top span{display:block;color:var(--muted);font-size:11px;margin-top:4px}.close{width:38px;height:38px;border:1px solid var(--line);background:transparent;display:grid;place-items:center}.content{padding:14px;display:grid;grid-template-columns:1.1fr .9fr;gap:14px;overflow:auto}.preview{border:1px solid var(--line);background:#000;min-height:400px}.preview img{width:100%;height:100%;max-height:68vh;object-fit:contain}.thumbs{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.thumbs button{padding:0;border:1px solid var(--line);background:transparent;cursor:pointer;aspect-ratio:4/3}.thumbs button.active{border-color:var(--gold)}.thumbs img{width:100%;height:100%;object-fit:cover}.ghead{display:flex;justify-content:space-between;margin-bottom:10px;color:var(--muted);font-size:11px}@media(max-width:800px){.content{grid-template-columns:1fr}.preview{min-height:280px}}`;

const EQUIPMENT = [
  { name: "رصاصة كبيرة", images: [roller0, roller1, roller2, roller3, roller4, roller5] },
  { name: "بوكلين صغير", images: [boklen0, boklen1, boklen2] },
  { name: "JCB Volvo", images: [folfJCB0, folfJCB1, folfJCB2, folfJCB3, folfJCB4, folfJCB5, folfJCB6] },
  { name: "البوكات", images: [bokat0, bokat1, bokat2, bokat3, bokat4, bokat5] },
  { name: "حفار كبير", images: [Lexcavator0, Lexcavator1, Lexcavator2, Lexcavator3, Lexcavator4] },
  { name: "رصاصة صغيرة", images: [rosasa0, rosasa1, rosasa2, rosasa3, rosasa4] },
  { name: "شيول صغير", images: [sheyolS0, sheyolS1, sheyolS2, sheyolS3] },
  { name: "شيول كبير", images: [sheyolL0, sheyolL1, sheyolL2, sheyolL3, sheyolL4, sheyolL5] },
  { name: "كرين", images: [kren0, kren1, kren2, kren3, kren4, kren5, kren6] },
  { name: "وايت مياه", images: [waite0, waite1, waite2] },
  { name: "رصاصة يدوية", images: [manoal0, manoal1, manoal2, manoal3, manoal4] },
];

export default function EquipmentRent(){const{lang}=useSite();const c=t[lang];const[active,setActive]=useState(null);const[index,setIndex]=useState(0);const name=e=>lang==='ar'?e.name:(equipmentTranslations[e.name]||e.name);useEffect(()=>{const fn=e=>{if(!active)return;if(e.key==='Escape')setActive(null);if(e.key==='ArrowRight')setIndex(i=>Math.min(i+1,active.images.length-1));if(e.key==='ArrowLeft')setIndex(i=>Math.max(i-1,0))};addEventListener('keydown',fn);return()=>removeEventListener('keydown',fn)},[active]);return <Section id="equipment"><div className="site-container"><div className="head"><div className="section-kicker">{c.equipmentKicker}</div><h2 className="section-title">{c.equipmentTitle}</h2><p className="section-subtitle">{c.equipmentText}</p></div><div className="grid">{EQUIPMENT.map(eq=><button className="card" key={eq.name} onClick={()=>{setActive(eq);setIndex(0)}}><div className="cover rel"><img src={eq.images[0]} alt={name(eq)} loading="lazy"/><span className="count">{eq.images.length} {c.images}</span></div><div className="body"><h3>{name(eq)}</h3><span>{c.view}</span></div></button>)}</div></div>{active&&<Overlay onClick={()=>setActive(null)}><Modal onClick={e=>e.stopPropagation()}><div className="top"><div><h3>{name(active)}</h3><span>{c.equipmentTitle} · {c.gallery}</span></div><button className="close" onClick={()=>setActive(null)}><FiX/></button></div><div className="content"><div className="preview"><img src={active.images[index]} alt={name(active)}/></div><div><div className="ghead"><strong>{c.gallery}</strong><span>{active.images.length} {c.images}</span></div><div className="thumbs">{active.images.map((src,i)=><button className={i===index?'active':''} key={src+i} onClick={()=>setIndex(i)}><img src={src} alt={`${name(active)} ${i+1}`} loading="lazy"/></button>)}</div></div></div></Modal></Overlay>}</Section>}
