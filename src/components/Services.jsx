import styled from 'styled-components'
import decorIcon from '../assets/decor.png'
import skeletonIcon from '../assets/3zm.png'
import electricalIcon from '../assets/elc.png'
import paintIcon from '../assets/dhan.png'
import gypsumIcon from '../assets/gypsum.png'
import plumbingIcon from '../assets/sbaka.webp'
import flooringIcon from '../assets/floor.png'
import asphaltIcon from '../assets/asfalt.png'
import securityIcon from '../assets/camera.png'
import equipmentIcon from '../assets/mo3dat.png'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useSite } from '../context/SiteContext'
import { serviceDescTranslations, serviceTranslations, t } from '../translations'

const data=[
['ديكورات','تصميم داخلي وخارجي نحن نبتكر وننفذ تصميمات تعكس هويتك وتحقق رغبتك',decorIcon],
['أعمال الإنشاءات الخرسانية','تشييد المباني سكني تجاري حسب المواصفات والمقاييس للكود السعودي وتحت إشراف استشاريين مختصين بطرق البناء الحديث',skeletonIcon],
['أعمال تمديد وتركيب وصيانة الكهرباء','ننفذ أعمال تمديد وتركيب وصيانة الكهرباء والشبكات بأفضل المواصفات والمقاييس مع ضمان التشغيل والصيانة',electricalIcon],
['أعمال الدهانات','ننفذ أعمال الدهانات البوية الداخلية والخارجية بأنواع متعددة: الدهانات العادية، الفلفت، الستوكو، بعد إنهاء جميع التشطيبات الأخرى',paintIcon],
['أعمال الجبس','ننفذ أعمال الجبس العادي والجبس بورد للأسقف والحوائط، وكذلك أعمال الأسمنت بورد حسب الطلب',gypsumIcon],
['أعمال السباكة','ننفذ أعمال تمديد وتأسيس أو إعادة تأسيس السباكة وتركيب الأدوات الصحية بأحدث الطرق',plumbingIcon],
['أعمال الأرضيات','ننفذ أعمال الأرضيات بكل الأنواع: رخام، سيراميك، بورسلين، باركيه، إيبوكسي وغيرها بأعلى جودة',flooringIcon],
['أعمال الأسفلت','تنفيذ أعمال الأسفلت للطرق والمداخل والمواقف، إصلاح التشققات والحفر، توريد وفرش ودك الأسفلت وفق المواصفات',asphaltIcon],
['أنظمة الأمن والسلامة','تركيب أنظمة إنذار الحريق، توريد طفايات، تنفيذ مخارج الطوارئ، أنظمة كاميرات مراقبة طبقاً للمعايير السعودية',securityIcon],
['تأجير معدات','تأجير حفارات، شيولات، رافعات، وقلّابات بعقود يومية وأسبوعية وشهرية مع مشغلين محترفين',equipmentIcon]
]
const Section=styled.section`padding:110px 0;border-bottom:1px solid var(--line);overflow:hidden;.head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:40px}.rail{display:flex;gap:14px;overflow-x:auto;padding-bottom:16px;scroll-snap-type:x mandatory;scrollbar-color:var(--gold) transparent}.card{flex:0 0 260px;min-height:370px;border:1px solid var(--line);background:var(--bg-2);padding:26px;display:flex;flex-direction:column;scroll-snap-align:start;position:relative}.num{position:absolute;top:18px;inset-inline-end:18px;color:var(--gold);font-size:10px;letter-spacing:.14em}.icon{width:84px;height:84px;display:grid;place-items:center;margin-top:44px;border:0;background:transparent}.icon img{width:54px;height:54px;object-fit:contain}html[data-theme='dark'] & .icon{background:#fff!important;border-radius:12px;padding:10px;box-shadow:0 0 18px rgba(255,255,255,.08)}html[data-theme='light'] & .icon{background:transparent!important;box-shadow:none}.card h3{font-size:18px;line-height:1.5;margin:28px 0 10px}.card p{color:var(--muted);font-size:12px;line-height:1.9;margin:0}.arrow{margin-top:auto;color:var(--gold);font-size:18px}.rule{height:1px;background:var(--gold);width:42px;margin-top:18px}@media(max-width:700px){padding:82px 0;.head{display:block}.card{flex-basis:82vw;min-height:350px}}`
export default function Services(){const{lang}=useSite();const c=t[lang];const Arrow=lang==='ar'?FiArrowLeft:FiArrowRight;return <Section id="services"><div className="site-container"><div className="head"><div><div className="section-kicker">{c.servicesKicker}</div><h2 className="section-title">{c.servicesTitle}</h2><p className="section-subtitle">{c.servicesText}</p></div></div><div className="rail">{data.map(([title,desc,icon],i)=><article className="card" key={title}><span className="num">0{i+1}</span><div className="icon"><img src={icon} alt=""/></div><div className="rule"/><h3>{lang==='ar'?title:serviceTranslations[title]}</h3><p>{lang==='ar'?desc:serviceDescTranslations[title]}</p><Arrow className="arrow"/></article>)}</div></div></Section>}
