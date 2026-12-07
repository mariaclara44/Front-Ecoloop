import { useState } from "react";
import { BuscaCep } from "../../components/BuscaCep";
import styles from "./Cadastro.module.css";

export function CadastroEcoponto() {
  const [tipoEntidade, setTipoEntidade] = useState("cooperativa");
  const [materiais, setMateriais] = useState(["Plastico", "Papel", "Vidro", "Metal"]);
  const [endereco, setEndereco] = useState({
    cep: "",
    logradouro: "",
    bairro: "",
    cidade: "",
  });

  const preencherEndereco = (dados) => {
    setEndereco((atual) => ({
      cep: dados.cep,
      logradouro: dados.logradouro || atual.logradouro,
      bairro: dados.bairro || atual.bairro,
      cidade: [dados.cidade, dados.uf].filter(Boolean).join(" - ") || atual.cidade,
    }));
  };

  const atualizarEndereco = (event) => {
    const { name, value } = event.target;
    setEndereco((atual) => ({ ...atual, [name]: value }));
  };

  const alternarMaterial = (material) => {
    setMateriais((atuais) =>
      atuais.includes(material)
        ? atuais.filter((item) => item !== material)
        : [...atuais, material],
    );
  };

  return (
    <div className={styles.pagina}>
      <main className={styles.principal}>
        <section className={styles.banner}>
          <div className={styles.bannerConteudo}>
            <p className={styles.etiqueta}>Rede Ecoloop / Credenciamento</p>
            <h1>Cadastro de Novo Ecoponto &amp;<div className={styles.quebraTitulo} />Parceria com Cooperativas</h1>
            <p>
              Integre sua operação à Rede Ecoloop para ampliar o acesso da população,
              garantir rastreabilidade dos materiais e fortalecer a economia circular.
            </p>
          </div>
          <div className={styles.orbVerde} aria-hidden="true" />
        </section>

        <div className={styles.workspace}>
          <form
            className={styles.formulario}
            onSubmit={(event) => event.preventDefault()}
          >
            <section className={styles.card}>
              <div className={styles.cardCabecalho}>
                <div>
                  <h2>Tipo de entidade</h2>
                  <p>Escolha o perfil que melhor representa o local.</p>
                </div>
                <p className={styles.etapa}>Etapa 1 de 6</p>
              </div>

              <div className={styles.opcoesTipo}>
                {[
                  ["cooperativa", "Cooperativa de Catadores", "Associações autônomas e coletivos credenciados de triagem."],
                  ["municipal", "Ponto Municipal Público", "Ecopontos mantidos por subprefeituras e secretarias de meio ambiente."],
                  ["logistica", "Empresa de Logística Reversa", "Operadores privados com conformidade setorial PNRS e rastreio."],
                  ["comercial", "PEV Comercial / Supermercado", "Postos de entrega voluntária em varejo ou condomínios polo."],
                ].map(([valor, titulo, descricao]) => (
                  <div
                    key={valor}
                    className={`${styles.opcaoTipo} ${tipoEntidade === valor ? styles.opcaoAtiva : ""}`}
                  >
                    <input
                      type="radio"
                      name="tipo-entidade"
                      value={valor}
                      checked={tipoEntidade === valor}
                      onChange={() => setTipoEntidade(valor)}
                      aria-label={titulo}
                    />
                    <div className={styles.opcaoTopo}>
                      <p className={styles.iconeTipo} aria-hidden="true">
                        {valor === "cooperativa" ? "♻" : valor === "municipal" ? "⌂" : valor === "logistica" ? "▰" : "▦"}
                      </p>
                      <div className={styles.radioVisual} />
                    </div>
                    <strong>{titulo}</strong>
                    <small>{descricao}</small>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.card}>
              <div className={styles.cardCabecalho}>
                <div>
                  <h2>Dados da Organização &amp; Responsável</h2>
                  <p>Informações cadastrais e canal principal de atendimento.</p>
                </div>
                <p className={styles.etapa}>Etapa 2 de 6</p>
              </div>

              <div className={styles.gradeCampos}>
                <div className={styles.campo}>
                  <p id="rotulo-razao-social">Razão Social / Nome do Ecoponto</p>
                  <input name="razao-social" aria-labelledby="rotulo-razao-social" defaultValue="Cooperativa Viver Verde Pinheiros" />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-cnpj">CNPJ ou Inscrição Municipal</p>
                  <input name="cnpj" aria-labelledby="rotulo-cnpj" placeholder="00.000.000/0000-00" />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-whatsapp">WhatsApp de Atendimento da Triagem</p>
                  <input name="whatsapp" aria-labelledby="rotulo-whatsapp" type="tel" placeholder="+55 (00) 00000-0000" />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-gestor">Nome do Gestor Operacional</p>
                  <input name="gestor" aria-labelledby="rotulo-gestor" placeholder="Nome completo" />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-email">E-mail Corporativo ESG</p>
                  <input name="email" aria-labelledby="rotulo-email" type="email" placeholder="contato@cooperativa.com.br" />
                </div>
              </div>
            </section>

            <section className={styles.card}>
              <div className={styles.cardCabecalho}>
                <div>
                  <h2>Localização com Busca CEP</h2>
                  <p>Informe o endereço completo da central ou unidade.</p>
                </div>
              </div>

              <div className={styles.gradeCampos}>
                <div className={`${styles.campo} ${styles.campoCep}`}>
                  <p id="rotulo-cep">CEP da Central</p>
                  <BuscaCep
                    value={endereco.cep}
                    onChange={(cep) => setEndereco((atual) => ({ ...atual, cep }))}
                    onAddressFound={preencherEndereco}
                    labelId="rotulo-cep"
                    containerClassName={styles.cep}
                    errorClassName={styles.cepErro}
                  />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-logradouro">Logradouro (Rua / Avenida)</p>
                  <input name="logradouro" aria-labelledby="rotulo-logradouro" autoComplete="address-line1" placeholder="Nome da rua" value={endereco.logradouro} onChange={atualizarEndereco} />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-numero">Número</p>
                  <input name="numero" aria-labelledby="rotulo-numero" placeholder="Nº" />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-bairro">Bairro</p>
                  <input name="bairro" aria-labelledby="rotulo-bairro" autoComplete="address-level3" placeholder="Bairro" value={endereco.bairro} onChange={atualizarEndereco} />
                </div>
                <div className={styles.campo}>
                  <p id="rotulo-cidade">Cidade / UF</p>
                  <input name="cidade" aria-labelledby="rotulo-cidade" autoComplete="address-level2" placeholder="Cidade - UF" value={endereco.cidade} onChange={atualizarEndereco} />
                </div>
                <div className={`${styles.campo} ${styles.campoInteiro}`}>
                  <p id="rotulo-referencia">Ponto de Referência / Portão de Entrada de Caminhões</p>
                  <input name="referencia" aria-labelledby="rotulo-referencia" placeholder="Ex.: ao lado do mercado" />
                </div>
              </div>
            </section>

            <section className={styles.card}>
              <div className={styles.cardCabecalho}>
                <div>
                  <h2>Materiais Aceitos</h2>
                  <p>Selecione todas as categorias recebidas pela unidade.</p>
                </div>
                <button
                  type="button"
                  className={styles.limpar}
                  onClick={() => setMateriais([])}
                >
                  Limpar seleção
                </button>
              </div>

              <div className={styles.materiais}>
                {[
                  ["Plastico", "Plásticos"],
                  ["Papel", "Papel"],
                  ["Vidro", "Vidro"],
                  ["Metal", "Metais"],
                  ["Eletronicos", "Eletrônicos"],
                  ["Organicos", "Orgânicos"],
                ].map(([valor, titulo]) => (
                  <div key={valor} className={`${styles.material} ${materiais.includes(valor) ? styles.materialAtivo : ""}`}>
                    <input
                      type="checkbox"
                      checked={materiais.includes(valor)}
                      onChange={() => alternarMaterial(valor)}
                      aria-label={titulo}
                    />
                    <p aria-hidden="true">{valor === "Eletronicos" ? "⌁" : valor === "Organicos" ? "♧" : "♻"}</p>
                    <strong>{titulo}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.card}>
              <h2>Regras de Acesso &amp; Modais Permitidos</h2>
              <div className={styles.modais}>
                {["Entregadores individuais", "Veículos de carga", "Coleta agendada"].map((titulo, indice) => (
                  <div key={titulo} className={styles.modal}>
                    <p aria-hidden="true">{indice === 0 ? "♟" : indice === 1 ? "▰" : "⌁"}</p>
                    <strong>{titulo}</strong>
                    <input type="checkbox" defaultChecked={indice < 2} aria-label={titulo} />
                  </div>
                ))}
              </div>
              <div className={styles.horarios}>
                <div>
                  <p>Segunda a Sexta</p>
                  <input aria-label="Horário de segunda a sexta" defaultValue="08:00 às 17:30" />
                </div>
                <div>
                  <p>Sábados</p>
                  <input aria-label="Horário de sábado" defaultValue="08:00 às 13:00" />
                </div>
                <div>
                  <p>Domingos &amp; Feriados</p>
                  <input aria-label="Horário de domingos e feriados" defaultValue="Fechado" />
                </div>
              </div>
            </section>

            <section className={styles.card}>
              <div className={styles.cardCabecalho}>
                <div>
                  <h2>Evidências Visuais &amp; Licenças</h2>
                  <p>Carregue fotos da fachada, balança rodoviária/plataforma e licença Cadesp ou alvará.</p>
                </div>
              </div>
              <div className={styles.upload}>
                <input type="file" multiple accept="image/*,.pdf" aria-label="Selecionar fotos e licenças para enviar" />
                <p className={styles.uploadIcone} aria-hidden="true">⇧</p>
                <strong>Arraste arquivos aqui ou clique para selecionar</strong>
                <small>PNG, JPG ou PDF • Máximo de 10 arquivos • até 10 MB cada</small>
                <div className={styles.uploadTags}>
                  <b>Fachada / Entrada visível</b>
                  <b>Licença ambiental / Alvará</b>
                </div>
              </div>
            </section>

            <div className={styles.acoes}>
              <button type="button" className={styles.cancelar}>Cancelar cadastro</button>
              <button type="submit" className={styles.cadastrar}>Cadastrar ecoponto</button>
            </div>
          </form>

          <aside className={styles.lateral}>
            <section className={styles.preview}>
              <div className={styles.previewTopo}>
                <h2>Prévia da publicação</h2>
                <p>Atualização em tempo real</p>
              </div>
              <div className={styles.previewCard}>
                <div className={styles.previewImagem}>
                  <p aria-hidden="true">♻</p>
                  <b>Cooperativa</b>
                </div>
                <div className={styles.previewCorpo}>
                  <p className={styles.status}>● Disponível para entrega</p>
                  <h3>Cooperativa Viver Verde Pinheiros</h3>
                  <p>Rua dos Pinheiros, 585 - Pinheiros, São Paulo - SP</p>
                  <div className={styles.previewMateriais}>
                    {materiais.slice(0, 5).map((material) => (
                      <b key={material}>{material}</b>
                    ))}
                  </div>
                  <button type="button">Ver detalhes</button>
                </div>
              </div>
            </section>

            <section className={styles.vantagens}>
              <p className={styles.etiquetaEscura}>Benefícios da rede</p>
              <h2>Por que integrar sua unidade à Ecoloop?</h2>
              <ul>
                <li><b>01</b><div><strong>Mais visibilidade</strong><small>Alcance moradores da região em tempo real.</small></div></li>
                <li><b>02</b><div><strong>Dados consolidados</strong><small>Acompanhe volumes e resultados de coleta.</small></div></li>
                <li><b>03</b><div><strong>Rede colaborativa</strong><small>Conecte-se a cooperativas e parceiros locais.</small></div></li>
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}