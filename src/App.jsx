// src/App.jsx
import React, { useState, useEffect } from 'react'
import styled, { createGlobalStyle, keyframes } from 'styled-components'
import { FaArrowUp } from 'react-icons/fa'

import Header from './components/Header'
import Home from './components/Home'
import Services from './components/Services'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin:0; padding:0 }
  html, body { height:100%; scroll-behavior: smooth; font-family:'Cairo', sans-serif; background:#fff }
`

const AppWrapper = styled.div`
  padding-top: 80px;
`

const bounce = keyframes`
  0%,100% { transform: translateY(0) }
  50% { transform: translateY(-5px) }
`

const ScrollButton = styled.button`
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  z-index: 2000;
  width: 48px; height: 48px;
  background: #001f3f; color: #fff;
  border: none; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  opacity: ${({ show }) => show ? 1 : 0};
  visibility: ${({ show }) => show ? 'visible' : 'hidden'};
  transition: opacity 0.3s, visibility 0.3s;

  &:hover { animation: ${bounce} 0.6s }
  @media(max-width:768px){
    bottom:1rem; left:1rem;
    width:40px; height:40px;
  }
`

export default function App() {
    const [showScroll, setShowScroll] = useState(false)

    useEffect(() => {
        const onScroll = () => {
            const y = window.pageYOffset
            // on mobile show earlier, on desktop same
            const threshold = window.innerWidth < 768 ? 100 : 300
            setShowScroll(y > threshold)
        }
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

    return <>
        <GlobalStyle />
        <Header />
        <AppWrapper>
            <Home />
            <Services />
            <Projects />
            <Testimonials />
            <Contact />
        </AppWrapper>
        <ScrollButton show={showScroll} onClick={scrollToTop} aria-label="Scroll to top">
            <FaArrowUp />
        </ScrollButton>
    </>
}
