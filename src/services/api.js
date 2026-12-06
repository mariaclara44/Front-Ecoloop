const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'https://ecoloop-api-cknn.onrender.com').replace(/\/+$/, '');

export async function apiGet(path) {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (!apiKey) {
    throw new Error('Configure VITE_API_KEY para consultar a API.');
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    headers: { 'x-api-key': apiKey },
  });

  if (!response.ok) {
    throw new Error(response.status === 401 || response.status === 403
      ? 'A API exige uma chave válida. Configure VITE_API_KEY.'
      : `Não foi possível consultar a API (${response.status}).`);
  }

  return response.json();
}