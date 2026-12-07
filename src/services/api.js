const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://ecoloop-api-cknn.onrender.com'
).replace(/\/+$/, '');

export async function apiGet(path) {
  const apiKey = import.meta.env.VITE_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('Configure VITE_API_KEY para consultar a API Ecoloop.');
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { 'x-api-key': apiKey },
    });
  } catch {
    throw new Error('Não foi possível conectar à API Ecoloop. Verifique sua conexão e tente novamente.');
  }
export async function apiGet(path) {
  const response = await fetch(path, {
    headers: { Accept: 'application/json' },
  });

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json()
    : await response.text();
  if (!response.ok) {
    const mensagem = typeof payload === 'object' && payload !== null
      ? payload.erro || payload.message
      : '';
    throw new Error(mensagem || `Não foi possível consultar a API (${response.status}).`);
    throw new Error(response.status === 401 || response.status === 403
      ? 'A API não autorizou a solicitação. Verifique a configuração server-side da chave.'
      : `Não foi possível consultar a API (${response.status}).`);
  }

  return payload;
}