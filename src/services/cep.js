const VIA_CEP_URL = "https://viacep.com.br/ws";

export function formatarCep(valor) {
  const numeros = String(valor ?? "").replace(/\D/g, "").slice(0, 8);
  return numeros.length > 5
    ? `${numeros.slice(0, 5)}-${numeros.slice(5)}`
    : numeros;
}

export async function buscarEnderecoPorCep(valor) {
  const cep = String(valor ?? "").replace(/\D/g, "");
  if (cep.length !== 8) {
    throw new Error("Digite um CEP com 8 números.");
  }

  let resposta;
  try {
    resposta = await fetch(`${VIA_CEP_URL}/${cep}/json/`, {
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new Error("Não foi possível consultar o CEP. Verifique a conexão e tente novamente.");
  }

  if (!resposta.ok) {
    throw new Error(`O serviço de CEP respondeu com erro (${resposta.status}).`);
  }

  const endereco = await resposta.json();
  if (endereco.erro) {
    throw new Error("CEP não encontrado.");
  }

  return {
    cep: formatarCep(endereco.cep || cep),
    logradouro: endereco.logradouro || "",
    bairro: endereco.bairro || "",
    cidade: endereco.localidade || "",
    uf: endereco.uf || "",
  };
}
