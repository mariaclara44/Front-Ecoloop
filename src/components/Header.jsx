import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';

export function Header() {
    const [menuAberto, setMenuAberto] = useState(false);
    const [termoBusca, setTermoBusca] = useState('');
    const [conta, setConta] = useState(() => sessionStorage.getItem('ecoloop_conta') || '');
    const [logado, setLogado] = useState(() => Boolean(sessionStorage.getItem('ecoloop_token')));
    const navigate = useNavigate();

    useEffect(() => {
        function atualizarConta() {
            setConta(sessionStorage.getItem('ecoloop_conta') || '');
            setLogado(Boolean(sessionStorage.getItem('ecoloop_token')));
        }

        window.addEventListener('ecoloop-auth-change', atualizarConta);
        return () => window.removeEventListener('ecoloop-auth-change', atualizarConta);
    }, []);

          <nav className={`${styles.menu} ${menuAberto ? styles['menu-aberto'] : ''}`} aria-label="Navegação principal">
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
            <NavLink to="/parceiros" className={({ isActive }) => `${styles['menu-link']} ${styles['link-com-selo']} ${isActive ? styles.ativo : ''}`} onClick={() => setMenuAberto(false)}>
              <b>Parceiros</b>
              <small className={styles['selo-novo']}>Beta</small>
            </NavLink>
          </nav>
        </div>
    function buscar(event) {
        event.preventDefault();
        const termo = termoBusca.trim();
        if (termo) navigate(`/ecoponto?busca=${encodeURIComponent(termo)}`);
    }

    return (
        <header className={styles.header}>
            <div className={styles['header-container']}>
                <div className={styles['header-esquerda']}>
                    <Link
                        to="/"
                        className={styles['logo-link']}
                        aria-label="Página inicial Ecoloop">
                        <b className={styles['logo-icone']} aria-hidden="true">
                            ♻
                        </b>
                        <b className={styles['logo-texto']}>Ecoloop</b>
                        <small>Gestão inteligente do seu resíduo</small>
                    </Link>

                    <nav
                        className={`${styles.menu} ${menuAberto ? styles['menu-aberto'] : ''}`}
                        aria-label="Navegação principal">
                        <NavLink
                            to="/guia"
                            className={({ isActive }) =>
                                `${styles['menu-link']} ${isActive ? styles.ativo : ''}`
                            }
                            onClick={() => setMenuAberto(false)}>
                            <b>Guia de</b>
                            <small>Descarte</small>
                        </NavLink>
                        <NavLink
                            to="/impacto"
                            className={({ isActive }) =>
                                `${styles['menu-link']} ${isActive ? styles.ativo : ''}`
                            }
                            onClick={() => setMenuAberto(false)}>
                            <b>Meu</b>
                            <small>Impacto</small>
                        </NavLink>
                        <NavLink
                            to="/parceiros"
                            className={({ isActive }) =>
                                `${styles['menu-link']} ${isActive ? styles.ativo : ''}`
                            }
                            onClick={() => setMenuAberto(false)}>
                            <b>Para</b>
                            <small>Cooperativas</small>
                        </NavLink>
                        <NavLink
                            to="/parceiros"
                            className={({ isActive }) =>
                                `${styles['menu-link']} ${styles['link-com-selo']} ${isActive ? styles.ativo : ''}`
                            }
                            onClick={() => setMenuAberto(false)}>
                            <b>Parceiros</b>
                            <small className={styles['selo-novo']}>Beta</small>
                        </NavLink>
                    </nav>
                </div>

                <div className={styles['header-direita']}>
                    <form className={styles['campo-busca']} role="search" onSubmit={buscar}>
                        <input
                            type="search"
                            value={termoBusca}
                            onChange={(event) => setTermoBusca(event.target.value)}
                            placeholder="Buscar ponto ou material..."
                            aria-label="Buscar ponto ou material"
                        />
                        <button type="submit" aria-label="Buscar">
                            <b aria-hidden="true">⌕</b>
                        </button>
                    </form>

                    <Link to="/cadastro" className={styles['btn-principal']}>
                        <b aria-hidden="true">＋</b>
                        <strong>Cadastrar Ecoponto</strong>
                    </Link>

                    <button
                        className={styles['btn-notificacao']}
                        title="Notificações"
                        type="button">
                        <b aria-hidden="true">♟</b>
                        <i className={styles['bolinha-verde']} />
                    </button>

                    <Link to={logado ? (conta === 'cooperativa' ? '/ecoponto' : '/impacto') : '/login'} className={styles['perfil-link']}>
                        <b className={styles['perfil-foto']}>{logado ? (conta === 'cooperativa' ? 'C' : 'U') : '↪'}</b>
                        <b className={styles['perfil-info']}>
                            <strong>{logado ? (conta === 'cooperativa' ? 'Cooperativa' : 'Usuário') : 'Entrar'}</strong>
                            <small>{logado ? 'Conta ativa' : 'Acessar conta'}</small>
                        </b>
                    </Link>

                    <button
                        className={`${styles['menu-mobile']} ${menuAberto ? styles['menu-mobile-aberto'] : ''}`}
                        type="button"
                        aria-label="Abrir menu"
                        aria-expanded={menuAberto}
                        onClick={() => setMenuAberto((aberto) => !aberto)}>
                        <i />
                        <i />
                        <i />
                    </button>
                </div>
            </div>
        </header>
    );
}
