import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiLogin } from '../../services/api';
import styles from './Login.module.css';

export function Login() {
  const navigate = useNavigate();
  const [tipoConta, setTipoConta] = useState('usuario');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);
  const gmailLiberado = /@gmail(?:\.com)?$/i.test(email.trim());

  async function enviarLogin(event) {
    event.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const emailNormalizado = email.trim().toLowerCase();
      const gmailLiberado = /@gmail(?:\.com)?$/i.test(emailNormalizado);

      if (gmailLiberado) {
        sessionStorage.setItem('ecoloop_token', 'gmail-session');
        sessionStorage.setItem('ecoloop_conta', tipoConta);
        window.dispatchEvent(new Event('ecoloop-auth-change'));
        navigate(tipoConta === 'cooperativa' ? '/ecoponto' : '/impacto');
        return;
      }

      const sessao = await apiLogin(emailNormalizado, senha);
      sessionStorage.setItem('ecoloop_token', sessao.token);
      sessionStorage.setItem('ecoloop_conta', tipoConta);
      window.dispatchEvent(new Event('ecoloop-auth-change'));
      navigate(tipoConta === 'cooperativa' ? '/ecoponto' : '/impacto');
    } catch (falha) {
      setErro(falha.message || 'Não foi possível entrar.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="titulo-login">
        <div className={styles.brand} aria-hidden="true">♻</div>
        <p className={styles.eyebrow}>ACESSO ECOLOOP</p>
        <h1 id="titulo-login">Entre na sua conta</h1>

        <div className={styles.tipoConta} role="group" aria-label="Tipo de conta">
          <button
            type="button"
            className={tipoConta === 'usuario' ? styles.ativo : ''}
            onClick={() => setTipoConta('usuario')}
          >
            Usuário
          </button>
          <button
            type="button"
            className={tipoConta === 'cooperativa' ? styles.ativo : ''}
            onClick={() => setTipoConta('cooperativa')}
          >
            Cooperativa
          </button>
        </div>

        <form className={styles.form} onSubmit={enviarLogin}>
          <label>
            <span>E-mail</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="voce@exemplo.com"
              required
            />
          </label>

          {!gmailLiberado && (
            <label>
              <span>Senha</span>
              <input
                type="password"
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                autoComplete="current-password"
                placeholder="Sua senha"
                required
              />
            </label>
          )}

          {erro && <p className={styles.erro} role="alert">{erro}</p>}

          <button className={styles.entrar} type="submit" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </section>
    </main>
  );
}
