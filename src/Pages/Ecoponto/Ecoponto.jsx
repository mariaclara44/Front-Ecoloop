import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import styles from './Ecoponto.module.css'

const MATERIAIS = [
	{ value: 'eletronicos', label: 'Eletrônicos' },
	{ value: 'pilhas', label: 'Pilhas e baterias' },
	{ value: 'plasticos', label: 'Plásticos' },
	{ value: 'papel', label: 'Papel e papelão' },
	{ value: 'vidro', label: 'Vidro' },
	{ value: 'oleo', label: 'Óleo de cozinha' },
]

const pontos = [
	{
		nome: 'EcoLoop Centro',
		endereco: 'Rua Líbero Badaró, 425 - Centro',
		materiais: ['Eletrônicos', 'Pilhas e baterias', 'Plásticos'],
		horario: 'Seg a sex, 08h às 17h',
	},
	{
		nome: 'Cooperativa Verde Vivo',
		endereco: 'Av. Paulista, 1200 - Bela Vista',
		materiais: ['Papel e papelão', 'Plásticos', 'Vidro'],
		horario: 'Seg a sáb, 09h às 18h',
	},
	{
		nome: 'Estação de Reuso Pinheiros',
		endereco: 'Rua dos Pinheiros, 640 - Pinheiros',
		materiais: ['Eletrônicos', 'Óleo de cozinha', 'Pilhas e baterias'],
		horario: 'Seg a sex, 08h às 16h',
	},
]

export function Ecoponto() {
	const [searchParams] = useSearchParams()
	const [busca, setBusca] = useState('')
	const [material, setMaterial] = useState(searchParams.get('material') || '')
	const materialSelecionado = MATERIAIS.find((item) => item.value === material)?.label

	const resultados = pontos.filter((ponto) => {
		const correspondeBusca = `${ponto.nome} ${ponto.endereco}`
			.toLowerCase()
			.includes(busca.trim().toLowerCase())
		const correspondeMaterial = !materialSelecionado || ponto.materiais.includes(materialSelecionado)
		return correspondeBusca && correspondeMaterial
	})

	return (
		<main className={styles.pagina}>
			<header className={styles.introducao}>
				<p className={styles.selo}>REDE DE COLETA ECOLOOP</p>
				<h1>Encontre um ecoponto</h1>
				<p>Busque locais de descarte e confira quais materiais cada ponto recebe.</p>
			</header>

			<section className={styles.busca} aria-label="Filtros de ecopontos">
				<label>
					Local ou nome do ponto
					<input
						type="search"
						value={busca}
						onChange={(event) => setBusca(event.target.value)}
						placeholder="Ex.: Centro ou Pinheiros"
					/>
				</label>
				<label>
					Material
					<select value={material} onChange={(event) => setMaterial(event.target.value)}>
						<option value="">Todos os materiais</option>
						{MATERIAIS.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
					</select>
				</label>
				<p className={styles.contagem} aria-live="polite">{resultados.length} pontos encontrados</p>
			</section>

			<section className={styles.lista} aria-label="Pontos de coleta">
				{resultados.map((ponto) => (
					<article className={styles.ponto} key={ponto.nome}>
						<div className={styles.pontoCabecalho}>
							<span className={styles.icone} aria-hidden="true">♻</span>
							<div>
								<h2>{ponto.nome}</h2>
								<p>{ponto.endereco}</p>
							</div>
						</div>
						<p className={styles.horario}>{ponto.horario}</p>
						<div className={styles.materiais}>
							{ponto.materiais.map((item) => <span key={item}>{item}</span>)}
						</div>
					</article>
				))}
				{resultados.length === 0 && (
					<p className={styles.vazio}>Nenhum ecoponto corresponde aos filtros selecionados.</p>
				)}
			</section>
		</main>
	)
}
