# Protocolo da fila de tarefas (Claude + OpenCode)

Esta pasta é operada por dois agentes em concorrência. Siga à risca.

## Estados (= pasta)
`backlog/` pronta pra pegar · `em-andamento/` reivindicada · `revisao/` executada, aguardando verificação · `feito/` verificada · `bloqueado/` travada por gate/dependência.

## Formato da tarefa
Arquivo `<ID>-<slug>.md` com front-matter: `id, titulo, executor, prioridade, depende-de, criada, dono, reivindicada-em`. `executor` ∈ `claude-only | opencode-local | opencode-nuvem`.

## Reivindicar (mover + assinar + reler)
1. Escolha em `backlog/` a próxima elegível: `executor` compatível com você e todas as `depende-de` já em `feito/`.
2. Mova o arquivo para `em-andamento/` e preencha `dono` (claude|opencode) e `reivindicada-em` (ISO do shell).
3. Releia o arquivo em `em-andamento/`. Se `dono` não for você, você perdeu a corrida: solte e volte ao passo 1.
4. Execute. Ao terminar, mova para `revisao/` com resumo + evidência real (saída de teste/typecheck/build).
5. NUNCA mova para `feito/`. Só o controller (Claude) verifica de fora e fecha.

## Claim abandonado
Tarefa em `em-andamento/` com `reivindicada-em` há mais de 60 min sem chegar a `revisao/` → qualquer agente pode movê-la de volta para `backlog/` (limpando `dono`/`reivindicada-em`) e registrar no diário.

## Segurança (allowlist, default-deny)
- OpenCode SÓ pega tarefas cujo `executor` começa com `opencode-`. Em dúvida, não pega.
- `opencode-local` → modelo local (Ollama), o dado não sai pra nuvem. `opencode-nuvem` → só tarefa mecânica SEM dado sensível.
- Dinheiro, cadastro, selfie/PII, migração, escrita em produção, credencial = `claude-only`, não-liberável.

## Fechamento
Cada transição de estado é commitável (caminho exato, WIP alheio intacto). Tarefa que vira `feito/` → 1 linha no diário do dia (quem, o quê, evidência).