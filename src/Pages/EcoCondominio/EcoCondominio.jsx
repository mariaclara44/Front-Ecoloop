import { useState } from 'react'
import styles from './EcoCondominio.module.css'

const MATERIAIS = [
  'Papel e papelão',
  'Plásticos',
  'Vidro',
  'Metais',
  'Eletrônicos',
  'Pilhas e baterias',
  'Óleo de cozinha',
  'Orgânicos',
]

function EcoCondominio() {
  const [materiais, setMateriais] = useState([])
  const [validado, setValidado] = useState(false)

  function alternarMaterial(material) {
    setMateriais((selecionados) => selecionados.includes(material)
      ? selecionados.filter((item) => item !== material)
      : [...selecionados, material])
    setValidado(false)
  }

  function prepararSolicitacao(event) {
    event.preventDefault()
    setValidado(true)
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>REDE ECOLOOP · CONDOMÍNIOS</p>
          <h1>Leve a coleta seletiva para o seu condomínio</h1>
          <p>Conte sobre o local e a rotina de descarte. A equipe EcoLoop poderá avaliar a estrutura necessária para a sua comunidade.</p>
          <div className={styles.steps} aria-label="Etapas da solicitação">
            <span><b>1</b> Dados do local</span>
            <span><b>2</b> Materiais</span>
            <span><b>3</b> Contato</span>
          </div>
        </header>

        <form className={styles.form} onSubmit={prepararSolicitacao} onChange={() => setValidado(false)}>
          <section className={styles.formSection}>
            <div className={styles.sectionTitle}>
              <span>01</span>
              <div>
                <h2>Sobre o condomínio</h2>
                <p>Identifique o local e o volume aproximado de moradores.</p>
              </div>
            </div>
            <div className={styles.fields}>
              <label className={styles.field}>
                <span>Nome do condomínio <b>*</b></span>
                <input name="condominio" autoComplete="organization" placeholder="Ex.: Residencial Parque Verde" required />
              </label>
              <label className={styles.field}>
                <span>Quantidade de unidades <b>*</b></span>
                <input name="unidades" type="number" min="1" inputMode="numeric" placeholder="Ex.: 120" required />
              </label>
              <label className={`${styles.field} ${styles.fieldWide}`}>
                <span>Endereço <b>*</b></span>
                <input name="endereco" autoComplete="street-address" placeholder="Rua, número e complemento" required />
              </label>
              <label className={styles.field}>
                <span>Bairro <b>*</b></span>
                <input name="bairro" autoComplete="address-level3" placeholder="Bairro" required />
              </label>
              <label className={styles.field}>
                <span>Cidade e estado <b>*</b></span>
                <input name="cidade" autoComplete="address-level2" placeholder="Ex.: Valinhos, SP" required />
              </label>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionTitle}>
              <span>02</span>
              <div>
                <h2>Materiais e coleta</h2>
                <p>Selecione os materiais que a comunidade pretende separar.</p>
              </div>
            </div>
            <fieldset className={styles.materials}>
              <legend>Materiais de interesse</legend>
              {MATERIAIS.map((material) => (
                <label className={styles.materialOption} key={material}>
                  <input
                    type="checkbox"
                    checked={materiais.includes(material)}
                    onChange={() => alternarMaterial(material)}
                  />
                  <span>{material}</span>
                </label>
              ))}
            </fieldset>
            <label className={styles.field}>
              <span>Frequência de coleta desejada</span>
              <select name="frequencia" defaultValue="">
                <option value="">Ainda não sabemos</option>
                <option value="semanal">Semanal</option>
                <option value="quinzenal">Quinzenal</option>
                <option value="mensal">Mensal</option>
              </select>
            </label>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionTitle}>
              <span>03</span>
              <div>
                <h2>Pessoa responsável</h2>
                <p>Informe quem pode conversar sobre a implantação.</p>
              </div>
            </div>
            <div className={styles.fields}>
              <label className={styles.field}>
                <span>Nome completo <b>*</b></span>
                <input name="responsavel" autoComplete="name" placeholder="Nome da pessoa responsável" required />
              </label>
              <label className={styles.field}>
                <span>Telefone <b>*</b></span>
                <input name="telefone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" required />
              </label>
              <label className={`${styles.field} ${styles.fieldWide}`}>
                <span>E-mail <b>*</b></span>
                <input name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" required />
              </label>
            </div>
          </section>

          <div className={styles.formActions}>
            <p>O envio online ainda não está conectado ao sistema EcoLoop.</p>
            <button type="submit">Validar solicitação <span aria-hidden="true">→</span></button>
          </div>
          {validado && (
            <p className={styles.feedback} role="status">
              Os campos obrigatórios estão preenchidos. A solicitação ainda não foi enviada; o envio será habilitado quando a integração estiver disponível.
            </p>
          )}
        </form>
      </div>
    </main>
  )
}

export default EcoCondominio