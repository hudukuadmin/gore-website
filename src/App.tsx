import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Homepage from './pages/Homepage';
import About from './pages/About';
import Services from './pages/Services';
import PatientResources from './pages/PatientResources';
import Contact from './pages/Contact';
import EmergencyBanner from './components/EmergencyBanner';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <EmergencyBanner />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/patient-resources" element={<PatientResources />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;