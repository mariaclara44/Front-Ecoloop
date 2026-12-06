import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles['header-container']}>
        <div className={styles['header-esquerda']}>
          <Link to="/" className={styles['logo-link']} aria-label="Página inicial Ecoloop">
            <b className={styles['logo-icone']} aria-hidden="true">♻</b>
            <b className={styles['logo-texto']}>Ecoloop</b>
            <small>Gestão inteligente do seu resíduo</small>
          </Link>

          <nav className={`${styles.menu} ${menuAberto ? styles['menu-aberto'] : ''}`} aria-label="Navegação principal">
            <NavLink to="/ecoponto" className={({ isActive }) => `${styles['menu-link']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Pontos</b>
              <small>/ Hub Coleta</small>
            </NavLink>
            <NavLink to="/guia" className={({ isActive }) => `${styles['menu-link']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Guia de</b>
              <small>Descarte</small>
            </NavLink>
            <NavLink to="/impacto" className={({ isActive }) => `${styles['menu-link']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Meu</b>
              <small>Impacto</small>
            </NavLink>
            <NavLink to="/ecoponto" className={({ isActive }) => `${styles['menu-link']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Para</b>
              <small>Cooperativas</small>
            </NavLink>
            <NavLink to="/cadastro" className={({ isActive }) => `${styles['menu-link']} ${styles['link-com-selo']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Parceiros</b>
              <small className={styles['selo-novo']}>Beta</small>
            </NavLink>
          </nav>
        </div>

        <div className={styles['header-direita']}>
          <label className={styles['campo-busca']}>
            <b aria-hidden="true">⌕</b>
            <input type="search" placeholder="Buscar CEP, material..." aria-label="Buscar CEP ou material" />
          </label>

          <Link to="/cadastro" className={styles['btn-principal']}>
            <b aria-hidden="true">＋</b>
            <strong>Cadastrar Ecoponto</strong>
          </Link>

          <button className={styles['btn-notificacao']} title="Notificações" type="button">
            <b aria-hidden="true">♟</b>
            <i className={styles['bolinha-verde']} />
          </button>

          <Link to="/impacto" className={styles['perfil-link']}>
            <b className={styles['perfil-foto']}>M</b>
            <b className={styles['perfil-info']}>
              <strong>Mendes</strong>
              <small>Cooperativa<br />Ativa</small>
            </b>
          </Link>

          <button
            className={`${styles['menu-mobile']} ${menuAberto ? styles['menu-mobile-aberto'] : ''}`}
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}