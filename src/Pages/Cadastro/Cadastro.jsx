import { Header } from "../../components/Header";
import "./Cadastro.module.css";

export function CadastroEcoponto() {
  return (
    <div className="pagina-cadastro">
      <Header />

      {/* Conteúdo principal da página */}
      <main className="conteudo-principal">
        
        {/* Bloco 1: Título da página */}
        <section className="secao-titulo">
          <h1>Cadastro de Ecopontos e Cooperativas</h1>
          <p>Preencha as informações abaixo para registrar um novo ponto de coleta na plataforma.</p>
        </section>

        {/* Bloco 2: Formulário (você pode colar o CSS dos inputs/cards aqui depois) */}
        <form className="formulario-cadastro">
          <div className="card-formulario">
            <h2>Dados Gerais</h2>
            
            <div className="campo">
              <label>Nome do Ecoponto ou Cooperativa</label>
              <input type="text" placeholder="Ex: Cooperativa Recicla Bem" />
            </div>

            <div className="campo">
              <label>Endereço Completo</label>
              <input type="text" placeholder="Rua, número, bairro e cidade" />
            </div>

            <button type="submit" className="btn-salvar">
              Cadastrar Ponto
            </button>
          </div>
        </form>

      </main>
    </div>
  );
}