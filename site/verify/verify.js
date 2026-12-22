const form = document.getElementById('verify-form');
const demoId = document.getElementById('demo-id');
const submitButton = form.querySelector('button[type="submit"]');

// 🔊 Efeitos sonoros usando Web Audio API
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playClickSound() {
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.frequency.setValueAtTime(600, now);
  osc.frequency.exponentialRampToValueAtTime(400, now + 0.1);
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

  osc.start(now);
  osc.stop(now + 0.1);
}

function playBeepSound() {
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();

  osc.connect(gain);
  gain.connect(audioContext.destination);

  osc.frequency.setValueAtTime(800, now);
  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

  osc.start(now);
  osc.stop(now + 0.15);
}

// Validar e buscar perfil do jogador
form.addEventListener('submit', async event => {
  event.preventDefault();

  // 🔊 Tocar som de clique
  playClickSound();

  const playerId = demoId.value.trim();

  // Validar ID (números com 6-9 dígitos)
  if (!/^\d{6,9}$/.test(playerId)) {
    showError('ID inválido. Use apenas números com 6 a 9 dígitos.');
    return;
  }

  // Desabilitar botão e mostrar carregamento
  submitButton.disabled = true;
  submitButton.innerHTML = '<span>Buscando...</span><span aria-hidden="true">⟳</span>';

  try {
    // Chamar função Netlify para buscar dados do jogador
    const response = await fetch('/.netlify/functions/player-profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id: playerId })
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 404) {
        showError('Jogador não encontrado. Verifique o ID e tente novamente.');
      } else {
        showError(`Erro: ${data.error || 'Falha na consulta'}`);
      }
      resetButton();
      return;
    }

    if (data.success && data.profile) {
      // Armazenar dados no sessionStorage para usar na página de resultado
      sessionStorage.setItem('playerProfile', JSON.stringify(data.profile));

      // Limpar campo
      demoId.value = '';

      // Redirecionar para página de resultado após pequeno delay
      setTimeout(() => {
        window.location.assign('resultado/');
      }, 500);
    } else {
      showError('Erro ao processar resposta do servidor.');
      resetButton();
    }

  } catch (error) {
    console.error('Erro na requisição:', error);
    showError('Erro ao conectar com o servidor. Tente novamente.');
    resetButton();
  }
});

// Mostrar mensagem de erro
function showError(message) {
  const hint = document.getElementById('demo-hint');
  hint.textContent = message;
  hint.style.color = '#ef4444';
}

// Restaurar botão ao estado normal
function resetButton() {
  submitButton.disabled = false;
  submitButton.innerHTML = '<span>BUSCAR</span><span aria-hidden="true">→</span>';
}

// Limpar mensagem de erro quando digita
demoId.addEventListener('input', () => {
  const hint = document.getElementById('demo-hint');
  hint.textContent = 'Use números com 6 a 9 dígitos. Ex: 123456789';
  hint.style.color = '';
});
