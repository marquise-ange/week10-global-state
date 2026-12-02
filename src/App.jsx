
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import ExperiencesPage from './pages/ExperiencesPage'
import ItineraryPage from './pages/ItineraryPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/experiences" element={<ExperiencesPage />} />
      <Route path="/itinerary" element={<ItineraryPage />} />
    </Routes>
  )
}

export default App
