
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import DestinationsPage from './pages/DestinationsPage'
import ExperiencesPage from './pages/ExperiencesPage'
import ItineraryPage from './pages/ItineraryPage'
import BudgetPage from './pages/BudgetPage'
import CheckoutPage from './pages/CheckoutPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/experiences" element={<ExperiencesPage />} />
      <Route path="/itinerary" element={<ItineraryPage />} />
      <Route path="/budget" element={<BudgetPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  )
}

export default App
