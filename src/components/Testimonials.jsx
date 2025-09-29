// src/components/Testimonials.jsx
import React from 'react'
import styled from 'styled-components'

// صور الشهادات
import devImg from '../assets/تأهيل.jpg'             // مؤهل مطور عقاري
import classImg from '../assets/تصنيف.jpg'          // تصنيف المنشآت
import profImg from '../assets/مزاولة مهنه.jpg'      // مزاولة مهنة (لأجهزة الحريق ومعدات الإطفاء)
import activityImg from '../assets/نشاط.jpg'         // شهادة نشاط

// روابط ملفات الـ PDF
import fireMaintPdf from '../assets/تركيب وصيانه اجهزة الحريق.pdf'
import fireEquipPdf from '../assets/معدات الاظفاء.pdf'
import devPdf from '../assets/شهادة تأهيل مطور عقاري.pdf'
import classPdf from '../assets/ﺷﻬﺎﺩﺓ ﺗﺼﻨﻴﻒ ﺍﻟﻤﻨﺸﺄﺕ.pdf'
import actPdf from '../assets/نشاط.pdf'

const Section = styled.section`
  padding: 4rem 2rem;
  background: #fff;
`

const Heading = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #001f3f;
  text-align: center;
  margin-bottom: 2rem;
`

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
`

const Card = styled.div`
  width: 190px;
  text-align: center;
`

const ImageWrapper = styled.div`
  width: 140px;
  height: 140px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
- background: #fff;
  background: #fff;      /* خلفية بيضاء */
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`


const CertImg = styled.img`
  width: 100%;
  height: 100%;
  object- fit: contain;   /* عرض كامل للصورة دون قص */
  padding: 0.8rem;
`

const CertName = styled.p`
  margin-top: 0.75rem;
  font-weight: bold;
  color: #001f3f;
`

export default function Testimonials() {
    const certificates = [
        {
            name: 'شهادة تركيب وصيانة أجهزة الحريق',
            img: profImg,
            pdf: fireMaintPdf
        },
        {
            name: 'شهادة معدات الإطفاء',
            img: profImg,
            pdf: fireEquipPdf
        },
        {
            name: 'شهادة تأهيل مطور عقاري',
            img: devImg,
            pdf: devPdf
        },
        {
            name: 'شهادة تصنيف المنشآت',
            img: classImg,
            pdf: classPdf
        },
        {
            name: 'شهادة نشاط',
            img: activityImg,
            pdf: actPdf
        }
    ]

    return (
        <Section id="testimonials">
            <Heading>الشهادات</Heading>
            <Grid>
                {certificates.map(cert => (
                    <Card key={cert.name}>
                        <a href={cert.pdf} target="_blank" rel="noopener noreferrer">
                            <ImageWrapper>
                                <CertImg src={cert.img} alt={cert.name} />
                            </ImageWrapper>
                        </a>
                        <CertName>{cert.name}</CertName>
                    </Card>
                ))}
            </Grid>
        </Section>
    )
}
