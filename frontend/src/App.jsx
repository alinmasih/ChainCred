import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { WalletProvider } from './context/WalletContext';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import IssueCertificate from './pages/IssueCertificate';
import VerifyCertificate from './pages/VerifyCertificate';
import Footer from './components/Footer';

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen flex flex-col gradient-bg overflow-x-hidden">
        <Navbar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/issue" element={<IssueCertificate />} />
            <Route path="/verify" element={<VerifyCertificate />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </WalletProvider>
  );
}

export default App;
