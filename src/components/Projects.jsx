// src/components/Projects.jsx
import React from 'react'
import styled, { keyframes } from 'styled-components'

// استيراد الصور
import under1 from '../assets/مشاريع1.jpg'
import under2 from '../assets/مشاريع2.jpg'
import under3 from '../assets/مشاريع3.jpg'
import under4 from '../assets/مشاريع4.jpg'
import under5 from '../assets/مشاريع5.jpg'
import under6 from '../assets/مشاريع6.jpg'
import under7 from '../assets/مشاريع7.jpg'
import under8 from '../assets/مشاريع8.jpg'
import finish1 from '../assets/تشطيب1.jpg'
import finish2 from '../assets/تشطيب2.jpg'
import finish3 from '../assets/تشطيب3.jpg'
import finish4 from '../assets/تشطيب4.jpg'
import finish5 from '../assets/تشطيب5.jpg'
import finish6 from '../assets/تشطيب6.jpg'
import finish7 from '../assets/تشطيب7.jpg'
import finish8 from '../assets/تشطيب8.jpg'
import finish9 from '../assets/تشطيب9.jpg'
import finish10 from '../assets/تشطيب10.jpg'
import finish11 from '../assets/تشطيب11.jpg'
import plan from '../assets/مخطط.jpg'

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`

const Section = styled.section`
  min-height: 100vh;
  padding: 4rem 2rem;
  text-align: right;
  direction: rtl;
  background: #f9f9f9;
`

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: bold;
  color: #001f3f;
  margin-bottom: 2rem;
  text-align:center;
`

const Grid = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
`

const Card = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  background: #fff;
  animation: ${fadeIn} 0.5s ease forwards;
  /* تأخير متزايد بسيط لكل بطاقة */
  animation-delay: ${props => props.delay}s;
  opacity: 0;
  transform: scale(0.98);
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.03);
  }
`

const Img = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
`

const Overlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  background: rgba(0,0,0,0.6);
  color: #fff;
  padding: 0.75rem 1rem;
  transform: translateY(100%);
  transition: transform 0.3s;

  ${Card}:hover & {
    transform: translateY(0);
  }
`

const projects = [
    { img: under1, title: 'مشروع تحت الإنشاء' },
    { img: under2, title: 'مشروع تحت الإنشاء' },
    { img: under3, title: 'مشروع تحت الإنشاء' },
    { img: under4, title: 'مشروع تحت الإنشاء' },
    { img: under5, title: 'مشروع تحت الإنشاء' },
    { img: under6, title: 'مشروع تحت الإنشاء' },
    { img: under7, title: 'مشروع تحت الإنشاء' },
    { img: under8, title: 'مشروع تحت الإنشاء' },
    { img: finish1, title: 'مشروع متشطب' },
    { img: finish2, title: 'مشروع متشطب' },
    { img: finish3, title: 'مشروع متشطب' },
    { img: finish4, title: 'مشروع متشطب' },
    { img: finish5, title: 'مشروع متشطب' },
    { img: finish6, title: 'مشروع متشطب' },
    { img: finish7, title: 'مشروع متشطب' },
    { img: finish8, title: 'مشروع متشطب' },
    { img: finish9, title: 'مشروع متشطب' },
    { img: finish10, title: 'مشروع متشطب' },
    { img: finish11, title: 'مشروع متشطب' },
    { img: plan, title: 'مشروع مخطط الرياض' }
]

export default function Projects() {
    return (
        <Section id="projects">
            <Title>مشاريعنا</Title>
            <Grid>
                {projects.map((proj, idx) => (
                    <Card key={idx} delay={idx * 0.1}>
                        <Img src={proj.img} alt={proj.title} />
                        <Overlay>{proj.title}</Overlay>
                    </Card>
                ))}
            </Grid>
        </Section>
    )
}
