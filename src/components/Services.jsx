// src/components/Services.jsx
import React from 'react'
import styled from 'styled-components'

// استيراد الأيقونات من مجلد assets
import decorIcon from '../assets/decor.png'         // ديكورات
import skeletonIcon from '../assets/3zm.png'   // بناء عظم (يرجى إضافة أيقونة بناء عظم بهذا الاسم)
import electricalIcon from '../assets/elc.png'      // تمديد وتركيب وصيانة الكهرباء
import paintIcon from '../assets/dhan.png'          // الدهانات
import gypsumIcon from '../assets/gypsum.png'       // الجبس
import plumbingIcon from '../assets/sbaka.webp'     // السباكة
import flooringIcon from '../assets/floor.png'      // الأرضيات
import asphaltIcon from '../assets/asfalt.png'      // الأسفلت
import securityIcon from '../assets/camera.png'     // أنظمة الأمن والسلامة
import equipmentIcon from '../assets/mo3dat.png'    // تأجير معدات

// بيانات الخدمات
const services = [
    {
        title: 'ديكورات',
        desc: 'تصميم داخلي وخارجي نحن نبتكر وننفذ تصميمات تعكس هويتك وتحقق رغبتك',
        icon: decorIcon
    },
    {
        title: 'أعمال الإنشاءات الخرسانية',
        desc: 'تشييد المباني سكني تجاري حسب المواصفات والمقاييس للكود السعودي وتحت إشراف استشاريين مختصين بطرق البناء الحديث',
        icon: skeletonIcon
    },
    {
        title: 'أعمال تمديد وتركيب وصيانة الكهرباء',
        desc: 'ننفذ أعمال تمديد وتركيب وصيانة الكهرباء والشبكات بأفضل المواصفات والمقاييس مع ضمان التشغيل والصيانة',
        icon: electricalIcon
    },
    {
        title: 'أعمال الدهانات',
        desc: 'ننفذ أعمال الدهانات البوية الداخلية والخارجية بأنواع متعددة: الدهانات العادية، الفلفت، الستوكو، بعد إنهاء جميع التشطيبات الأخرى',
        icon: paintIcon
    },
    {
        title: 'أعمال الجبس',
        desc: 'ننفذ أعمال الجبس العادي والجبس بورد للأسقف والحوائط، وكذلك أعمال الأسمنت بورد حسب الطلب',
        icon: gypsumIcon
    },
    {
        title: 'أعمال السباكة',
        desc: 'ننفذ أعمال تمديد وتأسيس أو إعادة تأسيس السباكة وتركيب الأدوات الصحية بأحدث الطرق',
        icon: plumbingIcon
    },
    {
        title: 'أعمال الأرضيات',
        desc: 'ننفذ أعمال الأرضيات بكل الأنواع: رخام، سيراميك، بورسلين، باركيه، إيبوكسي وغيرها بأعلى جودة',
        icon: flooringIcon
    },
    {
        title: 'أعمال الأسفلت',
        desc: 'تنفيذ أعمال الأسفلت للطرق والمداخل والمواقف، إصلاح التشققات والحفر، توريد وفرش ودك الأسفلت وفق المواصفات',
        icon: asphaltIcon
    },
    {
        title: 'أنظمة الأمن والسلامة',
        desc: 'تركيب أنظمة إنذار الحريق، توريد طفايات، تنفيذ مخارج الطوارئ، أنظمة كاميرات مراقبة طبقاً للمعايير السعودية',
        icon: securityIcon
    },
    {
        title: 'تأجير معدات',
        desc: 'تأجير حفارات، شيولات، رافعات، وقلّابات بعقود يومية وأسبوعية وشهرية مع مشغلين محترفين',
        icon: equipmentIcon
    }
]

const Section = styled.section`
  padding: 4rem 2rem;
  background: #f5f5f5;
`

const Heading = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: #001f3f;
  margin-bottom: 2rem;
  text-align: center;
`

const Grid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
`

const Card = styled.div`
  background: #888;       /* خلفية رمادية */
  color: #fff;            /* نص أبيض */
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #777;
  }

  /* عند التحويم: اخفاء النص وإظهار الأيقونة */
  &:hover .text {
    opacity: 0;
  }
  &:hover .icon {
    opacity: 1;
  }
`

const Title = styled.h3`
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  transition: opacity 0.3s;
`

const Desc = styled.p`
  font-size: 0.9rem;
  line-height: 1.4;
  transition: opacity 0.3s;
`

const Icon = styled.img`
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 80px; height: 80px;
  opacity: 0;
  transition: opacity 0.3s;
`

export default function Services() {
    return (
        <Section id="services">
            <Heading>خدماتنا</Heading>
            <Grid>
                {services.map(({ title, desc, icon }) => (
                    <Card key={title}>
                        <div className="text">
                            <Title>{title}</Title>
                            <Desc>{desc}</Desc>
                        </div>
                        <Icon src={icon} alt={title} className="icon" />
                    </Card>
                ))}
            </Grid>
        </Section>
    )
}
