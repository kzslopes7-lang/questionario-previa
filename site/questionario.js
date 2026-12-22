const questions = [
  [
    "Há quanto tempo você joga na sua conta?",
    [
      "Menos de 6 meses",
      "Entre 6 meses e 1 ano",
      "Entre 1 e 3 anos",
      "Mais de 3 anos"
    ]
  ],
  [
    "Qual o nível atual da sua conta?",
    [
      "Até nível 30",
      "Entre 31 e 50",
      "Entre 51 e 65",
      "Acima de 65"
    ]
  ],
  [
    "Você já fez alguma compra de diamantes ou outros itens na conta?",
    [
      "Sim",
      "Não"
    ]
  ],
  [
    "Você já viu algum jogador com o selo de verificado no jogo?",
    [
      "Sim, já vi vários",
      "Já vi alguns",
      "Nunca vi"
    ]
  ],
  [
    "O que mais te interessa no verificado?",
    [
      "Verificado no perfil",
      "Skins de lançamentos pelo correio",
      "Diamantes de bônus",
      "Grupo de WhatsApp dos influenciadores",
      "Tudo isso junto"
    ]
  ],
  [
    "Você tem WhatsApp ativo para receber o acompanhamento da ativação?",
    [
      "Sim",
      "Não"
    ]
  ]
];
const byId = id => document.getElementById(id);
let current = 0;
const selectedAnswers = [];
const responseDuration = 30;
let responseStart = Date.now();
function updateClock() {
  const elapsed = Math.floor((Date.now() - responseStart) / 1000);
  const remaining = current === questions.length ? 0 : Math.max(0, responseDuration - elapsed);
  const seconds = String(remaining).padStart(2, '0');
  byId('response-clock').textContent = `00:${seconds}`;
  byId('response-fill').style.width = `${(remaining / responseDuration) * 100}%`;
  byId('response-track').setAttribute('aria-valuenow', String(remaining));
  byId('response-note').textContent = remaining === 0
    ? 'Você ainda pode responder normalmente.'
    : 'Você pode responder mesmo quando o tempo terminar.';
}
setInterval(updateClock, 1000);
function render() {
  const finished = current === questions.length;
  responseStart = Date.now();
  updateClock();
  byId('question').hidden = finished;
  byId('done').hidden = !finished;
  byId('step').textContent = finished ? '6 de 6 — concluído' : `Pergunta ${current + 1} de ${questions.length}`;
  byId('progress').replaceChildren(...questions.map((_, index) => {
    const mark = document.createElement('span');
    mark.className = `h-1.5 rounded-full ${index <= current ? 'bg-brand shadow-neon' : 'bg-muted'}`;
    return mark;
  }));
  if (finished) return;
  const [title, options] = questions[current];
  byId('legend').textContent = title;
  byId('heading').textContent = title;
  byId('answers').replaceChildren(...options.map(option => {
    const label = document.createElement('label');
    label.className = 'flex min-h-[3.5rem] cursor-pointer items-center gap-3 rounded-xl border border-border bg-background/50 px-4 py-4 text-sm font-medium text-foreground transition-all duration-150 hover:border-brand/60 active:scale-[0.98] has-[:checked]:border-brand has-[:checked]:bg-brand/10 has-[:checked]:shadow-neon sm:text-base';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question-${current}`;
    input.value = option;
    input.className = 'size-4 shrink-0 accent-brand';
    input.addEventListener('change', () => {
      selectedAnswers[current] = { question: title, answer: option };
      current++;
      if (current === questions.length) {
        try { sessionStorage.setItem('questionnaire-summary', JSON.stringify(selectedAnswers)); } catch {}
      }
      render();
    });
    label.append(input, document.createTextNode(option));
    return label;
  }));
}
byId('restart').addEventListener('click', () => {
  current = 0;
  selectedAnswers.length = 0;
  try { sessionStorage.removeItem('questionnaire-summary'); } catch {}
  render();
});
render();
