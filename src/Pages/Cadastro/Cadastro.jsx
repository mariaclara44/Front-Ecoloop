import styles from "./Cadastro.module.css";

export function CadastroEcoponto() {
  return (
    <div className={styles["pagina-cadastro"]}>
      <main className={styles["conteudo-principal"]}>
        <section className={styles["secao-titulo"]}>
          <p className={styles["etiqueta-pagina"]}>REDE ECOLOOP / CADASTRO</p>
          <h1>Cadastre um ponto de coleta</h1>
          <p>Adicione um ecoponto ou uma cooperativa à rede de coleta da sua região.</p>
        </section>

        <form className={styles["formulario-cadastro"]}>
          <div className={styles["card-formulario"]}>
            <div className={styles["cabecalho-formulario"]}>
              <span className={styles["icone-formulario"]} aria-hidden="true">♻</span>
              <div>
                <h2>Dados gerais</h2>
                <p>Informe o nome e o endereço do local de recebimento.</p>
              </div>
            </div>

            <div className={styles["campos-formulario"]}>
              <div className={styles.campo}>
                <label htmlFor="nome-ponto">Nome do ecoponto ou cooperativa</label>
                <input id="nome-ponto" name="nome" type="text" placeholder="Ex.: Cooperativa Recicla Bem" required />
              </div>

              <div className={styles.campo}>
                <label htmlFor="endereco-ponto">Endereço completo</label>
                <input id="endereco-ponto" name="endereco" type="text" placeholder="Rua, número, bairro e cidade" required />
              </div>
            </div>

            <div className={styles["acoes-formulario"]}>
              <p>Os campos marcados são obrigatórios.</p>
              <button type="submit" className={styles["btn-salvar"]}>
                Cadastrar ponto <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}