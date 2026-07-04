import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddPet from './pages/AddPet';
import AdoptStandalone from './pages/AdoptStandalone';
import AdoptionRequests from './pages/AdoptionRequests';
import Reports from './pages/Reports';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-pet" element={<AddPet />} />
        <Route path="/adopt" element={<AdoptStandalone />} />
        <Route path="/requests" element={<AdoptionRequests />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </div>
  );
}
