// Função segura para buscar perfil de jogador do Free Fire Community
// A chave da API fica protegida no servidor do Netlify

const headers = {
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
};

const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers });

export default async function playerProfile(request) {
  // Permitir CORS preflight
  if (request.method === 'OPTIONS') {
    return json({ ok: true }, 200);
  }

  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed' }, 405);
  }

  // Validar origem
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return json({ error: 'invalid_origin' }, 403);
  }

  let playerId;
  try {
    const body = await request.json();
    playerId = body.id;
  } catch {
    return json({ error: 'invalid_request' }, 400);
  }

  // Validar ID do jogador (Free Fire IDs são números)
  if (typeof playerId !== 'string' || !/^\d{6,10}$/.test(playerId)) {
    return json({ error: 'invalid_player_id' }, 400);
  }

  // Obter chave da API de variável de ambiente
  const apiKey = process.env.FREEFIRE_API_KEY;
  if (!apiKey) {
    console.error('FREEFIRE_API_KEY não configurada');
    return json({ error: 'server_error' }, 500);
  }

  try {
    // Chamar API do Free Fire Community
    // Endpoint padrão: https://api.freefirecommunity.com/player/{region}/{playerId}
    const response = await fetch(
      `https://api.freefirecommunity.com/player/BR/${playerId}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return json({ error: 'player_not_found' }, 404);
      }
      return json({ error: 'api_error' }, response.status);
    }

    const playerData = await response.json();

    // Mapear e validar dados
    const profile = {
      id: playerData.id || playerId,
      nickname: playerData.nickname || 'Jogador',
      level: playerData.level || 0,
      headImg: playerData.headImg || '',
      region: playerData.region || 'BR',
      likes: playerData.likes || 0,
      rank: playerData.rank || 'Sem patente',
      bannerImage: playerData.bannerImage || '',
      experience: playerData.experience || 0,
      createDate: playerData.createDate || null
    };

    return json({ success: true, profile }, 200);

  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    if (error.name === 'AbortError') {
      return json({ error: 'timeout' }, 504);
    }
    return json({ error: 'server_error' }, 500);
  }
}
