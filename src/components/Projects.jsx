import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { FiChevronLeft, FiChevronRight, FiImage, FiMapPin, FiX } from 'react-icons/fi'
import { loadImagesFromFolder } from '../utils/loadImages'
import { AGAFA_IMAGES, agafa7, gmomCover, riyadhCover } from '../data/embeddedProjectImages'
import agafaVideo from '../assets/projects/agafa/agafa.mp4'
import { projectTranslations, t, typeTranslations } from '../translations'
import { useSite } from '../context/SiteContext'

const LOCAL_COVERS=import.meta.glob('../assets/projects/covers/*.{png,jpg,jpeg,webp,avif}',{eager:true,import:'default'})
const coverKey=v=>String(v||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,'')
const localCover=(...names)=>{const keys=names.map(coverKey);const hit=Object.entries(LOCAL_COVERS).find(([path])=>keys.some(k=>coverKey(path.split('/').pop().replace(/\.[^.]+$/,''))===k));return hit?.[1]||''}

const Section=styled.section`
  padding:110px 0;border-bottom:1px solid var(--line);background:var(--bg-2);overflow:hidden;
  .head{margin-bottom:40px}
  .grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-auto-rows:250px;gap:14px;width:100%;min-width:0}
  .grid>.card{position:relative;min-width:0;max-width:100%;width:100%;height:100%;border:1px solid var(--line);background:var(--surface);padding:0;overflow:hidden;cursor:pointer;text-align:inherit;isolation:isolate}
  .grid>.card:nth-child(1),.grid>.card:nth-child(4),.grid>.card:nth-child(7){grid-column:span 7;grid-row:span 2}
  .grid>.card:nth-child(2),.grid>.card:nth-child(3),.grid>.card:nth-child(5),.grid>.card:nth-child(6),.grid>.card:nth-child(8){grid-column:span 5}
  .grid>.card>.cover{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center!important;display:block;background:var(--surface);transition:filter .4s ease}
  .grid>.card:hover>.cover{filter:saturate(1.06) contrast(1.03)}
  .meta{position:absolute;z-index:2;inset:auto 0 0;background:linear-gradient(180deg,transparent,rgba(2,8,23,.92) 32%);color:#fff;padding:38px 20px 18px}
  .tag{font-size:9px;letter-spacing:.16em;color:#D9B45A}.meta strong{display:block;font-size:20px;margin-top:6px}.loc{display:flex;gap:7px;align-items:center;font-size:11px;color:#C2CBD8;margin-top:6px}
  .placeholder{position:absolute;inset:0;display:grid;place-items:center;color:var(--muted);background:var(--surface)}.placeholder svg{opacity:.55}
  @media(max-width:800px){padding:82px 0;.grid{grid-template-columns:1fr;grid-auto-rows:330px}.grid>.card,.grid>.card:nth-child(n){grid-column:auto;grid-row:auto}.meta strong{font-size:18px}}
`
const Overlay=styled.div`position:fixed;inset:0;z-index:1500;background:rgba(0,0,0,.82);display:grid;place-items:center;padding:18px;`
const Modal=styled.div`width:min(1180px,100%);max-height:92vh;background:var(--surface);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column;.top{padding:14px 16px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:16px;align-items:start}.top h3{margin:0;font-size:20px}.top p{margin:4px 0 0;color:var(--muted);font-size:12px}.close{width:38px;height:38px;border:1px solid var(--line);background:transparent;display:grid;place-items:center;cursor:pointer}.content{display:grid;grid-template-columns:1.05fr .95fr;gap:14px;padding:14px;min-height:0;overflow:auto}.video{border:1px solid var(--line);background:#000}.video video{width:100%;aspect-ratio:16/9;object-fit:contain}.gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.gallery button{border:1px solid var(--line);background:transparent;padding:0;cursor:zoom-in;aspect-ratio:4/3;overflow:hidden}.gallery img{width:100%;height:100%;object-fit:cover}.ghead{display:flex;justify-content:space-between;color:var(--muted);font-size:12px;margin-bottom:10px}.empty{border:1px dashed var(--line-strong);padding:24px;color:var(--muted);line-height:1.8}@media(max-width:820px){.content{grid-template-columns:1fr}.gallery{grid-template-columns:repeat(2,1fr)}}`
const Lightbox=styled.div`
  position:fixed;inset:0;z-index:3000;background:rgba(0,0,0,.96);display:flex;align-items:center;justify-content:center;padding:28px 72px;
  .full{display:block;max-width:min(1400px,94vw);max-height:92vh;width:auto;height:auto;object-fit:contain;box-shadow:0 18px 70px rgba(0,0,0,.45)}
  button{position:fixed;width:46px;height:46px;border:1px solid rgba(255,255,255,.3);background:rgba(2,8,23,.7);color:#fff;display:grid;place-items:center;cursor:pointer;z-index:2}
  .x{top:24px;inset-inline-end:24px}.prev{left:24px;top:50%;transform:translateY(-50%)}.next{right:24px;top:50%;transform:translateY(-50%)}
  .count{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);color:#fff;background:rgba(2,8,23,.7);padding:7px 12px;font-size:12px;border:1px solid rgba(255,255,255,.18)}
  @media(max-width:650px){padding:58px 12px 44px;.prev{left:8px}.next{right:8px}.full{max-width:96vw;max-height:82vh}}
`

export default function Projects(){
 const{lang}=useSite();const c=t[lang]
 const projects=useMemo(()=>[
  {id:1,title:'مشروع إعمار',type:'تشطيب',folderName:'emaar',cover:localCover('emaar','إعمار'),videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/EmarApartment.mp4'},
  {id:2,title:'مصنع أريكه فرح بمدينة الملك عبد الله الأقتصادية',type:'مصنع',folderName:'masn3',cover:localCover('masn3','factory','مصنع'),videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/SabarFactory2.mp4'},
  {id:3,title:'محطة وقود رابغ',type:'محطة وقود',folderName:'rabegh',cover:localCover('rabegh','رابغ'),videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/Rabeq.mp4'},
  {id:4,title:'فيلا بحي النعيم',type:'فيلا',folderName:'el na3em',cover:localCover('el na3em','elna3em','naeem','النعيم'),videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/NaeemVilla.mp4'},
  {id:5,title:'تشطيب فيلل بحي الصالحية',type:'تشطيب فلل',folderName:'salihia',cover:localCover('salihia','salihiyah','الصالحية'),videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/SalhiaVilla.mp4'},
  {id:6,title:'هناجر الجموم',type:'هناجر',folderName:'gmom',cover:localCover('gmom','الجموم','al gomoum 1','al gomoum','al jamoum','jamoum')||gmomCover,videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/JamomCars1.mp4'},
  {id:7,title:'مخطط الرياض',type:'مخطط',folderName:'riyadh',cover:localCover('riyadh','الرياض')||riyadhCover,videoUrl:'https://www.viewfiles.hemaya.com.sa/AlAmakinFiles/AlbaderSquare.mp4'},
  {id:8,title:'مشروع العجفة بالرياض',type:'مخطط / مشروع',folderName:'agafa',cover:localCover('agafa','العجفة')||agafa7,localImages:AGAFA_IMAGES,videoUrl:agafaVideo}
 ],[])
 const[covers,setCovers]=useState({});const[imageSets,setImageSets]=useState({});const[active,setActive]=useState(null);const[lightboxIndex,setLightboxIndex]=useState(null);const[loading,setLoading]=useState(false)
 useEffect(()=>{let dead=false;Promise.all(projects.map(async p=>{if(p.localImages?.length)return[p.id,p.localImages];if(p.cover)return[p.id,[]];try{return[p.id,await loadImagesFromFolder(p.folderName)||[]]}catch{return[p.id,[]]}})).then(rows=>{if(dead)return;const sets=Object.fromEntries(rows);setImageSets(sets);setCovers(Object.fromEntries(projects.map(p=>[p.id,p.cover||sets[p.id]?.[0]||''])))});return()=>{dead=true}},[projects])
 const open=async p=>{setLoading(true);try{let images=p.localImages?.length?p.localImages:(imageSets[p.id]||[]);if(!images.length)images=await loadImagesFromFolder(p.folderName,{forceRefresh:true})||[];setActive({...p,images})}finally{setLoading(false)}}
 useEffect(()=>{if(lightboxIndex===null)return;const key=e=>{if(e.key==='Escape')setLightboxIndex(null);if(e.key==='ArrowLeft')setLightboxIndex(i=>Math.max(0,i-1));if(e.key==='ArrowRight')setLightboxIndex(i=>Math.min((active?.images?.length||1)-1,i+1))};document.body.style.overflow='hidden';window.addEventListener('keydown',key);return()=>{document.body.style.overflow='';window.removeEventListener('keydown',key)}},[lightboxIndex,active])
 const title=p=>lang==='ar'?p.title:(projectTranslations[p.title]||p.title);const type=p=>lang==='ar'?p.type:(typeTranslations[p.type]||p.type)
 return <Section id="projects"><div className="site-container"><div className="head"><div className="section-kicker">{c.projectsKicker}</div><h2 className="section-title">{c.projectsTitle}</h2><p className="section-subtitle">{c.projectsText}</p></div><div className="grid">{projects.map(p=>{const cover=covers[p.id]||p.cover;return <button className="card" key={p.id} onClick={()=>open(p)}>{cover?<img className="cover" src={cover} alt={title(p)} loading="lazy"/>:<div className="placeholder"><FiImage size={34}/></div>}<span className="meta"><span className="tag">{type(p)}</span><strong>{title(p)}</strong><span className="loc"><FiMapPin/>{p.folderName}</span></span></button>})}</div></div>{active&&<Overlay onClick={()=>setActive(null)}><Modal onClick={e=>e.stopPropagation()}><div className="top"><div><h3>{title(active)}</h3><p>{c.videoGallery}</p></div><button className="close" onClick={()=>setActive(null)} aria-label={c.close}><FiX/></button></div><div className="content"><div>{active.videoUrl&&<div className="video"><video controls preload="metadata" playsInline src={active.videoUrl}/></div>}</div><div><div className="ghead"><strong>{c.gallery}</strong><span>{loading?c.loading:`${active.images?.length||0} ${c.images}`}</span></div>{active.images?.length?<div className="gallery">{active.images.map((img,i)=><button key={`${img}-${i}`} onClick={()=>setLightboxIndex(i)}><img src={img} alt={`${title(active)} ${i+1}`} loading="lazy"/></button>)}</div>:<div className="empty">{lang==='ar'?'معرض الصور غير متاح من السيرفر حالياً. الفيديو الخاص بالمشروع متاح بالأعلى.':'The image gallery is currently unavailable from the server. The project video is available above.'}</div>}</div></div></Modal></Overlay>}{lightboxIndex!==null&&active?.images?.[lightboxIndex]&&<Lightbox onClick={()=>setLightboxIndex(null)}><button className="x" onClick={()=>setLightboxIndex(null)} aria-label={c.close}><FiX/></button>{lightboxIndex>0&&<button className="prev" onClick={e=>{e.stopPropagation();setLightboxIndex(i=>i-1)}}><FiChevronLeft/></button>}<img className="full" src={active.images[lightboxIndex]} alt={`${title(active)} ${lightboxIndex+1}`} onClick={e=>e.stopPropagation()}/>{lightboxIndex<active.images.length-1&&<button className="next" onClick={e=>{e.stopPropagation();setLightboxIndex(i=>i+1)}}><FiChevronRight/></button>}<span className="count">{lightboxIndex+1} / {active.images.length}</span></Lightbox>}</Section>
}
