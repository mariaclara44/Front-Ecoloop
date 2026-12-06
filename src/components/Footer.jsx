import styles from './Footer.module.css'

const Icon = ({ name }) => (
  <span className="material-symbols-outlined" aria-hidden="true">{name}</span>
)

const colunas = [
  {
    titulo: 'Fluxos de Resíduos',
    links: ['Plásticos & Polímeros', 'Vidro & Reutilizáveis', 'Papelão & Celulose', 'E-Waste & Eletrônicos', 'Metais & Ferrosos'],
  },
  {
    titulo: 'Cooperativas & Rede',
    links: ['Associações de Catadores', 'Credenciamento de Ecopontos', 'Créditos de Reciclagem', 'Portal Corporativo ESG', 'Tabela de Preços Justos'],
  },
]

export function Footer() {
  return (
    <footer className={styles['footer']}>
      <div className={styles['footer-grade']}>
        <div>
          <h3 className={styles['footer-marca']}>Ecoloop</h3>
          <p>Infraestrutura digital para rastreabilidade comunitária, valorização da cadeia de catadores e inteligência circular com conformidade ESG de ponta a ponta.</p>
          <div className={styles['footer-selos']}>
            <span><Icon name="verified" /> Certificação ESG ISO 14001</span>
            <span><Icon name="sync_alt" /> Logística Reversa Brasil</span>
          </div>
        </div>

        {colunas.map((coluna) => (
          <div key={coluna.titulo}>
            <h4>{coluna.titulo}</h4>
            <ul>
              {coluna.links.map((link) => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4>Boletim Ambiental</h4>
          <p>Receba relatórios mensais de desvio de aterro e novas campanhas locais.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="seu.email@empresa.com" aria-label="E-mail" required />
            <button type="submit" aria-label="Assinar"><Icon name="send" /></button>
          </form>
          <small>Sem spam. Apenas dados auditáveis de impacto.</small>
        </div>
      </div>

      <div className={styles['footer-base']}>
        <p><Icon name="nature" /> © 2024 Plataforma Ecoloop. Gestão comunitária e circularidade transparente.</p>
        <nav>
          <a href="#">Relatórios de Transparência</a>
          <a href="#">Termos e Governança</a>
          <a href="#">Privacidade de Dados LGPD</a>
        </nav>
      </div>
    </footer>
  )
}