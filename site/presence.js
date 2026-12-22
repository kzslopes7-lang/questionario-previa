// The random token identifies only this browser tab's temporary session.
let presenceToken;
try {
  presenceToken = sessionStorage.getItem('questionnaire-presence');
  if (!presenceToken) {
    presenceToken = crypto.randomUUID();
    sessionStorage.setItem('questionnaire-presence', presenceToken);
  }
} catch {
  presenceToken = crypto.randomUUID();
}
const activeLabel = document.getElementById('active-sessions');
let pendingPresence = false;
async function heartbeat() {
  if (document.hidden || pendingPresence) return;
  pendingPresence = true;
  try {
    const response = await fetch('/.netlify/functions/presence', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: presenceToken }), cache: 'no-store'
    });
    if (!response.ok) throw new Error('presence unavailable');
    const { active } = await response.json();
    if (!Number.isSafeInteger(active) || active < 1) throw new Error('invalid count');
    if (activeLabel) activeLabel.textContent = `${active} ${active === 1 ? 'usuário ativo' : 'usuários ativos'}`;
  } catch {
    if (activeLabel) activeLabel.textContent = 'Usuários ativos: —';
  } finally {
    pendingPresence = false;
  }
}
heartbeat();
setInterval(heartbeat, 60_000);
document.addEventListener('visibilitychange', heartbeat);
