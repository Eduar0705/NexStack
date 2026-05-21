import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import Home from './pages/Home.jsx';
import Descargas from './pages/Descargas.jsx';
import Documentacion from './pages/Documentacion.jsx';
import Acerca from './pages/Acerca.jsx';
import NotFound from './pages/NotFound.jsx';

// Layout general: barra de navegación arriba, contenido enrutado, pie abajo.
export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink-900">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/descargas" element={<Descargas />} />
          <Route path="/documentacion" element={<Documentacion />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
