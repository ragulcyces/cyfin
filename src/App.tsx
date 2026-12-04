import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/site'
import Home from './pages/Home'
import { Compliance, Cybersecurity, SecurityTesting } from './pages/Cyber'
import { Erp, FinanceMis, ItAudit, Uae } from './pages/Services'
import { About, Contact } from './pages/Company'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cybersecurity" element={<Cybersecurity />} />
          <Route path="/security-testing" element={<SecurityTesting />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/it-audit" element={<ItAudit />} />
          <Route path="/erp" element={<Erp />} />
          <Route path="/finance-mis" element={<FinanceMis />} />
          <Route path="/uae-e-invoicing" element={<Uae />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
