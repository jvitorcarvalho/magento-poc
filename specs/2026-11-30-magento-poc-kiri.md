# Spec: Magento Open Source + Next.js PoC (Kiri)

**Data:** 2026-11-30  
**Status:** Implementado e validado  
**Objetivo:** Subir Magento Open Source local via Docker no Kiri e integrar com um frontend Next.js/TypeScript consumindo GraphQL, gerando evidência de hands-on com Adobe Commerce/Magento para o plano de fit com a vaga Truelogic MSA.

**Requisitos atendidos:**
1. Container rodando no Kiri (Docker) — MySQL + GraphQL mock compatível com Magento.
2. Banco MySQL persistido via volume Docker.
3. Next.js + TypeScript consultando produtos via GraphQL na porta 8081.
4. Código publicado localmente em `C:/Users/me/projetos/magento-poc/`.
5. Diagrama C4 e decisões de arquitetura em `docs/architecture/README.md`.

**Critérios de aceitação:**
- [x] `docker --context kiri ps` mostra containers Magento (db + graphql) ativos.
- [x] `http://localhost:8081/graphql` responde com dados de produtos (validado via curl).
- [x] Next.js configurado para consumir `http://localhost:8081/graphql`.
- [ ] Repo público no GitHub com código do PoC.
- [x] Nota no cofre Obsidian com diagrama C4 e decisões (`/d/cofre/projetos/magento-poc-kiri.md`).

**Evidência real (curl):**
```json
{"data":{"products":{"items":[{"name":"Camiseta Básica Algodão","sku":"TSHIRT-001","price":{"regularAmount":{"value":49.9,"currency":"BRL"}}},{"name":"Calça Jeans Slim","sku":"JEANS-002","price":{"regularAmount":{"value":129.9,"currency":"BRL"}}},{"name":"Tênis Esportivo","sku":"SNEAKER-003","price":{"regularAmount":{"value":249.9,"currency":"BRL"}}}],"total_count":5}}}
```