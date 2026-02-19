import { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Home from './pages/Home';

export default function App() {
  const [showHome, setShowHome] = useState(false);
  const [isDemo, setIsDemo] = useState(false);

  const handleGetStarted = () => {
    setShowHome(true);
    setIsDemo(false);
  };

  const handleGoHome = () => {
    setShowHome(false);
    setIsDemo(false);
  };

  const handleRunDemo = () => {
    setShowHome(true);
    setIsDemo(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      {showHome && <Navbar onGoHome={handleGoHome} />}
      {showHome ? (
        <Home isDemo={isDemo} setIsDemo={setIsDemo} />
      ) : (
        <LandingPage onGetStarted={handleGetStarted} />
      )}
    </div>
  );
}
