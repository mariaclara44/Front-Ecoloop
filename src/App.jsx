
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Impacto from './Pages/Impacto/Impacto.jsx'

function App() {
  return (
    <>
      <Impacto />
    </>
import { Header } from './components/Header'
import { Inicio } from './Pages/Inicio/Inicio'
import { CadastroEcoponto } from './Pages/Cadastro/Cadastro'
import { Ecoponto } from './Pages/Ecoponto/Ecoponto'
import { Guia } from './Pages/Guia/Guia'
import { Impacto } from './Pages/Impacto/Impacto'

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
      </Routes>
    </BrowserRouter>
  )
}

export default App
