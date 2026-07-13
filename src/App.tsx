import Hero from './components/Hero'
import Features from './components/Features'
import FasterDevelopment from './components/FasterDevelopment'
import ShipWithConfidence from './components/ShipWithConfidence'
import WorksAtScale from './components/WorksAtScale'
import OpenSource from './components/OpenSource'
import Community from './components/Community'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Hero />
      <main>
        <Features />
        <FasterDevelopment />
        <ShipWithConfidence />
        <WorksAtScale />
        <OpenSource />
        <Community />
      </main>
      <Footer />
    </div>
  )
}

export default App
