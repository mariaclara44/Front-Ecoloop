import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { apiGet } from '../../services/api'
import styles from './Ecoponto.module.css'

const CIDADE_INICIAL = 'Valinhos'
const CENTRO_INICIAL = [-22.9707, -46.9952]

function formatarEcoponto(ecoponto) {
	const endereco = [
		[ecoponto.logradouro, ecoponto.numero].filter(Boolean).join(', '),
		ecoponto.bairro,
		[ecoponto.cidade, ecoponto.uf].filter(Boolean).join(' / '),
		ecoponto.cep && `CEP ${ecoponto.cep}`,
	].filter(Boolean).join(' · ')
	const latitude = ecoponto.latitude == null ? null : Number(ecoponto.latitude)
	const longitude = ecoponto.longitude == null ? null : Number(ecoponto.longitude)
	const materiais = (ecoponto.ecoponto_categoria || [])
		.map(({ categoria_material: categoria }) => categoria)
		.filter((categoria) => categoria?.slug && categoria?.nome)

	return {
		id: ecoponto.id_ecoponto,
		nome: ecoponto.nome_fantasia || 'Ponto de coleta',
		tipo: ecoponto.tipo_entidade || 'Ponto de coleta',
		endereco,
		materiais,
		horario: ecoponto.horario_funcionamento || 'Horário não informado',
		coordenadas: Number.isFinite(latitude) && Number.isFinite(longitude)
			? [latitude, longitude]
			: null,
	}
}

function materialCorresponde(slug, filtro) {
	if (!filtro) return false

	const aliases = {
		eletronicos: 'eletronicos-e-ti',
		oleo: 'oleo-vegetal-usado',
		pilhas: 'baterias-e-pilhas',
		papel: 'papeis-e-plasticos',
		plasticos: 'papeis-e-plasticos',
		vidro: 'vidros-e-garrafas',
	}

	return slug === filtro || slug === aliases[filtro] || slug.includes(filtro)
}

function distanciaEmKm(origem, destino) {
	const radianos = (graus) => (graus * Math.PI) / 180
	const [lat1, lon1] = origem.map(radianos)
	const [lat2, lon2] = destino.map(radianos)
	const deltaLat = lat2 - lat1
	const deltaLon = lon2 - lon1
	const a =
		Math.sin(deltaLat / 2) ** 2 +
		Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2

	return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function CentralizarMapa({ centro }) {
	const mapa = useMap()

	useEffect(() => {
		mapa.flyTo(centro, mapa.getZoom(), { duration: 0.6 })
	}, [centro, mapa])

	return null
}

function ControlesMapa() {
	const mapa = useMap()

	return (
		<div className={styles.controlesMapa}>
			<button type="button" aria-label="Aumentar zoom do mapa" onClick={() => mapa.zoomIn()}>+</button>
			<button type="button" aria-label="Diminuir zoom do mapa" onClick={() => mapa.zoomOut()}>−</button>
		</div>
	)
}

export function Ecoponto() {
	const [searchParams] = useSearchParams()
	const [busca, setBusca] = useState('')
	const materialInicial = searchParams.get('material') || ''
	const [material, setMaterial] = useState(materialInicial)
	const [raio, setRaio] = useState('10')
	const [pontoSelecionado, setPontoSelecionado] = useState(1)
	const [centro, setCentro] = useState(CENTRO_INICIAL)
	const [erroLocalizacao, setErroLocalizacao] = useState('')
	const [pontos, setPontos] = useState([])
	const [carregando, setCarregando] = useState(true)
	const [erroApi, setErroApi] = useState('')

	useEffect(() => {
		let ativo = true

		apiGet(`/api/ecopontos?cidade=${encodeURIComponent(CIDADE_INICIAL)}`)
			.then((dados) => {
				if (!Array.isArray(dados)) {
					throw new Error('A resposta da API de ecopontos está em um formato inesperado.')
				}

				if (!ativo) return

				const pontosCarregados = dados.map(formatarEcoponto)
				const primeiroGeolocalizado = pontosCarregados.find((ponto) => ponto.coordenadas)
				setPontos(pontosCarregados)
				setPontoSelecionado(pontosCarregados[0]?.id)
				if (primeiroGeolocalizado) setCentro(primeiroGeolocalizado.coordenadas)
				setErroApi('')
			})
			.catch((erro) => {
				if (ativo) setErroApi(erro.message || 'Não foi possível carregar os ecopontos.')
			})
			.finally(() => {
				if (ativo) setCarregando(false)
			})

		return () => { ativo = false }
	}, [])

	const materiaisDisponiveis = Array.from(new Map(
		pontos.flatMap((ponto) => ponto.materiais)
			.map((categoria) => [categoria.slug, categoria]),
	).values())

	const resultados = pontos.filter((ponto) => {
		const correspondeBusca = `${ponto.nome} ${ponto.tipo} ${ponto.endereco} ${ponto.materiais.map(({ nome }) => nome).join(' ')}`
			.toLowerCase()
			.includes(busca.trim().toLowerCase())
		const correspondeMaterial = !material || ponto.materiais.some(({ slug }) => materialCorresponde(slug, material))
		const distancia = ponto.coordenadas ? distanciaEmKm(centro, ponto.coordenadas) : null
		const correspondeRaio = raio === 'todos' || (distancia != null && distancia <= Number(raio))

		return correspondeBusca && correspondeMaterial && correspondeRaio
	})

	const pontoAtivo = resultados.find((ponto) => ponto.id === pontoSelecionado) || resultados[0]
	const pontosNoMapa = resultados.filter((ponto) => ponto.coordenadas)

	function localizarUsuario() {
		if (!navigator.geolocation) {
			setErroLocalizacao('Seu navegador não oferece acesso à localização.')
			return
		}

		navigator.geolocation.getCurrentPosition(
			({ coords }) => {
				setCentro([coords.latitude, coords.longitude])
				setErroLocalizacao('')
			},
			() => setErroLocalizacao('Não foi possível obter sua localização. Confira as permissões do navegador.'),
			{ enableHighAccuracy: true, timeout: 10000 },
		)
	}

	return (
		<main className={styles.mapPage}>
			<aside className={styles.suggestionBar}>
				<div className={styles.suggestionContent}>
					<p className={styles.suggestionIcon} aria-hidden="true">♻</p>
					<p><strong>Descarte consciente começa perto de você.</strong> Encontre pontos de coleta e cooperativas na sua região.</p>
				</div>
				<p className={styles.suggestionNote}>Juntos por uma cidade mais circular.</p>
			</aside>

			<section className={styles.searchDeck} aria-label="Busca e filtros de ecopontos">
				<div className={styles.searchRow}>
					<div className={styles.locationField}>
						<p>Localização</p>
						<div className={styles.locationControls}>
							<input
								type="search"
								value={busca}
								onChange={(event) => setBusca(event.target.value)}
								placeholder="Busque por bairro, endereço ou ponto"
								aria-label="Buscar por bairro, endereço ou nome do ponto"
							/>
							<button type="button" className={styles.locationButton} onClick={localizarUsuario}>
								<p aria-hidden="true">⌖</p>
								Minha localização
							</button>
						</div>
					</div>
					<div className={styles.filterSelect}>
						<p>Distância</p>
						<select aria-label="Filtrar por distância" value={raio} onChange={(event) => setRaio(event.target.value)}>
							<option value="5">Até 5 km</option>
							<option value="10">Até 10 km</option>
							<option value="25">Até 25 km</option>
							<option value="todos">Qualquer distância</option>
						</select>
					</div>
					<div className={styles.resultMetric}>
						<p className={styles.metricDot} aria-hidden="true" />
						<p><strong>{carregando ? '…' : resultados.length}</strong> pontos encontrados</p>
					</div>
				</div>

				{erroLocalizacao && <p className={styles.locationError} role="status">{erroLocalizacao}</p>}
				{erroApi && <p className={styles.locationError} role="alert">{erroApi}</p>}

				<div className={styles.filterRow}>
					<p className={styles.filterHeading}>Materiais</p>
					<div className={styles.filterPills}>
						<button
							type="button"
							className={`${styles.filterPill} ${material === '' ? styles.filterPillActive : ''}`}
							aria-pressed={material === ''}
							onClick={() => setMaterial('')}
						>
							Todos
						</button>
						{materiaisDisponiveis.map((item) => (
							<button
								type="button"
								key={item.slug}
								className={`${styles.filterPill} ${materialCorresponde(item.slug, material) ? styles.filterPillActive : ''}`}
								aria-pressed={materialCorresponde(item.slug, material)}
								onClick={() => setMaterial(material === item.slug ? '' : item.slug)}
							>
								{item.nome}
							</button>
						))}
					</div>
				</div>
			</section>

			<section className={styles.workspace} aria-label="Pontos de coleta no mapa">
				<aside className={styles.pointList}>
					<header className={styles.listHeader}>
						<div>
							<h1>Pontos próximos</h1>
							<p>Locais para reciclar e dar um novo destino aos seus materiais.</p>
						</div>
						<p className={styles.listCount}>{carregando ? 'Carregando…' : `${resultados.length} locais`}</p>
					</header>

					<div className={styles.pointCards}>
						{carregando && (
							<div className={styles.emptyState} role="status">
								<p>Carregando pontos registrados…</p>
							</div>
						)}
						{resultados.map((ponto) => {
							const ativo = pontoAtivo?.id === ponto.id
							const distancia = ponto.coordenadas
								? `${distanciaEmKm(centro, ponto.coordenadas).toFixed(1)} km`
								: 'Distância indisponível'
							const rotaUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ponto.endereco || ponto.nome)}`

							return (
								<article
									className={`${styles.pointCard} ${ativo ? styles.pointCardActive : ''}`}
									key={ponto.id}
								>
									<button
										type="button"
										className={styles.pointSelect}
										aria-pressed={ativo}
										onClick={() => setPontoSelecionado(ponto.id)}
									>
										<div className={styles.pointCardTop}>
											<p className={styles.pointIcon} aria-hidden="true">{ponto.tipo.toLowerCase().includes('coop') ? '♻' : '⌂'}</p>
											<p className={styles.pointType}>{ponto.tipo}</p>
										</div>
										<h2>{ponto.nome}</h2>
										<p className={styles.pointAddress}>{ponto.endereco}</p>
										<div className={styles.pointMeta}>
											<p className={styles.openStatus}><i /> Aprovado</p>
											<p>{distancia}</p>
										</div>
										<div className={styles.pointMaterials}>
											{ponto.materiais.slice(0, 3).map((item) => (
												<p className={styles.materialChip} key={item.slug}>{item.nome}</p>
											))}
											{ponto.materiais.length > 3 && <p className={styles.moreMaterials}>+{ponto.materiais.length - 3}</p>}
										</div>
									</button>
									<div className={styles.pointFooter}>
										<p>◷ {ponto.horario}</p>
										<a href={rotaUrl} target="_blank" rel="noreferrer">Traçar rota <b aria-hidden="true">↗</b></a>
									</div>
								</article>
							)
						})}
						{!carregando && !erroApi && resultados.length === 0 && (
							<div className={styles.emptyState}>
								<p aria-hidden="true">⌕</p>
								<h2>Nenhum ponto encontrado</h2>
								<p>Ajuste a busca, a distância ou os filtros de materiais.</p>
							</div>
						)}
					</div>
					<p className={styles.listFootnote}>Exibindo pontos aprovados cadastrados em {CIDADE_INICIAL}.</p>
				</aside>

				<section className={styles.mapPanel} aria-label="Mapa interativo">
					<div className={styles.mapHeader}>
						<div>
							<p className={styles.mapEyebrow}>REDE ECOLOOP</p>
							<h2>Mapa de coleta</h2>
						</div>
						<p className={styles.mapLive}><i /> {erroApi ? 'API indisponível' : 'Mapa interativo'}</p>
					</div>
					<div className={styles.mapCanvas}>
						<MapContainer
							className={styles.leafletMap}
							center={centro}
							zoom={13}
							scrollWheelZoom={false}
						>
							<CentralizarMapa centro={centro} />
							<TileLayer
								attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
								url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
							/>
							{pontosNoMapa.map((ponto) => (
								<CircleMarker
									key={ponto.id}
									center={ponto.coordenadas}
									radius={pontoAtivo?.id === ponto.id ? 11 : 8}
									pathOptions={{
										color: pontoAtivo?.id === ponto.id ? '#004629' : '#ffffff',
										fillColor: pontoAtivo?.id === ponto.id ? '#05603a' : '#5db967',
										fillOpacity: 1,
										weight: 3,
									}}
									eventHandlers={{ click: () => setPontoSelecionado(ponto.id) }}
								>
									<Popup>
										<div className={styles.mapPopup}>
											<strong>{ponto.nome}</strong>
											<p>{ponto.endereco}</p>
										</div>
									</Popup>
								</CircleMarker>
							))}
							<ControlesMapa />
						</MapContainer>
						<div className={styles.mapLegend}>
							<p className={styles.legendDot} aria-hidden="true" />
							<p><strong>{pontosNoMapa.length} pontos no mapa</strong><small>Selecione um marcador para ver o endereço.</small></p>
						</div>
						{pontoAtivo?.coordenadas && (
							<div className={styles.selectedPoint}>
								<p className={styles.selectedIcon} aria-hidden="true">♻</p>
								<div>
									<strong>{pontoAtivo.nome}</strong>
									<p>{pontoAtivo.endereco}</p>
								</div>
								<button
									type="button"
									aria-label={`Centralizar no mapa: ${pontoAtivo.nome}`}
									onClick={() => setCentro(pontoAtivo.coordenadas)}
								>
									↗
								</button>
							</div>
						)}
					</div>
				</section>
			</section>

			<section className={styles.guidance} aria-labelledby="guidance-title">
				<div className={styles.guidanceHeader}>
					<div>
						<p className={styles.mapEyebrow}>DESCARTE RESPONSÁVEL</p>
						<h2 id="guidance-title">Prepare seus materiais</h2>
					</div>
					<p>Pequenos cuidados facilitam a triagem e ajudam a reciclagem.</p>
				</div>
				<div className={styles.guidanceCards}>
					<article className={styles.guidanceCard}>
						<p className={styles.guidanceIcon} aria-hidden="true">◉</p>
						<h3>Armazenamento de óleo</h3>
						<p>Espere esfriar e coe em garrafas PET transparentes com tampa bem vedada. Nunca descarte na rede pública.</p>
						<Link to="/guia">Como descartar <b aria-hidden="true">→</b></Link>
					</article>
					<article className={styles.guidanceCard}>
						<p className={styles.guidanceIcon} aria-hidden="true">▣</p>
						<h3>Eletrônicos e baterias</h3>
						<p>Guarde os itens secos e separados. Apague seus dados pessoais dos aparelhos antes da entrega.</p>
						<Link to="/guia">Ver orientações <b aria-hidden="true">→</b></Link>
					</article>
					<article className={styles.guidanceCard}>
						<p className={styles.guidanceIcon} aria-hidden="true">◇</p>
						<h3>Vidros e embalagens</h3>
						<p>Higienize as embalagens e proteja os cacos em uma caixa identificada para evitar acidentes.</p>
						<Link to="/guia">Dicas de preparo <b aria-hidden="true">→</b></Link>
											</article>
				</div>
			</section>
		</main>
	)
}
