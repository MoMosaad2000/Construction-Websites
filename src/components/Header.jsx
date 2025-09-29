// src/components/Header.jsx
import React, { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { FiMail, FiPhone } from 'react-icons/fi'
import { FaBars, FaTimes } from 'react-icons/fa'
import logoSrc from '../assets/logo2.png'

const colors = {
    navy: '#001f3f',
    overlay: 'rgba(255,255,255,0.1)',
}

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: transform 0.3s ease-in-out;
  transform: translateY(${p => (p.hide ? '-100%' : '0')});

  /* على الموبايل: اجعل الهيدر دائمًا ظاهراً */
  @media (max-width: 767px) {
    transform: translateY(0) !important;
  }
`

const TopBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 0.3rem 1rem;
  background: transparent;
  color: ${colors.navy};
  font-size: 0.85rem;
`

const NavBar = styled.nav`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${colors.overlay};
  backdrop-filter: blur(10px);
  padding: 0.5rem 1rem;
`

const Logo = styled.img`
  height: 80px;
  object-fit: contain;
  margin-bottom: 0;

  @media (min-width: 768px) {
    position: absolute;
    right: 2rem;
    height: 100px;
  }
`

const NavList = styled.ul`
  display: flex;
  gap: 2rem;
  list-style: none;

  @media (max-width: 767px) {
    display: none;
  }
`

const NavLink = styled.a`
  color: ${colors.navy};
  font-weight: bold;
  font-size: 1rem;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    color: #000;
  }
`

const MenuButton = styled.button`
  display: none;

  @media (max-width: 767px) {
    display: flex;
    background: none;
    border: none;
    color: ${colors.navy};
    font-size: 1.5rem;
    position: absolute;
    left: 1rem;
    top: 1rem;
    cursor: pointer;
  }
`

const SideMenu = styled.div`
  position: fixed;
  top: 0;
  right: ${p => (p.open ? '0' : '-100%')};
  width: 50%;
  max-width: 300px;
  height: 100vh;
  background: #fff;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  padding: 2rem 1rem;
  transition: right 0.3s ease-in-out;
  z-index: 1500;

  @media (min-width: 768px) {
    display: none;
  }
`

const SideNavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  list-style: none;
  margin-top: 2rem;
`

const SideNavLink = styled.a`
  color: ${colors.navy};
  font-weight: bold;
  font-size: 1.1rem;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    color: #000;
  }
`

const menu = [
    { label: 'الرئيسية', href: 'home' },
    { label: 'خدماتنا', href: 'services' },
    { label: 'مشاريعنا', href: 'projects' },
    { label: 'الشهادات', href: 'testimonials' },
    { label: 'تواصل معنا', href: 'contact' },
]

export default function Header() {
    const [hide, setHide] = useState(false)
    const [open, setOpen] = useState(false)
    const prevScroll = useRef(window.pageYOffset)

    useEffect(() => {
        const onScroll = () => {
            const current = window.pageYOffset
            // فقط على الديسكتوب نخفي الهيدر عند النزول
            if (window.innerWidth > 767) {
                setHide(current > prevScroll.current)
            }
            prevScroll.current = current
        }

        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <>
            <HeaderContainer hide={hide}>
                <TopBar>
                    <span>
                        <FiPhone />966557757522+
                    </span>
                    <span>
                        <FiMail /> alamaakin@gmail.com
                    </span>
                </TopBar>

                <NavBar>
                    <MenuButton onClick={() => setOpen(o => !o)}>
                        {open ? <FaTimes /> : <FaBars />}
                    </MenuButton>

                    <NavList>
                        {menu.map(item => (
                            <li key={item.href}>
                                <NavLink href={`#${item.href}`}>{item.label}</NavLink>
                            </li>
                        ))}
                    </NavList>

                    <Logo src={logoSrc} alt="شعار الأماكن المميزة" />
                </NavBar>
            </HeaderContainer>

            <SideMenu open={open}>
                <SideNavList>
                    {menu.map(item => (
                        <li key={item.href}>
                            <SideNavLink
                                href={`#${item.href}`}
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </SideNavLink>
                        </li>
                    ))}
                </SideNavList>
            </SideMenu>
        </>
    )
}
