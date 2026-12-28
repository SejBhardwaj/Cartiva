import './index.css'
import Navbar from './components/Navbar'
import FruitPhysicsHero from './components/FruitPhysicsHero'
import HeroSection from './components/HeroSection'
import EditorialSection from './components/EditorialSection'
import ProductLabels from './components/ProductLabels'
import ManifestoSection from './components/ManifestoSection'
import StatsSection from './components/StatsSection'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ background: '#F5F3ED', minHeight: '100vh' }}>
      <Navbar />
      <FruitPhysicsHero />
      <HeroSection />
      <EditorialSection />
      <ProductLabels />
      <ManifestoSection />
      <StatsSection />
      <Footer />
    </div>
  )
}

export default App
