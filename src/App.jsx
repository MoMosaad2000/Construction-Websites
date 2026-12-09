import { SiteProvider } from './context/SiteContext'
import { GlobalStyle } from './GlobalStyle'
import Home from './components/Home'
import Services from './components/Services'
import Projects from './components/Projects'
import EquipmentRent from './components/EquipmentRent'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Header from './components/Header'
import FloatingActions from './components/FloatingActions'

export default function App() {
  return (
    <SiteProvider>
      <GlobalStyle />
      <Header />
      <main>
        <Home />
        <Services />
        <Projects />
        <EquipmentRent />
        <Testimonials />
        <Contact />
      </main>
      <FloatingActions />
    </SiteProvider>
  )
}
