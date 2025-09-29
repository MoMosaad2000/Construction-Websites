// src/components/Contact.jsx
import React, { useState } from 'react'
import styled from 'styled-components'
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi'
import logoSrc from '../assets/logo.jpg'

const colors = { navy: '#001f3f', white: '#fff' }

const FooterSection = styled.footer`
  background: ${colors.navy};
  color: ${colors.white};
  padding: 4rem 2rem 2rem;
`

const FooterContainer = styled.div`
  display: flex;
  flex-wrap: nowrap;       /* لا يلتف على سطح المكتب */
  gap: 2rem;
  align-items: flex-start;
  direction: rtl;

  @media (max-width: 768px) {
    flex-direction: column;  /* عموديا على الموبايل */
    align-items: center;
    text-align: center;
  }
`

// شعار (يمين على سطح المكتب، أول عمود على الموبايل)
const Logo = styled.img`
  width: 145px;
  height: auto;
  flex: 0 0 auto;          /* لا يتمدد */
  align-self: flex-start;   /* على سطح المكتب في الأعلى */
  margin-left: auto;        /* يدفعه لأقصى اليمين */

  @media (max-width: 768px) {
    margin: 0 0 1.5rem;     /* مسافة أسفل عند العمود */
    align-self: center;
  }
`

// نموذج الإرسال (منتصف على سطح المكتب، ثاني عمود على الموبايل)
const FormWrapper = styled.div`
  flex: 1 1 500px;
  direction: rtl;

  @media (max-width: 768px) {
    width: 100%;
    padding: 0 1rem;
  }
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const Input = styled.input`
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  text-align: right;
`

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  resize: vertical;
  min-height: 120px;
`

const Button = styled.button`
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  background: ${colors.white};
  color: ${colors.navy};
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #ddd;
  }
`

// معلومات التواصل (يسار على سطح المكتب، ثالث عمود على الموبايل)
const Info = styled.div`
  flex: 1 1 250px;
  direction: ltr;
  text-align: left;

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`

const InfoItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0;
`

const Copy = styled.p`
  text-align: center;
  margin: 1rem 0 0;
  font-size: 0.9rem;
`

export default function Contact() {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [details, setDetails] = useState('')

    const handleSubmit = e => {
        e.preventDefault()
        const message = `اسم العميل: ${name}\nرقم الهاتف: ${phone}\nالتفاصيل: ${details}`
        const url = `https://wa.me/966509496828?text=${encodeURIComponent(message)}`
        window.open(url, '_blank')
    }

    return (
        <FooterSection id="contact">
            <FooterContainer>
                {/* logo */}
                <Logo src={logoSrc} alt="شعار الأماكن المميزة" />

                {/* form */}
                <FormWrapper>
                    <Form onSubmit={handleSubmit}>
                        <Input
                            type="text"
                            placeholder="اسم العميل"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                        <Input
                            type="tel"
                            placeholder="رقم الهاتف"
                            value={phone}
                            onChange={e => {
                                const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
                                setPhone(digits)
                            }}
                            pattern="^05\d{8}$"
                            title="يجب أن يبدأ بـ05 ويتكون من 10 أرقام"
                            required
                        />
                        <TextArea
                            placeholder="التفاصيل"
                            value={details}
                            onChange={e => setDetails(e.target.value)}
                            required
                        />
                        <Button type="submit">إرسال عبر واتساب</Button>
                    </Form>
                </FormWrapper>

                {/* contact info */}
                <Info>
                    <InfoItem><FiMapPin /> جدة، النعيم، آمنة بنت وهب، بناية رقم 35</InfoItem>
                    <InfoItem><FiPhone /> +الإدارة العامة:966537111112</InfoItem>
                    <InfoItem><FiPhone /> مهندس مشاريع: 0557757522</InfoItem>
                    <InfoItem><FiPhone /> التلفون: 0126552255</InfoItem>
                    <InfoItem><FiMail /> alamaakin@gmail.com</InfoItem>
                </Info>
            </FooterContainer>

            <Copy>حقوق النشر محفوظة لدى شركة الأماكن المميزة © 2025</Copy>
        </FooterSection>
    )
}
