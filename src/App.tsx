import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import Jobs from './pages/Jobs';
import Quotes from './pages/Quotes';
import Customers from './pages/Customers';
import Analytics from './pages/Analytics';
import Dispatch from './pages/Dispatch';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/dispatch" element={<Dispatch />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
