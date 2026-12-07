import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import Inicio from './Pages/Inicio/Inicio';
import { CadastroEcoponto } from './Pages/Cadastro/Cadastro';
import { Ecoponto } from './Pages/Ecoponto/Ecoponto';
import { Guia } from './Pages/Guia/Guia';
import Impacto from './Pages/Impacto/Impacto';
import EcoCondominio from './Pages/EcoCondominio/EcoCondominio';
import Parceiros from './Pages/Parceiros/Parceiros';
import { RegistrarDescarte } from './Pages/RegistrarDescarte/RegistrarDescarte';
import { Login } from './Pages/Login/Login';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/cadastro" element={<CadastroEcoponto />} />
                <Route path="/ecoponto" element={<Ecoponto />} />
                <Route path="/guia" element={<Guia />} />
                <Route path="/impacto" element={<Impacto />} />
                <Route path="/registrar-descarte" element={<RegistrarDescarte />} />
        <Route path="/login" element={<Login />} />
                <Route path="/ecocondominio" element={<EcoCondominio />} />
                <Route path="/parceiros" element={<Parceiros />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

export default App;
