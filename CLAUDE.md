<!-- spec-driven-standard -->
## Workflow

Este projeto segue o padrão spec-driven + Superpowers:
brainstorming → writing-plans → TDD (quando há código) → systematic-debugging → finishing-a-development-branch. Specs em `specs/YYYY-MM-DD-<tema>.md`, documentação viva em `docs/product|architecture|engineering`. Peso proporcional à complexidade da tarefa.

## Fila de tarefas compartilhada

As tarefas executáveis vivem em `docs/diario-de-obras/fila/` (uma por arquivo, movida entre pastas de estado). Regras completas em `docs/diario-de-obras/fila/PROTOCOLO.md`.

Se você é o OpenCode:
- Só pegue tarefas de `fila/backlog/` cujo `executor` começa com `opencode-`. Em dúvida, NÃO pegue.
- `opencode-local` → use modelo local (Ollama); o dado não sai pra nuvem. `opencode-nuvem` → só tarefa mecânica sem dado sensível.
- Reivindique movendo o arquivo para `em-andamento/`, gravando `dono: opencode` + `reivindicada-em` (data ISO), e releia pra confirmar a posse.
- Ao terminar, mova para `revisao/` com resumo + evidência de teste. NUNCA mova para `feito/` — quem fecha é o controller.