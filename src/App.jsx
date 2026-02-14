import { Routes, Route } from 'react-router-dom'
import TopNav from './components/TopNav'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import SettingsPage from './pages/SettingsPage'
import SavedPage from './pages/SavedPage'
import DigestPage from './pages/DigestPage'
import ProofPage from './pages/ProofPage'
import TestChecklistPage from './pages/TestChecklistPage'
import ShipPage from './pages/ShipPage'
import ProofSubmissionPage from './pages/ProofSubmissionPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <div className="kn-layout">
      <TopNav />
      <main className="app-page">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/digest" element={<DigestPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/proof" element={<ProofPage />} />
          <Route path="/jt/07-test" element={<TestChecklistPage />} />
          <Route path="/jt/08-ship" element={<ShipPage />} />
          <Route path="/jt/proof" element={<ProofSubmissionPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
