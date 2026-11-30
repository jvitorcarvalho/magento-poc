# Architecture

Decisões de arquitetura, diagramas e trade-offs registrados ao longo do projeto.

Stack:
- Magento Open Source 2.4 (Docker) — headless/commerce backend.
- MySQL 8.0 — banco do Magento (volume Docker persistido).
- Next.js 14 + TypeScript + Tailwind — frontend headless.
- GraphQL — integração Magento ↔ Next.js.

Diagrama C4 (texto):
```
[Usuário] --> [Next.js localhost:3000] --> [Magento GraphQL localhost:8080] --> [MySQL localhost:3306]
```

Trade-offs:
- Magento Open Source (não Adobe Commerce cloud) por ser gratuito e reproduzível localmente.
- GraphQL direto (sem middleware) para reduzir superfície de ataque e complexidade no PoC.
- Kiri (Docker Desktop WSL2) por já estar instalado e ter recursos livres (VM Linux com 1.5 GB / 15 GB RAM).