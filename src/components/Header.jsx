import React from 'react';
import './Header.css';

export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        
        {/* Lado Esquerdo: Logo e Menu */}
        <div className="header-esquerda">
          <a href="/" className="logo-link">
            <img src="/logo-ecoloop.png" alt="Logo Ecoloop" className="logo-img" />
          </a>

          <nav className="menu">
            <a href="#inicio" className="menu-link">Início</a>
            <a href="#explorar" className="menu-link">Explorar</a>
            <a href="#coletas" className="menu-link ativo">Coletas</a>
            <a href="#impacto" className="menu-link">Impacto</a>
            
            <a href="#recompensas" className="menu-link link-com-selo">
              Recompensas
              <div className="selo-novo">Novo</div>
            </a>
          </nav>
        </div>

        {/* Lado Direito: Botões e Perfil */}
        <div className="header-direita">
          <button className="btn-buscar">
            <img src="/icone-busca.svg" alt="" className="icone-pequeno" />
            Buscar
          </button>

          <a href="#agendar" className="btn-principal">
            <img src="/icone-mais.svg" alt="" className="icone-medio" />
            Agendar
          </a>

          <button className="btn-notificacao" title="Notificações de coletas e selos">
            <img src="/icone-sino.svg" alt="Notificações" className="icone-medio" />
            <div className="bolinha-verde"></div>
          </button>

          <a href="#perfil" className="perfil-link">
            <img src="/avatar.jpg" alt="Foto de perfil" className="perfil-foto" />
            <div className="perfil-info">
              <p className="perfil-nome">Usuário</p>
              <p className="perfil-nivel">Nível Eco</p>
            </div>
          </a>
        </div>

      </div>
    </header>
  );
}