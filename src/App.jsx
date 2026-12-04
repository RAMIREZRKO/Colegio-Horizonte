import { Routes, Route } from 'react-router-dom';

// Componentes fijos (fuera de Routes)
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Páginas
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import Programas from './pages/Programas';
import Admisiones from './pages/Admisiones';
import Contacto from './pages/Contacto';

function App() {
  return (
    <>
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;