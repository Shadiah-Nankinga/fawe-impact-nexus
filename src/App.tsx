import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Home } from '@/pages/Home';
import { WhoWeAre } from '@/pages/WhoWeAre';
import { Programs } from '@/pages/Programs';
import { MediaCenter } from '@/pages/MediaCenter';
import { Resources } from '@/pages/Resources';
import { Admin } from '@/pages/Admin';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans selection:bg-primary/20 selection:text-primary">
        <Navbar />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/media" element={<MediaCenter />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/admin" element={<Admin />} />
            {/* Fallback routes */}
            <Route path="/approaches" element={<WhoWeAre />} />
            <Route path="/get-involved" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" expand={false} richColors closeButton />
      </div>
    </Router>
  );
}

export default App;
