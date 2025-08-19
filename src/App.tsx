import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { ClaimsList } from './pages/ClaimsList';
import { NewClaim } from './pages/NewClaim';
import { ClaimDetail } from './pages/ClaimDetail';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="claims" element={<ClaimsList />} />
          <Route path="claims/new" element={<NewClaim />} />
          <Route path="claims/:id" element={<ClaimDetail />} />
        </Route>
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
