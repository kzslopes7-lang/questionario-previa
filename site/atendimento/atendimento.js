const summary = document.getElementById('summary-answers');
let answers = [];
try {
  answers = JSON.parse(sessionStorage.getItem('questionnaire-summary') || '[]');
} catch {}
if (Array.isArray(answers) && answers.length === 6) {
  for (const entry of answers) {
    if (typeof entry?.question !== 'string' || typeof entry?.answer !== 'string') continue;
    const block = document.createElement('div');
    block.className = 'summary-question';
    const question = document.createElement('p');
    const answer = document.createElement('p');
    question.textContent = entry.question;
    answer.textContent = entry.answer;
    block.append(question, answer);
    summary.append(block);
  }
} else {
  const empty = document.createElement('p');
  empty.className = 'summary-question';
  empty.textContent = 'Nenhuma resposta encontrada nesta sessão. Volte ao questionário para testar o fluxo completo.';
  summary.append(empty);
}
document.getElementById('continue').addEventListener('click', () => {
  const sequence = document.getElementById('next-message');
  sequence.hidden = false;
  document.querySelector('.conversation-buttons').hidden = true;
  document.getElementById('next-buttons').hidden = false;
  sequence.scrollIntoView({ block: 'start', behavior: 'smooth' });
});
