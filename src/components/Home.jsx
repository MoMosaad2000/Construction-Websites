// src/components/Home.jsx
import React, { useState, useEffect } from 'react'
import styled, { keyframes } from 'styled-components'
import { FaWhatsapp } from 'react-icons/fa'
import bg1 from '../assets/bg1.jpg'
import bg2 from '../assets/bg2.jpg'
import bg3 from '../assets/bg3.jpg'
import img1 from '../assets/1.jpg'
import img2 from '../assets/2.jpg'
import img3 from '../assets/3.jpg'

const images = [bg1, bg2, bg3]
const colors = { navy: '#001f3f' }

// zoom animation
const zoom = keyframes`
  0%,100% { transform: scale(1); }
  50%     { transform: scale(1.1); }
`

// bounce animation for WhatsApp icon
const bounce = keyframes`
  0%,100% { transform: translateY(0); }
  50%     { transform: translateY(-5px); }
`

const Slider = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
`

const Slide = styled.div`
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: url(${props => props.image}) center/cover no-repeat;
  opacity: ${props => (props.active ? 1 : 0)};
  transition: opacity 1s ease-in-out;
  animation: ${zoom} 10s ease-in-out infinite;
`

const HeroContent = styled.div`
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: ${colors.navy};
  padding: 1rem 2rem;
`

const HeroTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  white-space: nowrap;

  @media (max-width: 767px) {
    white-space: normal;
    max-width: 80%;
    margin: 0 auto 0.5rem;
    line-height: 1.2;
    font-size: 1.8rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  white-space: nowrap;
  margin-bottom: 1rem;

  @media (max-width: 767px) {
    white-space: normal;
    max-width: 80%;
    margin: 0 auto 1rem;
    line-height: 1.3;
    font-size: 0.9rem;
  }
`

const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: ${colors.navy};
  font-weight: bold;
  font-size: 1rem;
  text-decoration: none;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }
`

const WhatsAppIcon = styled(FaWhatsapp)`
  font-size: 1.8rem;
  animation: ${bounce} 2s infinite;
  transition: transform 0.3s;

  ${ContactLink}:hover & {
    transform: scale(1.3);
  }
`

const SectionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
  padding: 4rem 2rem;
  background: #f9f9f9;
`

const Card = styled.div`
  flex: 1 1 300px;
  max-width: 350px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  text-align: center;
  padding-bottom: 1rem;
`

const CardImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`

const CardTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: bold;
  color: ${colors.navy};
  margin: 1rem 0;
`

const CardText = styled.p`
  font-size: 0.9rem;
  color: #444;
  padding: 0 1rem;
  line-height: 1.5;
`

const ReadMoreButton = styled.button`
  background: transparent;
  border: 2px solid ${colors.navy};
  color: ${colors.navy};
  padding: 0.4rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.3s, color 0.3s;

  &:hover {
    background: ${colors.navy};
    color: #fff;
  }
`

const cardData = [
    {
        title: 'من نحن',
        fullText: `نحن شركة الأماكن المميزة للمقاولات العامة، شركة سعودية متخصصة في تنفيذ المشاريع الإنشائية والمقاولات عامة، ونسعى إلى تقديم أعلى مستويات الجودة والاحترافية...`
    },
    {
        title: 'رؤيتنا',
        fullText: `أن نكون من الشركات الرائدة في قطاع المقاولات العامة على مستوى المملكة، ونُعرف بجودة التنفيذ، والمصداقية، والابتكار`
    },
    {
        title: 'رسالتنا',
        fullText: `تقديم خدمات مقاولات عالية الجودة، تواكب تطلعات العملاء وتُسهم في بناء مستقبل أفضل...`
    }
]

export default function Home() {
    const [current, setCurrent] = useState(0)
    const [expanded, setExpanded] = useState([false, false, false])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % images.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const toggleExpand = idx => {
        setExpanded(prev => {
            const copy = [...prev]
            copy[idx] = !copy[idx]
            return copy
        })
    }

    return (
        <>
            <Slider id="home">
                {images.map((img, idx) => (
                    <Slide key={idx} image={img} active={idx === current} />
                ))}
                <HeroContent>
                    <HeroTitle>
                        شركة الأماكن المميزة للمقاولات والإنشاءات
                    </HeroTitle>
                    <HeroSubtitle>
                        شركة رائدة في المملكة العربية السعودية في مجال الإنشاء والبناء
                    </HeroSubtitle>
                    <ContactLink
                        href="https://wa.me/966126552255"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        تواصل معنا
                        <WhatsAppIcon />
                    </ContactLink>
                </HeroContent>
            </Slider>

            <SectionsContainer>
                {cardData.map((card, idx) => {
                    const words = card.fullText.split(' ')
                    const isExp = expanded[idx]
                    const preview = words.slice(0, 20).join(' ')
                    const text = isExp ? card.fullText : `${preview}...`

                    return (
                        <Card key={idx}>
                            <CardImage src={[img1, img2, img3][idx]} alt={card.title} />
                            <CardTitle>{card.title}</CardTitle>
                            <CardText>{text}</CardText>
                            <ReadMoreButton onClick={() => toggleExpand(idx)}>
                                {isExp ? 'أظهر أقل' : 'أقرأ المزيد'}
                            </ReadMoreButton>
                        </Card>
                    )
                })}
            </SectionsContainer>
        </>
    )
}
