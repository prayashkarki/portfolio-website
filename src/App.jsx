import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PortfolioFlow from './components/PortfolioFlow';
import { ThemeProvider } from './components/ThemeProvider';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return null;
}

function PageRoutes() {
  const location = useLocation();

  return (
    <div key={location.pathname} className="route-transition">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<PortfolioFlow startPage="about" />} />
        <Route path="/education" element={<PortfolioFlow startPage="education" />} />
        <Route path="/skills" element={<PortfolioFlow startPage="skills" />} />
        <Route path="/projects" element={<PortfolioFlow startPage="projects" />} />
        <Route path="/contact" element={<PortfolioFlow startPage="contact" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div id="top" className="app-shell">
        <ScrollToTop />
        <Navbar />
        <PageRoutes />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
