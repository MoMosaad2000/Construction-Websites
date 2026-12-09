import { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { FaWhatsapp } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'
import { useSite } from '../context/SiteContext'
const pulse=keyframes`0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(37,211,102,.28)}50%{transform:scale(1.06);box-shadow:0 0 0 11px rgba(37,211,102,0)}}`
const Wrap=styled.div`position:fixed;bottom:24px;inset-inline-end:24px;z-index:1250;display:grid;gap:10px;justify-items:center;@media(max-width:700px){bottom:16px;inset-inline-end:14px}`
const Btn=styled.a`width:48px;height:48px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line-strong);background:var(--surface);box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:20px`
const Whats=styled(Btn)`background:#25D366;color:#fff;border-color:#25D366;animation:${pulse} 2.2s ease-in-out infinite`
const Top=styled.button`width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line-strong);background:var(--surface);color:var(--text);cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.14)`
export default function FloatingActions(){const{lang}=useSite();const[show,setShow]=useState(false);useEffect(()=>{const f=()=>setShow(window.scrollY>500);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);return <Wrap><Whats href="https://wa.me/966126552255" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp/></Whats>{show&&<Top onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label={lang==='ar'?'العودة للرئيسية':'Back to top'}><FiArrowUp/></Top>}</Wrap>}