# Engineering

Estratégia de testes, integrações, deploy e operação do projeto.

Testes:
- Validação manual: `http://localhost:8080` responde; Next.js lista produtos.
- Nenhum teste automatizado neste PoC (escopo de evidência, não produto).

Integrações:
- Docker Compose para orquestrar Magento + MySQL.
- GraphQL endpoint do Magento consumido pelo Next.js.

Operação:
- Containers gerenciados via Kiri GUI ou `docker` CLI dentro da VM Linux.
- Volumes Docker para persistência do MySQL.
- Credenciais do admin Magento anotadas no cofre Obsidian (mascaradas).