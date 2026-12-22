# Prévia de questionário

Protótipo independente para edição local. O pacote recebido contém a tela inicial e CSS, mas faltam 16 módulos de outras rotas (veja `arquivos-ausentes.txt`).

A prévia mantém a organização de cabeçalho, progresso e opções de resposta, com seis perguntas demonstrativas funcionais. Não coleta dados, não efetua pagamento e não possui rastreadores externos. Para evoluir para uma oferta comercial, utilizar identidade própria e apresentar apenas um serviço que possa ser efetivamente entregue sob as regras do jogo.

Etapa 1 revisada: quatro perguntas originais e duas adaptadas para consulta informativa, com botões de rádio e navegação testada nas seis perguntas.

Etapa 2: atendimento demonstrativo em `/atendimento/`, acessível após a sexta pergunta. Quatro assuntos clicáveis, respostas informativas locais e retorno ao questionário. Sem envio de dados ou atendimento humano configurado.

Topo: cronômetro regressivo real de 30 segundos a cada pergunta, sem bloquear respostas após zero. Contador de sessões ativas por janela de 120 segundos, com token aleatório temporário e atualização a cada 60 segundos enquanto a página está visível. Usa Netlify Functions e Netlify Blobs; sem envio de respostas ou dados de identificação pessoal. Para republicar o pacote, instalar dependências com `npm ci` e incluir `--functions netlify/functions` no deploy.

Atendimento redesenhado a partir dos prints: avatar, bolhas, resumo local das seis respostas, faixa fixa de ações e áudio demonstrativo em português (3,36 s). As mensagens são informativas sobre aprovação oficial. Respostas ficam temporariamente no sessionStorage do navegador. O áudio original não foi reproduzido.

Sequência após confirmação: bloco de vídeo informativo local, dois áudios adicionais e três balões sobre requisitos, candidatura e segurança. Clipes enviados de VSL e depoimentos não publicados como prova de entrega. URL final encaminha ao suporte oficial.

Etapa de consulta demonstrativa `/verify/` acessível ao final do atendimento. Aceita somente o ID de teste `000000000`; não envia identificadores, não realiza consulta a contas reais e não concede aprovação.

Tela de resultado de exemplo em `/verify/resultado/`, acessível ao buscar o ID demonstrativo. Não realiza análise de perfil nem sugere aprovação de conta.
