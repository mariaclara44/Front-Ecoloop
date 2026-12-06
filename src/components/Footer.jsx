import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerTopo}>
          <section className={styles.identidade}>
            <h2>Ecoloop</h2>
            <p>Infraestrutura digital para rastreabilidade comunitária, valorização da cadeia de catadores e inteligência circular com conformidade ESG ponta a ponta.</p>
            <div className={styles.certificacoes}>
              <b>◉ Certificação ESG ISO 14001</b>
              <b>⇄ Logística Reversa Brasil</b>
            </div>
          </section>

          <nav className={styles.coluna} aria-label="Fluxos de resíduos">
            <h3>Fluxos de Resíduos</h3>
            <a href="#plasticos">Plásticos &amp; Polímeros</a>
            <a href="#vidros">Vidro &amp; Reutilizáveis</a>
            <a href="#papel">Papelão &amp; Celulose</a>
            <a href="#eletronicos">E-Waste &amp; Eletrônicos</a>
            <a href="#metais">Metais &amp; Ferrosos</a>
          </nav>

          <nav className={styles.coluna} aria-label="Cooperativas e rede">
            <h3>Cooperativas &amp; Rede</h3>
            <a href="#catadores">Associações de Catadores</a>
            <a href="#credenciamento">Credenciamento de Ecopontos</a>
            <a href="#creditos">Créditos de Reciclagem</a>
            <a href="#portal">Portal Corporativo ESG</a>
            <a href="#precos">Tabela de Preços Justos</a>
          </nav>

          <section className={styles.boletim}>
            <h3>Boletim Ambiental</h3>
            <p>Receba relatórios mensais de desvio de aterro e novas campanhas locais.</p>
            <label>
              <input type="email" placeholder="Seu melhor e-mail" aria-label="Seu melhor e-mail" />
              <button type="button" aria-label="Assinar boletim">➤</button>
            </label>
            <small>Sem spam. Apenas dados auditáveis de impacto.</small>
          </section>
        </div>

        <div className={styles.footerBase}>
          <p>© 2024 Plataforma Ecoloop. Gestão comunitária e circularidade transparente.</p>
          <nav aria-label="Links legais">
            <a href="#transparencia">Relatórios de Transparência</a>
            <a href="#termos">Termos de Governança</a>
            <a href="#privacidade">Privacidade de Dados LGPD</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
