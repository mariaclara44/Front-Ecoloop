import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet, apiPost } from '../../services/api';
import styles from './RegistrarDescarte.module.css';

export function RegistrarDescarte() {
    const [categorias, setCategorias] = useState([]);
    const [ecopontos, setEcopontos] = useState([]);
    const [categoriaId, setCategoriaId] = useState('');
    const [ecopontoId, setEcopontoId] = useState('');
    const [peso, setPeso] = useState('');
    const [data, setData] = useState(() => new Date().toISOString().slice(0, 10));
    const [observacoes, setObservacoes] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [apiAutenticada, setApiAutenticada] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    useEffect(() => {
        let ativo = true;

        async function carregarDados() {
            setCarregando(true);
            setErro('');

            try {
                const [categoriasResposta, ecopontosResposta] = await Promise.all([
                    apiGet('/api/categorias'),
                    apiGet('/api/ecopontos?cidade=Valinhos'),
                ]);

                if (!ativo) return;
                setCategorias(
                    Array.isArray(categoriasResposta)
                        ? categoriasResposta.filter((item) => item.ativo)
                        : [],
                );
                setEcopontos(Array.isArray(ecopontosResposta) ? ecopontosResposta : []);
                setApiAutenticada(true);
            } catch (falha) {
                if (ativo) {
                    setApiAutenticada(false);
                    setErro(falha.message || 'Não foi possível carregar os dados do descarte.');
                }
            } finally {
                if (ativo) setCarregando(false);
            }
        }

        carregarDados();
        return () => {
            ativo = false;
        };
    }, []);

    const categoriaSelecionada = categorias.find(
        (item) => String(item.id_categoria) === categoriaId,
    );

    const ecopontosFiltrados = useMemo(() => {
        if (!categoriaId) return ecopontos;

        return ecopontos.filter((ecoponto) =>
            (ecoponto.ecoponto_categoria || []).some(
                ({ categoria_material: categoria }) =>
                    String(categoria?.id_categoria) === categoriaId,
            ),
        );
    }, [categoriaId, ecopontos]);

    const pontosEstimados =
        Number(peso) && categoriaSelecionada?.pontos_por_kg
            ? Math.round(Number(peso) * Number(categoriaSelecionada.pontos_por_kg))
            : 0;

    function selecionarCategoria(event) {
        setCategoriaId(event.target.value);
        setEcopontoId('');
        setSucesso('');
        setErro('');
    }

    async function registrarDescarte(event) {
        event.preventDefault();
        setErro('');
        setSucesso('');

        if (!categoriaId || !ecopontoId || !peso) {
            setErro('Selecione o material, o ponto de coleta e informe o peso.');
            return;
        }

        setEnviando(true);
        try {
            await apiPost('/api/descartes', {
                id_ecoponto: ecopontoId,
                id_categoria: Number(categoriaId),
                peso_kg: Number(peso),
                data_descarte: data,
                observacoes: observacoes.trim(),
            });
            setApiAutenticada(true);
            setSucesso('Descarte registrado com sucesso.');
            setPeso('');
            setObservacoes('');
        } catch (falha) {
            setApiAutenticada(false);
            setErro(falha.message || 'Não foi possível registrar o descarte.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className={styles.page}>
            <section className={styles.layout}>
                <header className={styles.header}>
                    <div>
                        <p className={styles.eyebrow}>MEU IMPACTO · NOVO REGISTRO</p>
                        <h1>Registrar descarte</h1>
                        <p>
                            Informe o material entregue e o ponto de coleta para atualizar seu
                            impacto.
                        </p>
                    </div>
                    <div className={styles.headerActions}>
                        <span
                            className={apiAutenticada ? styles.apiAtiva : styles.apiInativa}
                            role="status">
                            <i aria-hidden="true" />
                            {carregando
                                ? 'Validando API...'
                                : apiAutenticada
                                  ? 'API conectada'
                                  : 'API não conectada'}
                        </span>
                        <Link className={styles.voltar} to="/impacto">
                            ← Voltar ao impacto
                        </Link>
                    </div>
                </header>

                <form className={styles.form} onSubmit={registrarDescarte}>
                    <div className={styles.fields}>
                        <label>
                            <span>
                                Material <b>*</b>
                            </span>
                            <select
                                value={categoriaId}
                                onChange={selecionarCategoria}
                                disabled={carregando}>
                                <option value="">Selecione um material</option>
                                {categorias.map((categoria) => (
                                    <option
                                        value={categoria.id_categoria}
                                        key={categoria.id_categoria}>
                                        {categoria.nome}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            <span>
                                Ponto de coleta <b>*</b>
                            </span>
                            <select
                                value={ecopontoId}
                                onChange={(event) => setEcopontoId(event.target.value)}
                                disabled={carregando || !categoriaId}>
                                <option value="">
                                    {!categoriaId
                                        ? 'Selecione primeiro o material'
                                        : 'Selecione um ponto'}
                                </option>
                                {ecopontosFiltrados.map((ecoponto) => (
                                    <option value={ecoponto.id_ecoponto} key={ecoponto.id_ecoponto}>
                                        {ecoponto.nome_fantasia || ecoponto.razao_social}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            <span>
                                Peso aproximado <b>*</b>
                            </span>
                            <div className={styles.pesoInput}>
                                <input
                                    type="number"
                                    min="0.1"
                                    step="0.1"
                                    value={peso}
                                    onChange={(event) => setPeso(event.target.value)}
                                    placeholder="Ex.: 2.5"
                                />
                                <span>kg</span>
                            </div>
                        </label>

                        <label>
                            <span>Data do descarte</span>
                            <input
                                type="date"
                                value={data}
                                onChange={(event) => setData(event.target.value)}
                            />
                        </label>

                        <label className={styles.observacoes}>
                            <span>Observações</span>
                            <textarea
                                rows="4"
                                value={observacoes}
                                onChange={(event) => setObservacoes(event.target.value)}
                                placeholder="Quantidade, embalagem ou informações úteis"
                            />
                        </label>
                    </div>

                    <aside className={styles.resumo}>
                        <span className={styles.resumoLabel}>ESTIMATIVA</span>
                        <strong>{pontosEstimados}</strong>
                        <p>pontos ecológicos</p>
                        {categoriaSelecionada && (
                            <small>{categoriaSelecionada.pontos_por_kg} pontos por kg</small>
                        )}
                    </aside>

                    {erro && (
                        <p className={styles.erro} role="alert">
                            {erro}
                        </p>
                    )}
                    {sucesso && (
                        <p className={styles.sucesso} role="status">
                            {sucesso}
                        </p>
                    )}

                    <div className={styles.actions}>
                        <button type="submit" disabled={carregando || enviando}>
                            {enviando ? 'Registrando...' : 'Registrar descarte'}
                        </button>
                    </div>
                </form>
            </section>
        </main>
    );
}
