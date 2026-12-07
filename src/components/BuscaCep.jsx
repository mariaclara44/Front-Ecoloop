import { useState } from "react";
import { buscarEnderecoPorCep, formatarCep } from "../services/cep";

export function BuscaCep({
  value,
  onChange,
  onAddressFound,
  labelId,
  containerClassName,
  buttonClassName,
  errorClassName,
}) {
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  async function buscar() {
    setErro("");
    setCarregando(true);

    try {
      const endereco = await buscarEnderecoPorCep(value);
      onAddressFound(endereco);
    } catch (falha) {
      setErro(falha instanceof Error
        ? falha.message
        : "Não foi possível consultar o CEP.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <>
      <div className={containerClassName}>
        <input
          name="cep"
          value={value}
          onChange={(event) => {
            setErro("");
            onChange(formatarCep(event.target.value));
          }}
          aria-labelledby={labelId}
          autoComplete="postal-code"
          inputMode="numeric"
          maxLength={9}
          placeholder="00000-000"
        />
        <button
          type="button"
          className={buttonClassName}
          onClick={buscar}
          disabled={carregando}
          aria-label="Buscar endereço pelo CEP"
        >
          {carregando ? "Buscando..." : "Buscar"}
        </button>
      </div>
      {erro && <p className={errorClassName} role="alert">{erro}</p>}
    </>
  );
}
