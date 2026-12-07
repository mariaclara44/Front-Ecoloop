import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Impacto.module.css';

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
];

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
];

const atividades = [
    ['28/11/2026', 'Descarte de eletrônicos', 'Ponto EcoLoop Centro', '+120'],
    ['25/11/2026', 'Reciclagem de papel', 'Cooperativa Verde', '+300'],
    ['20/11/2026', 'Entrega de plástico', 'Ponto EcoLoop Norte', '+180'],
    ['15/11/2026', 'Descarte de pilhas', 'Estação Sustentável', '+90'],
];

async function baixarRelatorioImpacto() {
    const { jsPDF } = await import('jspdf');
    const documento = new jsPDF();
    const larguraPagina = documento.internal.pageSize.getWidth();
    const margem = 16;
    let posicaoY = 22;

    documento.setFont('helvetica', 'bold');
    documento.setFontSize(20);
    documento.setTextColor(8, 123, 73);
    documento.text('EcoLoop | Relatorio de Impacto ESG', margem, posicaoY);

    posicaoY += 10;
    documento.setFont('helvetica', 'normal');
    documento.setFontSize(10);
    documento.setTextColor(90, 105, 96);
    documento.text(
        `Perfil: Clara Mendes  |  Emitido em: ${new Date().toLocaleDateString('pt-BR')}`,
        margem,
        posicaoY,
    );

    posicaoY += 13;
    documento.setFont('helvetica', 'bold');
    documento.setFontSize(13);
    documento.setTextColor(35, 60, 49);
    documento.text('Indicadores de impacto', margem, posicaoY);

    posicaoY += 8;
    documento.setFont('helvetica', 'normal');
    documento.setFontSize(10);
    indicadores.forEach((item) => {
        documento.text(`${item.titulo}: ${item.valor} ${item.unidade}`, margem, posicaoY);
        posicaoY += 7;
    });

    posicaoY += 7;
    documento.setFont('helvetica', 'bold');
    documento.setFontSize(13);
    documento.text('Historico de descartes', margem, posicaoY);
    posicaoY += 8;
    documento.setFont('helvetica', 'normal');
    documento.setFontSize(9);

    atividades.forEach(([data, categoria, local, pontos]) => {
        const linhas = documento.splitTextToSize(
            `${data} | ${categoria} | ${local} | ${pontos} pts`,
            larguraPagina - margem * 2,
        );
        if (posicaoY + linhas.length * 5 > 275) {
            documento.addPage();
            posicaoY = 20;
        }
        documento.text(linhas, margem, posicaoY);
        posicaoY += linhas.length * 5 + 3;
    });

    documento.setFontSize(8);
    documento.setTextColor(110, 125, 116);
    documento.text('Relatorio gerado com os indicadores exibidos no perfil EcoLoop.', margem, 285);

    const arquivo = documento.output('blob');
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'relatorio-impacto-ecoloop.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Impacto() {
    const [certificadoAberto, setCertificadoAberto] = useState(false);

    useEffect(() => {
        if (!certificadoAberto) return undefined;

        const fecharComEscape = (event) => {
            if (event.key === 'Escape') setCertificadoAberto(false);
        };

        document.addEventListener('keydown', fecharComEscape);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', fecharComEscape);
            document.body.style.overflow = '';
        };
    }, [certificadoAberto]);

    return (
        <div className={styles.dashboard}>
            <main className={styles.main}>
                <section className={styles.welcome}>
                    <div className={styles.profile}>
                        <div className={styles.profilePhoto}>👩🏻</div>
                        <div>
                            <span className={styles.eyebrow}>BEM-VINDA DE VOLTA!</span>
                            <h1>Olá, Clara Mendes!</h1>
                            <p>
                                Sua jornada sustentável está transformando a comunidade e ajudando
                                diretamente a preservar nosso planeta.
                            </p>
                            <div className={styles.tags}>
                                <span>🌿 Eco Warrior</span>
                                <span>🏆 Membro desde 2024</span>
                                <span>⭐ Nível Ouro</span>
                            </div>
                        </div>
                    </div>
                    <div className={styles.profileActions}>
                        <Link className={styles.primaryButton} to="/registrar-descarte">
                            ＋ Registrar Novo Descarte
                        </Link>
                        <button
                            className={styles.secondaryButton}
                            onClick={() => setCertificadoAberto(true)}>
                            ◉ Certificado ESG Pessoal
                        </button>
                    </div>
                </section>

                {certificadoAberto && (
                    <div
                        className={styles.certificateOverlay}
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) setCertificadoAberto(false);
                        }}>
                        <section
                            className={styles.certificate}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="certificate-title">
                            <button
                                className={styles.certificateClose}
                                type="button"
                                aria-label="Fechar certificado"
                                autoFocus
                                onClick={() => setCertificadoAberto(false)}>
                                ×
                            </button>
                            <div className={styles.certificateSeal} aria-hidden="true">
                                ♻
                            </div>
                            <span className={styles.eyebrow}>ECOLOOP · IMPACTO PESSOAL</span>
                            <h2 id="certificate-title">Certificado ESG Pessoal</h2>
                            <p className={styles.certificateIntro}>
                                Este resumo reconhece as contribuições ambientais registradas no
                                perfil de
                            </p>
                            <strong className={styles.certificateName}>Clara Mendes</strong>
                            <div className={styles.certificateMetrics}>
                                {indicadores.map((item) => (
                                    <div className={styles.certificateMetric} key={item.titulo}>
                                        <strong>{item.valor}</strong>
                                        <span>{item.unidade}</span>
                                        <small>{item.titulo}</small>
                                    </div>
                                ))}
                            </div>
                            <p className={styles.certificateNote}>
                                Resumo baseado nos indicadores exibidos no perfil EcoLoop.
                            </p>
                            <button
                                className={styles.primaryButton}
                                type="button"
                                onClick={() => setCertificadoAberto(false)}>
                                Fechar certificado
                            </button>
                        </section>
                    </div>
                )}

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
                            <article
                                className={`${styles.metricCard} ${styles[item.cor]}`}
                                key={item.titulo}>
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
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <span className={styles.eyebrow}>CONQUISTE BENEFÍCIOS</span>
                            <h2>Carteira de Créditos Verdes &amp; Recompensas</h2>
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
                                    <button className={styles.rewardButton}>
                                        Resgatar benefício
                                    </button>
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
                            Encaminhe seus eletrônicos para a reciclagem e contribua para um futuro
                            mais sustentável.
                        </p>
                        <span className={styles.featurePoints}>+200 PONTOS DE BÔNUS</span>
                        <Link
                            className={styles.featureLink}
                            to="/ecoponto?material=eletronicos-e-ti">
                            Localizar Ecoponto Próximo ↗
                        </Link>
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
                </section>

                <section className={styles.section}>
                    <div className={styles.sectionHeading}>
                        <div>
                            <span className={styles.eyebrow}>ACOMPANHE SUA EVOLUÇÃO</span>
                            <h2>Extrato Auditável de Descartes Realizados</h2>
                        </div>
                        <button className={styles.secondaryButton} onClick={baixarRelatorioImpacto}>
                            Baixar relatório PDF ↓
                        </button>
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
                                        <td>
                                            <span className={styles.status}>Concluído</span>
                                        </td>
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
                            Convide sua comunidade para participar do EcoLoop e fortalecer a
                            sustentabilidade na sua região.
                        </p>
                    </div>
                    <Link to="/ecocondominio">Ativar EcoCondomínio</Link>
                </section>
            </main>
        </div>
    );
}

export default Impacto;
