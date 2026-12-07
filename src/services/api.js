export async function apiGet(path) {
  const response = await fetch(path, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(response.status === 401 || response.status === 403
      ? 'A API não autorizou a solicitação. Verifique a configuração server-side da chave.'
      : `Não foi possível consultar a API (${response.status}).`);
  }

  return response.json();
}