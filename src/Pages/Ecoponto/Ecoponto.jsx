import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { apiGet } from '../../services/api'
import styles from './Ecoponto.module.css'

const CATEGORIAS_FALLBACK = [
	{ value: 'eletronicos-e-ti', label: 'Eletrônicos e TI' },
	{ value: 'baterias-e-pilhas', label: 'Baterias e pilhas' },
	{ value: 'oleo-vegetal-usado', label: 'Óleo vegetal usado' },
	{ value: 'vidros-e-garrafas', label: 'Vidros e garrafas' },
	{ value: 'metais-e-embalagens', label: 'Metais e embalagens' },
	{ value: 'papeis-e-plasticos', label: 'Papéis, papelão e plásticos' },
	{ value: 'entulho-e-volumosos', label: 'Entulho e volumosos' },
]

const normalizar = (texto) => String(texto || '')
	.normalize('NFD')
	.replace(/[\u0300-\u036f]/g, '')
	.toLowerCase()
	.replace(/[^\p{L}\p{N}]+/gu, ' ')
	.trim()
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
	const [busca, setBusca] = useState(buscaInicial)
	const [consulta, setConsulta] = useState(buscaInicial)
	const [material, setMaterial] = useState(materialInicial)
	const [categorias, setCategorias] = useState([])
	const [pontos, setPontos] = useState([])
	const [carregando, setCarregando] = useState(true)
	const [erro, setErro] = useState('')
	const [pontoSelecionadoId, setPontoSelecionadoId] = useState(null)
	const [minhaLocalizacao, setMinhaLocalizacao] = useState(null)
	const categoriasDisponiveis = categorias.length ? categorias : CATEGORIAS_FALLBACK

	useEffect(() => {
		let ativo = true
		apiGet('/api/categorias')
			.then((dados) => {
				if (ativo && Array.isArray(dados)) {
					setCategorias(dados.filter((categoria) => categoria.ativo).map((categoria) => ({
						value: categoria.slug,
						label: categoria.nome,
					})))
				}
			})
			.catch(() => {
				if (ativo) setCategorias([])
			})

		return () => { ativo = false }
	}, [])

	useEffect(() => {
		let ativo = true

		async function carregarPontos() {
			setCarregando(true)
			setErro('')
			const termo = consulta.trim()
			const termoNormalizado = normalizar(termo)
			const buscaMaterial = categoriasDisponiveis.some((categoria) =>
				termoNormalizado.length > 0 && (
					normalizar(categoria.label).includes(termoNormalizado) ||
					normalizar(categoria.value.replaceAll('-', ' ')).includes(termoNormalizado)
				)
			)
			const cidade = termo && !buscaMaterial
				? termo.split(',')[0].trim()
				: 'Valinhos'

			try {
				let dados = await apiGet(`/api/ecopontos?cidade=${encodeURIComponent(cidade)}`)
				if (!Array.isArray(dados)) dados = []

				if (dados.length === 0 && cidade !== 'Valinhos') {
					dados = await apiGet('/api/ecopontos?cidade=Valinhos')
					if (!Array.isArray(dados)) dados = []
				}

				if (ativo) setPontos(dados)
			} catch (falha) {
				if (ativo) {
					setPontos([])
					setErro(falha.message || 'Não foi possível carregar os ecopontos.')
				}
			} finally {
				if (ativo) setCarregando(false)
			}
		}

		carregarPontos()
		return () => { ativo = false }
	}, [consulta, categoriasDisponiveis])

	const resultados = useMemo(() => pontos.filter((ponto) => {
		const materiaisPonto = (ponto.ecoponto_categoria || [])
			.map(({ categoria_material: categoria }) => categoria)
			.filter(Boolean)
		const textoPonto = normalizar([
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
		].filter(Boolean).join(' '))
		const correspondeBusca = textoPonto.includes(normalizar(busca.trim()))
		const correspondeMaterial = !material || materiaisPonto.some((item) => item.slug === material)
		return correspondeBusca && correspondeMaterial
	}), [pontos, busca, material])

	const pontoSelecionado = resultados.find((ponto) =>
		ponto.id_ecoponto === pontoSelecionadoId
	) || resultados[0] || null

	function enviarBusca(event) {
		event.preventDefault()
		setConsulta(busca)
	}

	function usarMinhaLocalizacao() {
		if (!navigator.geolocation) {
			setErro('Seu navegador não suporta localização.')
			return
		}
		navigator.geolocation.getCurrentPosition(
			({ coords }) => {
				setMinhaLocalizacao([coords.latitude, coords.longitude])
			},
			() => setErro('Não foi possível obter sua localização.')
		)
	}

	return (
		<main className={styles.mapPage}>
			<section className={styles.suggestionBar} aria-label="Sugestão de localização">
				<div className={styles.suggestionContent}>
					<span className={styles.suggestionIcon} aria-hidden="true">◉</span>
					<p><strong>Sugestão:</strong> estão próximos a você</p>
				</div>
				<p className={styles.suggestionNote}>Pontos encontrados na região selecionada</p>
			</section>

			<form className={styles.searchDeck} aria-label="Filtros de ecopontos" onSubmit={enviarBusca}>
				<div className={styles.searchRow}>
					<label className={styles.locationField}>
						<span>Local, CEP ou bairro</span>
						<div className={styles.locationControls}>
							<input
								type="search"
								value={busca}
								onChange={(event) => setBusca(event.target.value)}
								placeholder="Ex.: Pinheiros, São Paulo, SP"
							/>
							<button
								className={styles.locationButton}
								type="button"
								onClick={usarMinhaLocalizacao}
								title="Usar minha localização"
							>
								<span aria-hidden="true">⌖</span>
								<span>Localizar</span>
							</button>
						</div>
					</label>
					<label className={styles.filterSelect}>
						<span>Material</span>
						<select value={material} onChange={(event) => setMaterial(event.target.value)}>
							<option value="">Todos os materiais</option>
							{categoriasDisponiveis.map((item) => (
								<option value={item.value} key={item.value}>{item.label}</option>
							))}
						</select>
					</label>
					<button className={styles.searchButton} type="submit" disabled={carregando}>
						{carregando ? 'Buscando...' : 'Buscar'}
					</button>
				</div>
			</form>

			<section className={styles.contentGrid} aria-label="Mapa e pontos de coleta">
				<aside className={styles.listPanel}>
					<header className={styles.listHeader}>
						<div>
							<h1>Pontos próximos</h1>
							<p>Encontre cooperativas e ecopontos perto de você</p>
						</div>
						<div className={styles.resultMetric} aria-live="polite">
							<strong>{carregando ? '...' : resultados.length}</strong>
							<p>{carregando ? 'buscando' : 'pontos'}</p>
						</div>
					</header>

					<div className={styles.cardsTrack}>
						{carregando && <p className={styles.statusMessage}>Carregando pontos...</p>}
						{erro && !carregando && <p className={styles.statusMessage}>{erro}</p>}
						{!carregando && !erro && resultados.map((ponto) => {
							const materiaisPonto = (ponto.ecoponto_categoria || [])
								.map(({ categoria_material: categoria }) => categoria)
								.filter(Boolean)
							const selecionado = pontoSelecionado?.id_ecoponto === ponto.id_ecoponto

							return (
								<article
									className={`${styles.pointCard} ${selecionado ? styles.pointCardSelected : ''}`}
									key={ponto.id_ecoponto}
									onMouseEnter={() => setPontoSelecionadoId(ponto.id_ecoponto)}
								>
									<div className={styles.cardTop}>
										<div className={styles.cardIdentity}>
											<div className={styles.cardBadges}>
												<span className={styles.entityBadge}>{ponto.tipo_entidade || 'Ecoponto'}</span>
												{ponto.horario_funcionamento && <span className={styles.openBadge}>● Aberto</span>}
											</div>
											<h2>{ponto.nome_fantasia || ponto.razao_social || 'Ponto de coleta'}</h2>
										</div>
										{ponto.latitude != null && ponto.longitude != null && <span className={styles.distanceBadge}>Mapa</span>}
									</div>
									<p className={styles.address}>{obterEndereco(ponto)}</p>
									{materiaisPonto.length > 0 && (
										<div className={styles.materials}>
											{materiaisPonto.map((item) => (
												<span key={item.slug}>{item.nome}</span>
											))}
										</div>
									)}
									<div className={styles.cardActions}>
										{ponto.telefone && (
											<a
												href={`tel:${ponto.telefone.replace(/\D/g, '')}`}
												className={styles.secondaryAction}
											>
												<span aria-hidden="true">☎</span> Ligar
											</a>
										)}
										{ponto.latitude != null && ponto.longitude != null && (
											<a
												href={`https://www.openstreetmap.org/directions?to=${ponto.latitude}%2C${ponto.longitude}`}
												target="_blank"
												rel="noreferrer"
												className={styles.primaryAction}
											>
												<span aria-hidden="true">➤</span> Traçar rota
											</a>
										)}
										<button type="button" className={styles.favoriteButton} aria-label="Salvar ponto">♡</button>
									</div>
								</article>
							)
						})}
						{!carregando && !erro && resultados.length === 0 && (
							<p className={styles.statusMessage}>Nenhum ecoponto corresponde à busca e aos filtros selecionados.</p>
						)}
					</div>
				</aside>

				<div className={styles.mapPanel}>
					<InteractiveMap
						pontos={resultados}
						selecionado={pontoSelecionado}
						minhaLocalizacao={minhaLocalizacao}
						aoSelecionar={(ponto) => setPontoSelecionadoId(ponto.id_ecoponto)}
					/>
					<Link to="/cadastro" className={styles.registrationCard}>
						<span className={styles.registrationBadge}>Cooperativas & Rede</span>
						<h2>Sua cooperativa ainda não está no mapa?</h2>
						<p>Faça parte do ecossistema Ecoloop e receba resíduos triados diretamente de munícipes e empresas.</p>
						<span className={styles.registrationAction}>Credenciar ecoponto →</span>
					</Link>
				</div>
			</section>
		</main>
	)
}

function obterEndereco(ponto) {
	return [
		[ponto.logradouro, ponto.numero].filter(Boolean).join(', '),
		ponto.bairro,
		[ponto.cidade, ponto.uf].filter(Boolean).join(' / '),
		ponto.cep && `CEP ${ponto.cep}`,
	].filter(Boolean).join(' · ')
}

function RecenterMap({ ponto, minhaLocalizacao }) {
	const map = useMap()

	useEffect(() => {
		if (minhaLocalizacao) {
			map.flyTo(minhaLocalizacao, 14, { duration: 0.8 })
		} else if (ponto?.latitude != null && ponto?.longitude != null) {
			map.flyTo([Number(ponto.latitude), Number(ponto.longitude)], 14, { duration: 0.8 })
		}
	}, [map, ponto, minhaLocalizacao])

	return null
}

function InteractiveMap({ pontos, selecionado, minhaLocalizacao, aoSelecionar }) {
	const primeiroComCoordenadas = pontos.find((ponto) => ponto.latitude != null && ponto.longitude != null)
	const centro = minhaLocalizacao
		? minhaLocalizacao
		: selecionado?.latitude != null && selecionado?.longitude != null
		? [Number(selecionado.latitude), Number(selecionado.longitude)]
		: primeiroComCoordenadas
			? [Number(primeiroComCoordenadas.latitude), Number(primeiroComCoordenadas.longitude)]
			: [-22.9697, -47.0102]

	return (
		<MapContainer center={centro} zoom={13} scrollWheelZoom className={styles.leafletMap}>
			<TileLayer
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>
			<RecenterMap ponto={selecionado} minhaLocalizacao={minhaLocalizacao} />
			{minhaLocalizacao && (
				<CircleMarker
					center={minhaLocalizacao}
					radius={9}
					pathOptions={{ color: '#ffffff', fillColor: '#0066cc', fillOpacity: 1, weight: 3 }}
				>
					<Popup>Sua localização</Popup>
				</CircleMarker>
			)}
			{pontos.map((ponto) => {
				if (ponto.latitude == null || ponto.longitude == null) return null
				const ativo = ponto.id_ecoponto === selecionado?.id_ecoponto
				return (
					<CircleMarker
						key={ponto.id_ecoponto}
						center={[Number(ponto.latitude), Number(ponto.longitude)]}
						radius={ativo ? 11 : 8}
						pathOptions={{
							color: '#ffffff',
							fillColor: ativo ? '#004629' : '#006c49',
							fillOpacity: 1,
							weight: 3,
						}}
						eventHandlers={{ click: () => aoSelecionar(ponto) }}
					>
						<Popup>
							<strong>{ponto.nome_fantasia || ponto.razao_social}</strong>
							<br />
							{obterEndereco(ponto)}
						</Popup>
					</CircleMarker>
				)
			})}
		</MapContainer>
	)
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
