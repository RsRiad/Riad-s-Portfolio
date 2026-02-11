import { Navbar } from './layout/Navbar';
import { Dock } from './layout/Dock';
import { Footer } from './layout/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Stack } from './sections/Stack';
import { Projects } from './sections/Projects';
import { Research } from './sections/Research';
import { Contact } from './sections/Contact';
import { Routes, Route } from 'react-router-dom';
import { Education } from './pages/Education';
import { Achievements } from './pages/Achievements';
import { Links } from './pages/Links';
import { NotFound } from './pages/NotFound';
import { ScrollToAnchor } from './components/ScrollToAnchor';

function App() {
  return (
    <div className="min-h-screen bg-main selection:bg-accent-primary selection:text-main">
       {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-10 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-secondary rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-tertiary rounded-full blur-[140px]"></div>
      </div>

      <Navbar />
      <ScrollToAnchor />

      <main className="relative z-10 max-w-7xl mx-auto px-6 h-full"> {/* Ensure full height for pages */}
        <Routes>
          <Route path="/" element={
            <div className="pt-32 pb-24 space-y-24">
              <Hero />
              <About />
              <Stack />
              <Projects />
              <Research />
              <Contact />
            </div>
          } />
          <Route path="/education" element={<Education />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/links" element={<Links />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Dock />
      <Footer />
    </div>
  );
}

export default App;
