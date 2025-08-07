import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AudioProvider } from './contexts/AudioContext'
import { AlarmProvider } from './contexts/AlarmContext'
import Navigation from './components/Navigation'
import Home from './pages/Home'
import Alarm from './pages/Alarm'
import Settings from './pages/Settings'

function App() {
  return (
    <AudioProvider>
      <AlarmProvider>
        <Router>
          <div className="min-h-screen gradient-bg">
            <div className="container mx-auto px-4 py-8 pb-24">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/alarm" element={<Alarm />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </div>
            <Navigation />
          </div>
        </Router>
      </AlarmProvider>
    </AudioProvider>
  )
}

export default App 