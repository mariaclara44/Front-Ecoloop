
import React from "react";
import "./Pagina3.css";

const metricas = [
  { titulo: "Créditos Verdes Acumulados", valor: "1.450", unidade: "EcoPontos", descricao: "Pontuação acumulada por suas ações sustentáveis." },
  { titulo: "CO₂ Mitigado", valor: "428", unidade: "kg CO₂", descricao: "Emissões evitadas por meio de boas práticas ambientais." },
  { titulo: "Óleo de Reuso", valor: "184,5", unidade: "kg", descricao: "Material coletado para reaproveitamento." },
  { titulo: "Resíduos Reciclados", valor: "3.200", unidade: "Litros", descricao: "Materiais encaminhados para reciclagem." }
];

const beneficios = [
  {
    imagem: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500",
    titulo: "Desconto IPTU Verde 2025",
    descricao: "Incentivo sustentável com benefícios para quem adota práticas ecológicas.",
    botao: "Resgatar Adiantamento"
  },
  {
    imagem: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
    titulo: "Cupom 15% Feiras Orgânicas",
    descricao: "Desconto em feiras e estabelecimentos que valorizam a produção sustentável.",
    botao: "Emitir Cupom"
  },
  {
    imagem: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500",
    titulo: "Fundo de EPI para Cooperativas",
    descricao: "Incentivo para cooperativas que trabalham com reciclagem.",
    botao: "Doar Meus Pontos"
  },
  {
    imagem: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500",
    titulo: "Troca de Baterias & Tech",
    descricao: "Troque materiais eletrônicos usados por benefícios e recompensas.",
    botao: "Resgatar Voucher"
  }
];

const descartes = [
  ["28/11/2026", "Coop. ReciclaValinhos", "Plásticos PET, Papel e Papelão", "Reciclagem Verificada", "+120"],
  ["05/11/2026", "MR Reciclagem", "Metais e materiais antigos", "Processo aprovado", "+300"],
  ["21/10/2026", "EcoPonto Valinhos", "Óleo de cozinha usado", "Descarte sustentável", "+180"],
  ["10/10/2026", "Verde Cooperativa", "Resíduos orgânicos", "Coleta confirmada", "+90"]
];

export default function Pagina3() {
  return (
    <div className="pagina3">

      <header className="header3">
        <div className="logo3">
          <span>♻</span>
          <strong>EcoLoop</strong>
        </div>

        <nav>
          <a href="/">Início</a>
          <a href="#creditos3">Pontos</a>
          <a href="#creditos3">Carteira</a>
          <a href="#beneficios3">Guia de Descarte</a>
          <a href="#impacto3">Meu Impacto</a>
          <a href="#ranking3">Cooperativas</a>
        </nav>

        <div className="acoes-header3">
          <button>Buscar</button>
          <button className="verde3">Cadastrar Cooperativa</button>
          <span>🔔</span>
        </div>
      </header>

      <main className="conteudo3">

        <section className="perfil3">
          <div className="perfil-info3">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
              alt="Foto do perfil"
            />

            <div>
              <div className="tags3">
                <span>🌱 Sustentabilidade</span>
                <span>Eco Premium</span>
                <span>Parceira Verde</span>
              </div>

              <h2>Olá, Clara Mendes!</h2>
              <p>
                Sua dedicação e compromisso estão regenerando a comunidade
                e apoiando diretamente cooperativas locais em São Paulo.
              </p>

              <div className="progresso3">
                <div />
              </div>

              <small>Seu impacto ambiental está crescendo a cada dia!</small>
            </div>
          </div>

          <div className="botoes-perfil3">
            <button className="verde3">♻ Registrar Novo Descarte</button>
            <button>▤ Certificado ESG Pessoal</button>
          </div>
        </section>

        <section id="creditos3" className="secao3">
          <div className="titulo3">
            <div>
              <span className="subtitulo3">SEU IMPACTO AMBIENTAL</span>
              <h2>Métricas de Impacto Consolidado</h2>
            </div>
            <span className="status3">● Sustentabilidade em evolução</span>
          </div>

          <div className="metricas3">
            {metricas.map((item, index) => (
              <article className="metrica3" key={item.titulo}>
                <div className="metrica-topo3">
                  <span>{item.titulo}</span>
                  <span>♻</span>
                </div>

                <h3>{item.valor} <small>{item.unidade}</small></h3>
                <p>{item.descricao}</p>
                <strong>↗ Impacto positivo</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="beneficios3" className="secao3">
          <div className="titulo3">
            <div>
              <span className="subtitulo3">RECOMPENSAS E BENEFÍCIOS</span>
              <h2>Carteira de Créditos Verdes & Recompensas</h2>
              <p>Troque seus pontos por benefícios e incentive práticas sustentáveis.</p>
            </div>

            <div className="saldo3">
              Saldo disponível
              <strong>🌿 1.450 pts</strong>
            </div>
          </div>

          <div className="beneficios3">
            {beneficios.map((item) => (
              <article className="card-beneficio3" key={item.titulo}>
                <img src={item.imagem} alt={item.titulo} />

                <div>
                  <h3>{item.titulo}</h3>
                  <p>{item.descricao}</p>
                  <button>♻ {item.botao}</button>
                </div>
              </article>
            ))}
          </div>

          <p className="catalogo3">Ver Catálogo Completo de Benefícios e Parcerias →</p>
        </section>

        <section className="destaques3">
          <div className="banner3">
            <span className="etiqueta3">♻ Desafio Sustentável da Semana</span>
            <h2>Descarte Zero de Eletrônicos Quebrados</h2>
            <p>
              Encaminhe equipamentos eletrônicos sem uso para a reciclagem
              e ajude a reduzir os impactos ambientais.
            </p>

            <div className="barra3">
              <div />
            </div>

            <div className="banner-rodape3">
              <span>🌱 Faça parte de um futuro sustentável!</span>
              <button>Localizar Ecoponto Verificado →</button>
            </div>
          </div>

          <div className="ranking3" id="ranking3">
            <h3>🏆 Top Bairro</h3>
            <p>Ranking baseado nas contribuições sustentáveis da comunidade.</p>

            {[
              ["1", "Jardim", "1.450 pts"],
              ["2", "Centro", "1.300 pts"],
              ["3", "Vila Nova", "1.100 pts"],
              ["4", "Vila Verde", "980 pts"]
            ].map((item) => (
              <div className="ranking-item3" key={item[0]}>
                <span>🏅 {item[1]}</span>
                <strong>{item[2]}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="historico3" id="impacto3">
          <div className="titulo3">
            <div>
              <span className="subtitulo3">♻ ACOMPANHAMENTO AMBIENTAL</span>
              <h2>Extrato Auditado de Descartes Realizados</h2>
              <p>Confira o histórico de suas contribuições e os pontos recebidos.</p>
            </div>

            <div className="filtros3">
              <select>
                <option>Todos os Períodos</option>
                <option>Últimos 30 dias</option>
                <option>Últimos 90 dias</option>
              </select>
              <button>↓ Baixar Relatório</button>
            </div>
          </div>

          <div className="tabela3">
            <table>
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Cooperativa / Receptor</th>
                  <th>Material Descartado</th>
                  <th>Certificação / Validação</th>
                  <th>Créditos</th>
                  <th>Comprovante</th>
                </tr>
              </thead>

              <tbody>
                {descartes.map((item) => (
                  <tr key={item[0]}>
                    <td>{item[0]}</td>
                    <td>♻ {item[1]}</td>
                    <td><span className="material3">{item[2]}</span></td>
                    <td className="validacao3">✓ {item[3]}</td>
                    <td className="pontos3">{item[4]} pts</td>
                    <td><button className="comprovante3">▤</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="paginacao3">
            <span>Mostrando 4 de 12 descartes registrados</span>
            <div>
              <button>Anterior</button>
              <button className="ativo3">1</button>
              <button>Próximo</button>
            </div>
          </div>
        </section>

        <section className="condominio3">
          <span className="icone-condominio3">♻</span>
          <div>
            <h3>Tem um condomínio ou empresa em Pinheiros?</h3>
            <p>
              Conecte seu estabelecimento à rede EcoLoop e acompanhe
              os resultados ambientais da sua comunidade.
            </p>
          </div>
          <button className="verde3">Adicionar Condomínio</button>
        </section>

      </main>

      <footer className="footer3">
        <div>
          <h3>EcoLoop</h3>
          <p>
            Plataforma digital para sustentabilidade colaborativa,
            valorizando iniciativas ecológicas e incentivando a economia circular.
          </p>
          <span>🌱 Consumo consciente</span>
        </div>

        <div>
          <h4>Fontes de Resíduos</h4>
          <a href="#impacto3">Plásticos e Papelões</a>
          <a href="#impacto3">Metais e Eletrônicos</a>
          <a href="#impacto3">Papéis e Celulose</a>
          <a href="#impacto3">Óleos e Resíduos</a>
        </div>

        <div>
          <h4>Cooperativas & Rede</h4>
          <a href="#ranking3">Associações de Catadores</a>
          <a href="#ranking3">Cooperativas Parceiras</a>
          <a href="#ranking3">Centros de Reciclagem</a>
          <a href="#ranking3">Pontos de Coleta</a>
        </div>

        <div>
          <h4>Boletim Ambiental</h4>
          <p>Receba novidades e dicas para um futuro mais sustentável.</p>
          <div className="newsletter3">
            <input type="email" placeholder="Seu melhor e-mail" />
            <button>➜</button>
          </div>
        </div>

        <div className="final3">
          <span>© 2026 Plataforma EcoLoop. Todos os direitos reservados.</span>
          <span>Privacidade · Termos de Uso · Acessibilidade</span>
        </div>
      </footer>

    </div>
  );
}
