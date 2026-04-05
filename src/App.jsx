import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import About from './pages/About';
import AIProjects from './pages/AIProjects';
import WebProjects from './pages/WebProjects';
import DataScienceProjects from './pages/DataScienceProjects';
import YouTube from './pages/YouTube';
import Contact from './pages/Contact';

export default function App() {
  const location = useLocation();
  return (
    <div className="noise-overlay min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects/ai" element={<AIProjects />} />
            <Route path="/projects/web" element={<WebProjects />} />
            <Route path="/projects/data-science" element={<DataScienceProjects />} />
            <Route path="/youtube" element={<YouTube />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
