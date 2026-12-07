import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { apiGet } from "../../services/api";
import styles from "./Guia.module.css";

const Icon = ({ name, className = "" }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
    {name}
  </span>
);

// Ajuste aqui os destinos dos botões
const DESTINOS = {
  ecoponto: "/ecoponto",
  rede: "/cadastro",
  auditoria: "/impacto",
};
// Número com DDI e DDD, só dígitos. Ex.: 5511999999999
const WHATSAPP_NUMERO = "";

const CATEGORIAS = [
  { id: "todos", label: "Todos os Materiais", icon: "apps" },
  { id: "plasticos", label: "Plásticos & Polímeros", icon: "view_in_ar" },
  { id: "vidros", label: "Vidros & Cerâmicas", icon: "wine_bar" },
  { id: "papel", label: "Papel & Papelão", icon: "layers" },
  { id: "metais", label: "Metais & Alumínio", icon: "hardware" },
  { id: "especiais", label: "Resíduos Especiais & Perigosos", icon: "warning" },
  { id: "organicos", label: "Orgânicos", icon: "compost" },
];

const MATERIAIS = [
  {
    nome: "Blister de Medicamento", slug: "blister",
    categorias: ["especiais", "plasticos", "metais"],
    icon: "medication", cor: "vermelho",
    selo: { texto: "Logística Reversa Obrigatória", icon: "sync_problem", cor: "vermelho" },
    descricao: "Composto por polímero plástico termomoldado fundido com folha de alumínio, além de resíduos químicos ativos de fármacos.",
    preparo: ["Como Preparar:", "Não tente separar o alumínio do plástico. Entregue a cartela vazia ou vencida intacta exclusivamente em postos com coletores de farmácia credenciada."],
    alerta: ["Mito recorrente:", "Descartar no lixo seco comum contamina lotes de plástico e pode lixiviar toxinas em aterros comuns."],
    acao: "Ver Ecopontos que aceitam",
  },
  {
    nome: "Vidros e Cacos de Frascos", slug: "vidro",
    categorias: ["vidros"],
    icon: "broken_image", cor: "verde",
    selo: { texto: "100% Reciclável Infinito", icon: "recycling", cor: "menta" },
    descricao: "Vidro sodocálcico de potes e garrafas pode ser fundido eternamente sem perda molecular de pureza mecânica.",
    preparo: ["Atenção Crítica:", "Embale vidros quebrados dentro de garrafas PET cortadas e vedadas com fita, ou em caixas grossas com aviso escrito: \"CUIDADO: VIDRO\" para não ferir os coletores."],
    alerta: ["Espelhos e Pirex:", "Não se misturam com vidros comuns! Possuem temperatura de fusão diferente e devem ir para descarte especial ou rejeito."],
    acao: "Ver Ecopontos que aceitam",
  },
  {
    nome: "Esponja Sintética de Cozinha", slug: "esponja",
    categorias: ["plasticos", "especiais"],
    icon: "cleaning_services", cor: "vermelho",
    selo: { texto: "Não Reciclável no Lixo Comum", icon: "delete", cor: "lilas" },
    descricao: "Feita de poliuretano com alta carga bacteriana e fibras abrasivas grudadas quimicamente de difícil separação.",
    preparo: ["Como Preparar:", "Secar bem. Junte em lotes de 20+ unidades e envie via programas específicos de recompensa da logística reversa, ou descarte no rejeito sanitário."],
    alerta: ["Mito recorrente:", "Achar que por ser de plástico vai na lixeira seca. Ela não é aceita pelas cooperativas convencionais devido ao custo de processamento."],
    acao: "Ver Postos Especializados",
  },
  {
    nome: "Embalagem Cartonada (Tetra Pak)", slug: "cartonada",
    categorias: ["papel"],
    icon: "package_2", cor: "menta",
    selo: { texto: "100% Reciclável Composto", icon: "recycling", cor: "menta" },
    descricao: "Estrutura multicamada: 75% papel-cartão virgem de alta resistência, 20% polietileno e 5% folha de alumínio.",
    preparo: ["Como Preparar:", "Desdobre as quatro abas laterais, amasse completamente para retirar o ar e enxágue apenas com um fio de água usada. Descarte a tampa plástica junto."],
    alerta: ["Erro frequente:", "Deixar resto de leite líquido. Isso azeda no trajeto, atrai insetos e apodrece o fardo de papel armazenado."],
    acao: "Ver Ecopontos que aceitam",
  },
  {
    nome: "Latas de Aerossol e Spray", slug: "aerossol",
    categorias: ["metais", "especiais"],
    icon: "cloud_download", cor: "azul",
    selo: { texto: "Reciclável com Cuidados", icon: "recycling", cor: "oliva" },
    descricao: "Corpo de alumínio ou folha-de-flandres (aço). Apresenta risco de explosão se prensado com restos de gás propelente.",
    preparo: ["Como Preparar:", "Pressione a válvula em ambiente ventilado até cessar qualquer ruído ou resíduo. Retire a tampa plástica protetora (reciclável à parte). Nunca perfure a lata!"],
    alerta: ["Perigo real:", "Latas ainda pressurizadas podem explodir dentro do maquinário de enfardamento nas esteiras das cooperativas."],
    acao: "Ver Ecopontos que aceitam",
  },
  {
    nome: "Garrafas PET e Frascos PEAD", slug: "pet",
    categorias: ["plasticos"],
    icon: "water_bottle", cor: "verde",
    selo: { texto: "100% Reciclável de Alto Valor", icon: "recycling", cor: "menta" },
    descricao: "Polietileno tereftalato e polietileno de alta densidade. Principal sustento financeiro de cooperativas urbanas brasileiras.",
    preparo: ["Como Preparar:", "Escorra o líquido residual, amasse a garrafa verticalmente para economizar volume de frete e rosqueie a tampa de volta (ela também é reciclada!)."],
    alerta: ["Precisa tirar o rótulo?", "Rótulos termoencolhíveis grossos devem ser destacados, pois contaminam o flake cristal de PET reciclado."],
    acao: "Ver Ecopontos que aceitam",
  },
  {
    nome: "Óleo Vegetal de Fritura", slug: "oleo",
    categorias: ["especiais"],
    icon: "oil_barrel", cor: "azul",
    selo: { texto: "Altíssimo Impacto Hídrico", icon: "water_drop", cor: "vermelho" },
    descricao: "1 litro de óleo usado despejado na pia contamina até 25.000 litros de água potável e entope tubulações públicas.",
    preparo: ["Como Preparar:", "Deixe esfriar completamente na panela. Filtre as impurezas usando uma peneira simples e armazene em garrafa PET bem fechada até acumular volume."],
    alerta: ["Destino nobre:", "É matéria-prima para sabões biodegradáveis artesanais e produção de biocombustíveis industriais."],
    acao: "Ver Pontos de Coleta de Óleo",
  },
  {
    nome: "Resíduos Orgânicos de Cozinha", slug: "organicos",
    categorias: ["organicos"],
    icon: "potted_plant", cor: "verde",
    selo: { texto: "100% Compostável", icon: "compost", cor: "oliva" },
    descricao: "Mais de 50% da massa de resíduos residenciais no Brasil são cascas, sobras vegetais e borra de café aproveitáveis.",
    preparo: ["Como Preparar:", "Separe cascas cruas, filtros de papel e borras em balde vedado com serragem. Evite carnes e gorduras em composteiras domésticas com minhocas."],
    alerta: ["Redução de Metano:", "Orgânicos em aterro geram chorume tóxico e gás metano (CH4), 28x mais danoso ao clima que o CO2."],
    acao: "Pátios de Compostagem Comunitária",
  },
  {
    nome: "Papéis Engordurados & Fitas Adesivas", slug: "rejeitos", acaoTipo: "faq",
    categorias: ["papel", "especiais"],
    icon: "receipt_long", cor: "lilas",
    selo: { texto: "Rejeito Não Reciclável", icon: "cancel", cor: "lilas" },
    descricao: "Guardanapos sujos de óleo, papéis higiênicos, fitas plásticas colantes e caixas de pizza embebidas em queijo derretido.",
    preparo: ["Como Preparar:", "Se a tampa da caixa de pizza estiver limpa e seca, destaque-a e envie para o papel; a base manchada de gordura deve ir para compostagem ou lixo comum/rejeito."],
    alerta: ["Cola e Óleo:", "A cola plástica das fitas não dissolve no hidropulpador de celulose e gruda nos cilindros de secagem industrial."],
    acao: "Guia de Minimização de Rejeitos",
  },
];

// As respostas não aparecem no layout (estão fechadas): são rascunhos para revisar.
const FAQ = [
  ["Preciso lavar as embalagens recicláveis com sabão e bucha antes de descartar?",
   "Não é necessário. Retire os restos de alimento e faça um enxágue rápido, de preferência com água de reúso."],
  ["Por que espelhos, vidros temperados e refratários (Pyrex) não vão na reciclagem de vidro?",
   "Eles têm composição ou tratamento diferente do vidro de embalagem e podem comprometer o lote na fusão."],
  ["O que fazer com pilhas comuns, baterias de lítio e carregadores antigos?",
   "Não jogue no lixo comum. Leve a um ponto de coleta de pilhas e eletrônicos."],
  ["A tampa de garrafa plástica deve ser descartada junta ou separada da garrafa?",
   "Junta: esvazie a garrafa, amasse e rosqueie a tampa de volta."],
  ["Papel amassado e papel picado são reciclados da mesma forma?",
   "O papel amassado costuma ser aceito. O picado tem fibras curtas e é difícil de triar; consulte sua cooperativa."],
];

const BUSCAS = ["Blister de remédio", "Espelho", "Caixa longa vida", "Óleo de cozinha", "Esponja sintética"];
// Termos extras para que as buscas comuns encontrem o card certo
const SINONIMOS = {
  "Blister de Medicamento": "blister de remédio cartela comprimido",
  "Vidros e Cacos de Frascos": "espelho pirex",
  "Embalagem Cartonada (Tetra Pak)": "caixa longa vida leite",
  "Óleo Vegetal de Fritura": "óleo de cozinha",
  "Latas de Aerossol e Spray": "aerosol",
};

const normalizar = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Card({ m, onAcao }) {
  return (
    <article className={styles['card']}>
      <div className={styles['card-topo']}>
        <span className={`${styles['card-icone']} ${styles[m.cor]}`}><Icon name={m.icon} /></span>
        <span className={`${styles.selo} ${styles[m.selo.cor]}`}><Icon name={m.selo.icon} /> {m.selo.texto}</span>
      </div>
      <h3>{m.nome}</h3>
      <p className={styles['descricao']}>{m.descricao}</p>
      <div className={`${styles['dica']} ${styles['cinza']}`}>
        <Icon name="check_circle" />
        <p><strong>{m.preparo[0]}</strong> {m.preparo[1]}</p>
      </div>
      <div className={`${styles['dica']} ${styles['clara']}`}>
        <Icon name="help" />
        <p><strong>{m.alerta[0]}</strong> {m.alerta[1]}</p>
      </div>
      <button className={styles['card-acao']} onClick={() => onAcao(m)}>{m.acao} <Icon name="arrow_forward" /></button>
    </article>
  );
}

export function Guia() {
  const [searchParams] = useSearchParams();
  const categoriaInicial = searchParams.get("categoria");
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState(() =>
    CATEGORIAS.some((item) => item.id === categoriaInicial) ? categoriaInicial : "todos"
  );
  const [aberta, setAberta] = useState(null);
  const [categoriasApi, setCategoriasApi] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let ativo = true;
    apiGet("/api/categorias")
      .then((dados) => {
        if (ativo && Array.isArray(dados)) {
          setCategoriasApi(dados.filter((item) => item.ativo));
        }
      })
      .catch(() => {
        if (ativo) setCategoriasApi([]);
      });

    return () => { ativo = false; };
  }, []);

  const abrirChamado = () => {
    if (!WHATSAPP_NUMERO) {
      alert("Configure WHATSAPP_NUMERO no topo do Guia.jsx");
      return;
    }
    const texto = encodeURIComponent("Olá! Não encontrei meu resíduo no guia de descarte da Ecoloop.");
    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`, "_blank", "noopener");
  };

  const aoClicarCard = (m) => {
    if (m.acaoTipo === "faq") {
      document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(`${DESTINOS.ecoponto}?material=${m.slug}`);
  };

  const termo = normalizar(busca.trim());
  const filtrados = MATERIAIS.filter(
    (m) =>
      (categoria === "todos" || m.categorias.includes(categoria)) &&
      normalizar(`${m.nome} ${m.descricao} ${SINONIMOS[m.nome] ?? ""}`).includes(termo)
  );

  return (
      <main className={styles['guia']}>
        <section className={styles['hero']}>
          <div className={styles['container']}>
            <div className={styles['hero-barra']}>
              <span className={styles['etiqueta']}>● DIRETÓRIO OFICIAL DE TRIAGEM • ATUALIZAÇÃO 2026</span>
              <div>
                <span><Icon name="verified_user" /> Protocolo ABNT NBR 10004</span>
                <span><Icon name="handshake" /> +48 Cooperativas Integradas</span>
              </div>
            </div>
            <div className={styles['hero-conteudo']}>
              <div>
                <h1>Guia Prático: Como Descartar Cada Material Corretamente</h1>
                <p>Evite a contaminação dos recicláveis e proteja a segurança dos trabalhadores das cooperativas. Um único resíduo incorreto pode inviabilizar fardos inteiros de triagem.</p>
              </div>
              <div className={styles['estatistica']}>
                <Icon name="eco" />
                <div><strong>89.4%</strong><span>Taxa de pureza média dos fardos triados</span></div>
              </div>
            </div>
            <div className={styles['busca']}>
              <label>
                <Icon name="search" />
                <input
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  aria-label="Pesquisar material"
                  placeholder="Pesquise um objeto (ex: blister de remédio, espelho quebrado, caixa de leite, fita adesiva, aerosol...)"
                />
              </label>
              <div className={styles['busca-comuns']}>
                <span>Buscas comuns:</span>
                {BUSCAS.map((b) => (
                  <button key={b} onClick={() => { setBusca(b); setCategoria("todos"); }}>{b}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className={styles['filtros']}>
          <div className={styles['container']}>
            {CATEGORIAS.map((c) => (
              <button key={c.id} className={`${styles[c.id] ?? ''} ${categoria === c.id ? styles.ativo : ''}`} onClick={() => setCategoria(c.id)}>
                <Icon name={c.icon} /> {c.label}
                {c.id === "todos" && <span>({MATERIAIS.length})</span>}
              </button>
            ))}
          </div>
        </div>

        <section className={`${styles['container']} ${styles['diretorio']}`}>
          <div className={styles['diretorio-titulo']}>
            <h2>Diretório de Triagem <small>{filtrados.length} itens disponíveis</small></h2>
            <span><Icon name="lightbulb" /> Dica: Higienize embalagens com água de reúso</span>
          </div>
          <div className={styles['grade']}>
            {filtrados.map((m) => <Card key={m.nome} m={m} onAcao={aoClicarCard} />)}
          </div>
          {filtrados.length === 0 && <p className={styles['vazio']}>Nenhum material encontrado.</p>}
        </section>

        {categoriasApi.length > 0 && (
          <section className={`${styles['container']} ${styles['dados-api']}`}>
            <div className={styles['dados-api-heading']}>
              <span className={styles['dados-api-etiqueta']}>DADOS OFICIAIS DA REDE</span>
              <h2>Categorias e impacto por material</h2>
              <p>Pontuação, fator de CO₂ e orientações fornecidas pela API EcoLoop.</p>
            </div>
            <div className={styles['dados-api-grade']}>
              {categoriasApi.map((item) => (
                <article className={styles['dados-api-card']} key={item.id_categoria}>
                  <h3>{item.nome}</h3>
                  <p className={styles['dados-api-descricao']}>{item.descricao_curta}</p>
                  <div className={styles['dados-api-metricas']}>
                    <span>{item.pontos_por_kg} pts/kg</span>
                    <span>CO₂: {item.fator_co2_por_kg} kg/kg</span>
                  </div>
                  {item.guia_descarte?.length > 0 ? (
                    <details className={styles['dados-api-guia']}>
                      <summary>Preparo e segurança</summary>
                      {item.guia_descarte.map((guia) => (
                        <div className={styles['dados-api-instrucao']} key={guia.id_guia}>
                          <h4>{guia.titulo_item}</h4>
                          <p><strong>Como preparar:</strong> {guia.como_preparar}</p>
                          <p><strong>{guia.nivel_cuidado}:</strong> {guia.o_que_nao_fazer}</p>
                        </div>
                      ))}
                    </details>
                  ) : (
                    <p className={styles['dados-api-sem-guia']}>Sem instruções detalhadas cadastradas.</p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        <section className={styles['catadores']}>
          <div className={styles['container']}>
            <div className={styles['foto-area']}>
              {/* Coloque a foto em public/catadora.jpg */}
              <figure style={{ backgroundImage: "linear-gradient(transparent 45%, rgba(0,35,20,.9)), url(/catadora.jpg)" }}>
                <figcaption>
                  <span className={styles['etiqueta']}>Linha de Frente ESG</span>
                  <blockquote>"Nosso trabalho não é mexer em lixo, é resgatar valor e preservar o futuro do planeta."</blockquote>
                  <small>Dona Lindalva • Cooperativa Coopercicla</small>
                </figcaption>
              </figure>
              <div className={styles['zero']}>
                <Icon name="medical_services" />
                <div><strong>Zero Acidentes</strong><span>Vidro protegido e seringas fora do reciclável salvam vidas diariamente.</span></div>
              </div>
            </div>
            <div>
              <span className={`${styles['etiqueta']} ${styles['menta']}`}><Icon name="favorite" /> RESPONSABILIDADE SOCIAL COMPARTILHADA</span>
              <h2>Respeito aos Catadores: O impacto humano da sua triagem doméstica</h2>
              <p>Mais de 90% de todo o material efetivamente reciclado no Brasil passa pelas mãos de mais de 800 mil catadores de materiais reutilizáveis e recicláveis. Quando você descarta uma embalagem suja com fezes de animais, seringas desprotegidas ou cacos soltos, o risco ocupacional é imediato.</p>
              <div className={styles['beneficios']}>
                <div>
                  <h3><Icon name="soap" /> Salubridade</h3>
                  <p>Enxaguar a lata de molho ou a caixa de iogurte impede que fungos e bactérias proliferem durante o armazenamento na cooperativa.</p>
                </div>
                <div>
                  <h3><Icon name="payments" /> Renda Justa</h3>
                  <p>Fardos limpos e sem rejeitos misturados são vendidos à indústria por valores até 40% maiores por tonelada métrica.</p>
                </div>
              </div>
              <div className={styles['botoes']}>
                <button className={styles['btn-primario']} onClick={() => navigate(DESTINOS.rede)}><Icon name="groups" /> Conheça a Rede de Cooperativas</button>
                <button className={styles['btn-branco']} onClick={() => navigate(DESTINOS.auditoria)}>Auditoria de Créditos de Logística <Icon name="chevron_right" /></button>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={styles['faq']}>
          <span className={styles['etiqueta']}>CENTRAL DE DÚVIDAS RECORRENTES</span>
          <h2>Perguntas Frequentes da Comunidade</h2>
          <p>As respostas técnicas que eliminam qualquer incerteza na hora de separar os seus resíduos domésticos.</p>
          {FAQ.map(([pergunta, resposta], i) => (
            <div className={styles['faq-item']} key={pergunta}>
              <button aria-expanded={aberta === i} onClick={() => setAberta(aberta === i ? null : i)}>
                {pergunta} <Icon name={aberta === i ? "expand_less" : "expand_more"} />
              </button>
              {aberta === i && <p>{resposta}</p>}
            </div>
          ))}
          <div className={styles['chamado']}>
            <Icon name="support_agent" />
            <div><strong>Não encontrou o seu resíduo no catálogo?</strong><span>Consulte os fiscais de triagem via canal direto no WhatsApp comunitário.</span></div>
            <button className={styles['btn-primario']} onClick={abrirChamado}>Abrir Chamado de Dúvida</button>
          </div>
        </section>
      </main>
  );
}