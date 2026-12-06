
import styles from './Impacto.module.css'

const indicadores = [
  {
    titulo: 'Créditos acumulados',
    valor: '1.450',
    unidade: 'pontos',
    descricao: 'Créditos conquistados com suas ações sustentáveis.',
    cor: 'verde',
    icone: '♻️',
  },
  {
    titulo: 'Árvores equivalentes',
    valor: '428',
    unidade: 'árvores',
    descricao: 'Contribuição equivalente para o meio ambiente.',
    cor: 'menta',
    icone: '🌳',
  },
  {
    titulo: 'CO₂ evitado',
    valor: '184,5',
    unidade: 'kg',
    descricao: 'Redução estimada de emissão de carbono.',
    cor: 'azul',
    icone: '☁️',
  },
  {
    titulo: 'Materiais reciclados',
    valor: '3.200',
    unidade: 'kg',
    descricao: 'Materiais encaminhados para reciclagem.',
    cor: 'lilas',
    icone: '📦',
  },
]
import "./Impacto.module.css";

const recompensas = [
  {
    categoria: 'Sustentabilidade',
    titulo: 'Desconto IPTU Verde 2025',
    descricao: 'Desconto especial para quem contribui com práticas sustentáveis.',
    pontos: '500 pontos',
    imagem: '🌱',
  },
  {
    categoria: 'Alimentação',
    titulo: 'Cupom 15% Feiras Orgânicas',
    descricao: 'Aproveite descontos em produtos frescos e orgânicos.',
    pontos: '250 pontos',
    imagem: '🥬',
  },
  {
    categoria: 'Tecnologia',
    titulo: 'Fundo de E-lixo para Cooperativas',
    descricao: 'Incentivo para cooperativas de reciclagem eletrônica.',
    pontos: '350 pontos',
    imagem: '🔌',
  },
  {
    categoria: 'Reciclagem',
    titulo: 'Troca de Baterias e Tech',
    descricao: 'Receba benefícios ao entregar baterias e eletrônicos.',
    pontos: '300 pontos',
    imagem: '🔋',
  },
]

const atividades = [
  ['28/11/2026', 'Descarte de eletrônicos', 'Ponto EcoLoop Centro', '+120'],
  ['25/11/2026', 'Reciclagem de papel', 'Cooperativa Verde', '+300'],
  ['20/11/2026', 'Entrega de plástico', 'Ponto EcoLoop Norte', '+180'],
  ['15/11/2026', 'Descarte de pilhas', 'Estação Sustentável', '+90'],
]

function Impacto() {
  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span>♻</span>
          <div>
            <strong>EcoLoop</strong>
            <small>Faça parte da mudança</small>
          </div>
        </div>

        <nav className={styles.nav}>
          <a href="#">Início</a>
          <a href="#">Pontos de Coleta</a>
          <a href="#" className={styles.active}>Guia de Descarte</a>
          <a href="#">Minhas Pilhas</a>
          <a href="#">Impacto</a>
          <a href="#">Cooperativas</a>
        </nav>

        <div className={styles.headerActions}>
          <span className={styles.points}>🌱 1.450 pts</span>
          <button className={styles.headerButton}>Cadastrar Descarte</button>
          <span className={styles.avatarSmall}>👩🏻</span>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.welcome}>
          <div className={styles.profile}>
            <div className={styles.profilePhoto}>👩🏻</div>
export function Impacto() {
  return (
    <div className="pagina3">
      <main className="conteudo3">
        <section className="perfil3">
          <div className="perfil-info3">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
              alt="Foto do perfil"
            />

            <div>
              <span className={styles.eyebrow}>BEM-VINDA DE VOLTA!</span>
              <h1>Olá, Clara Mendes!</h1>
              <p>
                Sua jornada sustentável está transformando a comunidade e
                ajudando diretamente a preservar nosso planeta.
              </p>
              <div className={styles.tags}>
                <span>🌿 Eco Warrior</span>
                <span>🏆 Membro desde 2024</span>
                <span>⭐ Nível Ouro</span>
              </div>
            </div>
          </div>

          <div className={styles.profileActions}>
            <button className={styles.primaryButton}>＋ Registrar Novo Descarte</button>
            <button className={styles.secondaryButton}>◉ Certificado ESG Pessoal</button>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>SEU IMPACTO ECOLÓGICO</span>
              <h2>Métricas de Impacto Consolidado</h2>
            </div>
            <span className={styles.updated}>● Dados atualizados em tempo real</span>
          </div>

          <div className={styles.metrics}>
            {indicadores.map((item) => (
              <article className={`${styles.metricCard} ${styles[item.cor]}`} key={item.titulo}>
                <div className={styles.metricTop}>
                  <span>{item.titulo}</span>
                  <span className={styles.metricIcon}>{item.icone}</span>
                </div>
                <div className={styles.metricValue}>
                  {item.valor}
                  <small>{item.unidade}</small>
                </div>
                <p>{item.descricao}</p>
                <div className={styles.progress}>
                  <span />
                </div>
                <small className={styles.metricFooter}>↗ Ver detalhes</small>
              </article>
            ))}
          <div className="metricas3">
            <div className="metrica3">
              <div className="metrica-topo3">
                <p>Créditos Verdes Acumulados</p>
                <p>♻</p>
              </div>
              <h3>1.450 <small>EcoPontos</small></h3>
              <p>Pontuação acumulada por suas ações sustentáveis.</p>
              <strong>↗ Impacto positivo</strong>
            </div>

            <div className="metrica3">
              <div className="metrica-topo3">
                <p>CO₂ Mitigado</p>
                <p>♻</p>
              </div>
              <h3>428 <small>kg CO₂</small></h3>
              <p>Emissões evitadas por meio de boas práticas ambientais.</p>
              <strong>↗ Impacto positivo</strong>
            </div>

            <div className="metrica3">
              <div className="metrica-topo3">
                <p>Óleo de Reuso</p>
                <p>♻</p>
              </div>
              <h3>184,5 <small>kg</small></h3>
              <p>Material coletado para reaproveitamento.</p>
              <strong>↗ Impacto positivo</strong>
            </div>

            <div className="metrica3">
              <div className="metrica-topo3">
                <p>Resíduos Reciclados</p>
                <p>♻</p>
              </div>
              <h3>3.200 <small>Litros</small></h3>
              <p>Materiais encaminhados para reciclagem.</p>
              <strong>↗ Impacto positivo</strong>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>CONQUISTE BENEFÍCIOS</span>
              <h2>Carteira de Créditos Verdes & Recompensas</h2>
              <p className={styles.sectionDescription}>
                Troque seus pontos por benefícios que fazem a diferença.
              </p>
            </div>
            <span className={styles.points}>Saldo disponível: 1.450 pts</span>
          </div>

          <div className={styles.rewards}>
            {recompensas.map((item) => (
              <article className={styles.rewardCard} key={item.titulo}>
                <div className={styles.rewardImage}>
                  <span>{item.imagem}</span>
                  <small>{item.categoria}</small>
                </div>
                <div className={styles.rewardContent}>
                  <h3>{item.titulo}</h3>
                  <p>{item.descricao}</p>
                  <span className={styles.rewardPoints}>{item.pontos}</span>
                  <button className={styles.rewardButton}>Resgatar benefício</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.featureSection}>
          <div className={styles.feature}>
            <span className={styles.featureTag}>♻ Campanha Sustentável</span>
            <h2>Descarte Zero de Eletrônicos Quebrados</h2>
            <p>
              Encaminhe seus eletrônicos para a reciclagem e contribua
              para um futuro mais sustentável.
            </p>
            <span className={styles.featurePoints}>+200 PONTOS DE BÔNUS</span>
            <button>Localizar Ecoponto Próximo ↗</button>
          </div>

          <aside className={styles.topList}>
            <h3>🏆 Top Bairro</h3>
            <p>Ranking local de sustentabilidade</p>
            {[
              ['1º', 'Jardim das Flores', '1.850 pts'],
              ['2º', 'Parque Verde', '1.620 pts'],
              ['3º', 'Condomínio Novo', '1.490 pts'],
              ['4º', 'Vila Central', '1.450 pts'],
            ].map((item) => (
              <div className={styles.ranking} key={item[0]}>
                <span>{item[0]}</span>
                <strong>{item[1]}</strong>
                <b>{item[2]}</b>
              </div>
            ))}
          </aside>
            <p>Ranking baseado nas contribuições sustentáveis da comunidade.</p>

            <div className="ranking-item3">
              <span>🏅 Jardim</span>
              <strong>1.450 pts</strong>
            </div>
            <div className="ranking-item3">
              <span>🏅 Centro</span>
              <strong>1.300 pts</strong>
            </div>
            <div className="ranking-item3">
              <span>🏅 Vila Nova</span>
              <strong>1.100 pts</strong>
            </div>
            <div className="ranking-item3">
              <span>🏅 Vila Verde</span>
              <strong>980 pts</strong>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.eyebrow}>ACOMPANHE SUA EVOLUÇÃO</span>
              <h2>Extrato Auditável de Descartes Realizados</h2>
            </div>
            <button className={styles.secondaryButton}>Baixar relatório PDF ↓</button>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Categoria / Comprovante</th>
                  <th>Local de descarte</th>
                  <th>Pontos ganhos</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {atividades.map((item) => (
                  <tr key={item[0]}>
                    <td>{item[0]}</td>
                    <td>♻ {item[1]}</td>
                    <td>{item[2]}</td>
                    <td className={styles.positive}>{item[3]} pts</td>
                    <td><span className={styles.status}>Concluído</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.invitation}>
          <span>🌱</span>
          <div>
            <h3>Tem um condomínio ou empresa em Pinheiros?</h3>
            <p>
              Convide sua comunidade para participar do EcoLoop e
              fortalecer a sustentabilidade na sua região.
            </p>
          </div>
          <button>Ativar EcoCondomínio</button>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <strong>♻ EcoLoop</strong>
          <p>Pequenas atitudes, grandes transformações.</p>
        </div>

        <div>
          <h4>Sobre nós</h4>
          <a href="#">Nossa história</a>
          <a href="#">Como funciona</a>
          <a href="#">Sustentabilidade</a>
        </div>

        <div>
          <h4>Recursos</h4>
          <a href="#">Pontos de coleta</a>
          <a href="#">Guia de descarte</a>
          <a href="#">Cooperativas</a>
        </div>

        <div>
          <h4>Comunidade</h4>
          <a href="#">Parceiros</a>
          <a href="#">Projetos sociais</a>
          <a href="#">Contato</a>
        </div>
      </footer>
    </div>
  )
}

export default Impacto
export default Impacto;
