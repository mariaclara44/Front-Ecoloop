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
const apiBaseUrl = (
    import.meta.env.VITE_API_BASE_URL || 'https://ecoloop-api-cknn.onrender.com'
).replace(/\/+$/, '');

export async function apiLogin(email, senha) {
    const apiKey = import.meta.env.VITE_API_KEY;
    if (!apiKey) throw new Error('Configure VITE_API_KEY para consultar a API.');

    const response = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
        },
        body: JSON.stringify({ email, senha }),
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
        throw new Error(data?.erro || data?.mensagem || 'E-mail ou senha inválidos.');
    }

    const token = data?.token || data?.accessToken || data?.access_token;
    if (!token) throw new Error('A API não retornou um token de autenticação.');

    return { token, usuario: data?.usuario || data?.user || null };
}

export async function apiPost(path, body) {
    const apiKey = import.meta.env.VITE_API_KEY;
    if (!apiKey) {
        throw new Error('Configure VITE_API_KEY para consultar a API.');
    }

    const headers = {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
    };

    const response = await fetch(`${apiBaseUrl}${path}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(
            response.status === 401 || response.status === 403
                ? 'A API exige autenticação válida para registrar descartes.'
                : `Não foi possível registrar o descarte (${response.status}).`,
        );
    }

    const contentType = response.headers.get('content-type') || '';
    return contentType.includes('application/json') ? response.json() : null;
}

export async function apiGet(path) {
    const apiKey = import.meta.env.VITE_API_KEY;
    if (!apiKey) {
        throw new Error('Configure VITE_API_KEY para consultar a API.');
    }

    const response = await fetch(`${apiBaseUrl}${path}`, {
        headers: { 'x-api-key': apiKey },
    });

    if (!response.ok) {
        throw new Error(
            response.status === 401 || response.status === 403
                ? 'A API exige uma chave válida. Configure VITE_API_KEY.'
                : `Não foi possível consultar a API (${response.status}).`,
        );
    }

    return response.json();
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
  return response.json();
}
