// Recuperar dados do jogador do sessionStorage e exibir na página
document.addEventListener('DOMContentLoaded', () => {
  const profileData = sessionStorage.getItem('playerProfile');

  if (!profileData) {
    // Se não houver dados, redirecionar de volta para consulta
    console.error('Nenhum perfil de jogador encontrado');
    window.location.assign('../');
    return;
  }

  try {
    const profile = JSON.parse(profileData);

    // Preencher dados do perfil
    updatePlayerProfile(profile);

    // Limpar dados do sessionStorage após exibir (segurança)
    // sessionStorage.removeItem('playerProfile');

  } catch (error) {
    console.error('Erro ao processar dados do perfil:', error);
    window.location.assign('../');
  }
});

function updatePlayerProfile(profile) {
  // Atualizar descrição
  const description = document.querySelector('.verify-heading p');
  if (description) {
    description.textContent = 'Perfil verificado em tempo real via Free Fire Community API.';
  }

  // Atualizar label do card
  const cardLabel = document.querySelector('.verify-label');
  if (cardLabel) {
    const labelNumber = cardLabel.querySelector('.verify-number');
    if (labelNumber) {
      labelNumber.textContent = '02';
    }
  }

  // Atualizar banner
  const banner = document.querySelector('.player-banner');
  if (banner && profile.bannerImage) {
    banner.style.backgroundImage = `url('${profile.bannerImage}')`;
    banner.style.backgroundSize = 'cover';
    banner.style.backgroundPosition = 'center';
    // Remover label de dados fictícios
    const sampleLabel = banner.querySelector('.sample-label');
    if (sampleLabel) {
      sampleLabel.remove();
    }
  }

  // Atualizar avatar
  const avatarElement = document.querySelector('.player-avatar');
  if (avatarElement) {
    if (profile.headImg) {
      // Se houver foto de perfil, usar como imagem
      const img = document.createElement('img');
      img.src = profile.headImg;
      img.alt = `Avatar de ${profile.nickname}`;
      img.style.width = '100%';
      img.style.height = '100%';
      img.style.borderRadius = 'inherit';
      img.style.objectFit = 'cover';
      avatarElement.textContent = '';
      avatarElement.appendChild(img);
    } else {
      // Fallback: usar primeira letra do nome
      avatarElement.textContent = (profile.nickname || 'J').charAt(0).toUpperCase();
    }
  }

  // Atualizar nome do jogador
  const playerName = document.querySelector('.player-identity h2');
  if (playerName) {
    playerName.textContent = profile.nickname || 'Jogador';
  }

  // Atualizar ID e região
  const playerInfo = document.querySelector('.player-identity p');
  if (playerInfo) {
    const region = profile.region || 'BR';
    playerInfo.textContent = `ID ${profile.id} · Região ${region}`;
  }

  // Atualizar stats
  const statsElements = document.querySelectorAll('.player-stats dd');
  if (statsElements.length >= 3) {
    statsElements[0].textContent = profile.level || '0';
    statsElements[1].textContent = (profile.likes || 0).toLocaleString('pt-BR');
    statsElements[2].textContent = profile.rank || 'Sem patente';
  }

  // Atualizar detalhes do resultado
  const resultDetails = document.querySelectorAll('.result-details dd');
  if (resultDetails.length >= 3) {
    resultDetails[0].textContent = profile.id || '—';
    resultDetails[1].textContent = 'Perfil verificado com sucesso';
    resultDetails[2].innerHTML = '<span style="color: #22c55e;">✓ Verificado</span>';
  }

  // Atualizar explicação do resultado
  const explanation = document.querySelector('.result-explanation');
  if (explanation) {
    explanation.textContent = 'Dados obtidos em tempo real via Free Fire Community API. O selo oficial é concedido pela Garena.';
  }
}
