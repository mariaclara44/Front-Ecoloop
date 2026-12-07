import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiGet } from '../../services/api';
import styles from './Ecoponto.module.css';

const normalizar = (texto) =>
    texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

export function Ecoponto() {
    const [searchParams] = useSearchParams();
    const searchKey = searchParams.toString();
    return (
        <EcopontoResultados
            key={searchKey}
            buscaInicial={searchParams.get('busca') || ''}
            materialInicial={searchParams.get('material') || ''}
        />
    );
}

function EcopontoResultados({ buscaInicial, materialInicial }) {
    const [busca, setBusca] = useState(buscaInicial);
    const [consulta, setConsulta] = useState(buscaInicial);
    const [material, setMaterial] = useState(materialInicial);
    const [categorias, setCategorias] = useState([]);
    const [categoriasCarregando, setCategoriasCarregando] = useState(true);
    const [categoriasErro, setCategoriasErro] = useState('');
    const [pontos, setPontos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');
    const categoriasDisponiveis = useMemo(() => categorias, [categorias]);
    const [, setSearchParams] = useSearchParams();

    useEffect(() => {
        let ativo = true;
        setCategoriasCarregando(true);
        setCategoriasErro('');
        apiGet('/api/categorias')
            .then((dados) => {
                if (ativo && Array.isArray(dados)) {
                    setCategorias(
                        dados
                            .filter((categoria) => categoria.ativo)
                            .map((categoria) => ({
                                value: categoria.slug,
                                label: categoria.nome,
                            })),
                    );
                }
            })
            .catch((falha) => {
                if (ativo) {
                    setCategorias([]);
                    setCategoriasErro(falha.message || 'Não foi possível carregar os materiais.');
                }
            })
            .finally(() => {
                if (ativo) setCategoriasCarregando(false);
            });

        return () => {
            ativo = false;
        };
    }, []);

    useEffect(() => {
        let ativo = true;

        async function carregarPontos() {
            setCarregando(true);
            setErro('');
            const termo = consulta.trim();
            const termoNormalizado = normalizar(termo);
            const termoMaterial = categoriasDisponiveis.some(
                (categoria) =>
                    normalizar(categoria.label).includes(termoNormalizado) ||
                    normalizar(categoria.value.replaceAll('-', ' ')).includes(termoNormalizado),
            );
            const cidade = termo && !termoMaterial ? termo : 'Valinhos';

            try {
                const params = new URLSearchParams({ cidade });
                if (material) params.set('categoria', material);
                let dados = await apiGet(`/api/ecopontos?${params}`);
                if (!Array.isArray(dados)) dados = [];

                if (dados.length === 0 && cidade !== 'Valinhos') {
                    const buscaConhecida = new URLSearchParams({ cidade: 'Valinhos' });
                    if (material) buscaConhecida.set('categoria', material);
                    dados = await apiGet(`/api/ecopontos?${buscaConhecida}`);
                    if (!Array.isArray(dados)) dados = [];
                }

                if (ativo) setPontos(dados);
            } catch (falha) {
                if (ativo) {
                    setPontos([]);
                    setErro(falha.message || 'Não foi possível carregar os ecopontos.');
                }
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregarPontos();
        return () => {
            ativo = false;
        };
    }, [consulta, material, categoriasDisponiveis]);

    const resultados = pontos.filter((ponto) => {
        const materiaisPonto = (ponto.ecoponto_categoria || [])
            .map(({ categoria_material: categoria }) => categoria)
            .filter(Boolean);
        const textoPonto = normalizar(
            [
                ponto.nome_fantasia,
                ponto.razao_social,
                ponto.logradouro,
                ponto.numero,
                ponto.bairro,
                ponto.cidade,
                ponto.uf,
                ponto.cep,
                ponto.cep?.replace(/\D/g, ''),
                ponto.tipo_entidade,
                ...materiaisPonto.map((item) => item.nome),
            ]
                .filter(Boolean)
                .join(' '),
        );
        const correspondeBusca = textoPonto.includes(normalizar(busca.trim()));
        const correspondeMaterial =
            !material || materiaisPonto.some((item) => item.slug === material);
        return correspondeBusca && correspondeMaterial;
    });

    function enviarBusca(event) {
        event.preventDefault();
        setConsulta(busca);
        const params = new URLSearchParams();
        if (busca.trim()) params.set('busca', busca.trim());
        if (material) params.set('material', material);
        setSearchParams(params);
    }

    function alterarMaterial(valor) {
        setMaterial(valor);
        const params = new URLSearchParams();
        if (busca.trim()) params.set('busca', busca.trim());
        if (valor) params.set('material', valor);
        setSearchParams(params);
    }

    return (
        <main className={styles.pagina}>
            <header className={styles.introducao}>
                <p className={styles.selo}>REDE DE COLETA ECOLOOP</p>
                <h1>Encontre um ecoponto</h1>
                <p>Busque locais de descarte e confira quais materiais cada ponto recebe.</p>
            </header>

            <form className={styles.busca} aria-label="Filtros de ecopontos" onSubmit={enviarBusca}>
                <label>
                    Local, CEP ou material
                    <input
                        type="search"
                        value={busca}
                        onChange={(event) => setBusca(event.target.value)}
                        placeholder="Ex.: Valinhos, Centro ou eletrônicos"
                    />
                </label>
                <label>
                    Material
                    <select
                        value={material}
                        disabled={categoriasCarregando}
                        onChange={(event) => alterarMaterial(event.target.value)}>
                        <option value="">
                            {categoriasCarregando
                                ? 'Carregando materiais...'
                                : categoriasErro
                                  ? 'Materiais indisponíveis'
                                  : 'Todos os materiais'}
                        </option>
                        {categoriasDisponiveis.map((item) => (
                            <option value={item.value} key={item.value}>
                                {item.label}
                            </option>
                        ))}
                    </select>
                </label>
                <button className={styles.botaoBuscar} type="submit" disabled={carregando}>
                    {carregando ? 'Buscando...' : 'Buscar'}
                </button>
                <p className={styles.contagem} aria-live="polite">
                    {carregando
                        ? 'Carregando pontos...'
                        : erro || `${resultados.length} pontos encontrados`}
                </p>
            </form>

            <section className={styles.lista} aria-label="Pontos de coleta">
                {!carregando &&
                    !erro &&
                    resultados.map((ponto) => {
                        const endereco = [
                            [ponto.logradouro, ponto.numero].filter(Boolean).join(', '),
                            ponto.bairro,
                            [ponto.cidade, ponto.uf].filter(Boolean).join(' / '),
                            ponto.cep && `CEP ${ponto.cep}`,
                        ]
                            .filter(Boolean)
                            .join(' · ');
                        const materiaisPonto = (ponto.ecoponto_categoria || [])
                            .map(({ categoria_material: categoria }) => categoria)
                            .filter(Boolean);

                        return (
                            <article className={styles.ponto} key={ponto.id_ecoponto}>
                                <div className={styles.pontoCabecalho}>
                                    <span className={styles.icone} aria-hidden="true">
                                        ♻
                                    </span>
                                    <div>
                                        <h2>
                                            {ponto.nome_fantasia ||
                                                ponto.razao_social ||
                                                'Ponto de coleta'}
                                        </h2>
                                        <p>{endereco}</p>
                                    </div>
                                </div>
                                {ponto.tipo_entidade && (
                                    <span className={styles.tipo}>{ponto.tipo_entidade}</span>
                                )}
                                {ponto.horario_funcionamento && (
                                    <p className={styles.horario}>{ponto.horario_funcionamento}</p>
                                )}
                                {ponto.regras_acesso && (
                                    <p className={styles.regras}>{ponto.regras_acesso}</p>
                                )}
                                {materiaisPonto.length > 0 && (
                                    <div className={styles.materiais}>
                                        {materiaisPonto.map((item) => (
                                            <span key={item.slug}>{item.nome}</span>
                                        ))}
                                    </div>
                                )}
                                {ponto.telefone && (
                                    <a
                                        className={styles.rota}
                                        href={`tel:${ponto.telefone.replace(/\D/g, '')}`}>
                                        Ligar {ponto.telefone}
                                    </a>
                                )}
                                {ponto.latitude != null && ponto.longitude != null && (
                                    <a
                                        className={styles.rota}
                                        href={`https://www.openstreetmap.org/directions?to=${ponto.latitude}%2C${ponto.longitude}`}
                                        target="_blank"
                                        rel="noreferrer">
                                        Ver rota ↗
                                    </a>
                                )}
                            </article>
                        );
                    })}
                {!carregando && !erro && resultados.length === 0 && (
                    <p className={styles.vazio}>
                        Nenhum ecoponto corresponde à busca e aos filtros selecionados.
                    </p>
                )}
            </section>
        </main>
    );
}
