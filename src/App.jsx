
import './App.css'
import Home from './pages/Homes'
import { SpeedInsights } from '@vercel/speed-insights/react'


function App() {

  return (
    <div className="container-fluid">
      <Home/>
      <SpeedInsights />
    </div>
  )
}

export default App
