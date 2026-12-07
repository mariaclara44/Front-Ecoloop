import { useState } from 'react'
import styles from './Parceiros.module.css'

const perfis = [
  { titulo: 'Cooperativas', detalhe: 'Amplie a rede de recebimento e triagem.' },
  { titulo: 'Empresas', detalhe: 'Estruture iniciativas de logística reversa.' },
  { titulo: 'Instituições', detalhe: 'Conecte políticas locais à rede de coleta.' },
]

function Parceiros() {
  const [solicitacaoValidada, setSolicitacaoValidada] = useState(false)

  function prepararSolicitacao(event) {
    event.preventDefault()
    setSolicitacaoValidada(true)
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>REDE ECOLOOP · PARCEIROS BETA</p>
          <h1>Conecte sua organização à economia circular</h1>
          <p>Estamos formando uma rede de cooperativas, empresas e instituições comprometidas com a destinação responsável de resíduos.</p>

          <div className={styles.partnerTypes} aria-label="Tipos de parceria">
            {perfis.map((perfil, index) => (
              <article className={styles.partnerType} key={perfil.titulo}>
                <span>0{index + 1}</span>
                <h2>{perfil.titulo}</h2>
                <p>{perfil.detalhe}</p>
              </article>
            ))}
          </div>
          <p className={styles.betaNote}><b>Programa Beta</b> · As primeiras parcerias ajudam a orientar a expansão da rede EcoLoop.</p>
        </section>

        <form className={styles.form} onSubmit={prepararSolicitacao} onChange={() => setSolicitacaoValidada(false)}>
          <header className={styles.formHeader}>
            <span className={styles.formIcon} aria-hidden="true">↗</span>
            <div>
              <h2>Manifeste seu interesse</h2>
              <p>Preencha seus dados para iniciar a conversa.</p>
            </div>
          </header>

          <label className={styles.field}>
            <span>Tipo de organização <b>*</b></span>
            <select name="tipo" required defaultValue="">
              <option value="" disabled>Selecione uma opção</option>
              <option>Cooperativa</option>
              <option>Empresa</option>
              <option>Instituição pública</option>
              <option>Organização social</option>
              <option>Outro</option>
            </select>
          </label>

          <label className={styles.field}>
            <span>Nome da organização <b>*</b></span>
            <input name="organizacao" autoComplete="organization" placeholder="Nome da organização" required />
          </label>

          <div className={styles.fieldsRow}>
            <label className={styles.field}>
              <span>Responsável <b>*</b></span>
              <input name="responsavel" autoComplete="name" placeholder="Nome completo" required />
            </label>
            <label className={styles.field}>
              <span>Cidade e estado <b>*</b></span>
              <input name="cidade" autoComplete="address-level2" placeholder="Ex.: Valinhos, SP" required />
            </label>
          </div>

          <div className={styles.fieldsRow}>
            <label className={styles.field}>
              <span>E-mail <b>*</b></span>
              <input name="email" type="email" autoComplete="email" placeholder="voce@organizacao.com" required />
            </label>
            <label className={styles.field}>
              <span>Telefone</span>
              <input name="telefone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" />
            </label>
          </div>

          <label className={styles.field}>
            <span>Como gostaria de colaborar?</span>
            <textarea name="interesse" rows="3" placeholder="Conte brevemente sobre sua iniciativa ou necessidade." />
          </label>

          <div className={styles.actions}>
            <p>O envio online ainda não está conectado ao sistema EcoLoop.</p>
            <button type="submit">Validar interesse <span aria-hidden="true">→</span></button>
          </div>
          {solicitacaoValidada && (
            <p className={styles.feedback} role="status">
              Os campos obrigatórios estão preenchidos. Seu interesse ainda não foi enviado; o envio será habilitado quando a integração estiver disponível.
            </p>
          )}
        </form>
      </div>
    </main>
  )
}

export default Parceiros