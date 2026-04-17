# CLI Regiões — TypeScript + Drizzle ORM

Aplicação CLI minimalista com persistência local (SQLite via libSQL) e CRUD completo para as entidades **UF**, **Cidade** e **Região**.

---

## Estrutura do Projeto

```
cli-regioes/
├── src/
│   ├── db/
│   │   ├── schema.ts        # Definição das tabelas (Drizzle ORM)
│   │   └── database.ts      # Conexão e inicialização do banco
│   ├── services/
│   │   ├── ufService.ts     # CRUD de UF
│   │   ├── cidadeService.ts # CRUD de Cidade
│   │   └── regiaoService.ts # CRUD de Região
│   ├── menus/
│   │   ├── menuUf.ts        # Menu interativo de UF
│   │   ├── menuCidade.ts    # Menu interativo de Cidade
│   │   ├── menuRegiao.ts    # Menu interativo de Região
│   │   └── listagem.ts      # Listagem geral formatada
│   └── index.ts             # Ponto de entrada / menu principal
├── tsconfig.json
└── package.json
```

---

## Entidades

| Tabela   | Campos                          |
|----------|---------------------------------|
| `uf`     | id (uuid), nome, sigla          |
| `cidade` | id (uuid), nome, uf_id          |
| `regiao` | id (uuid), nome, cidade_id      |

---

## Instalação

```bash
# 1. Entre na pasta
cd cli-regioes

# 2. Instale as dependências
npm install

# 3. Execute
npm run dev
```

> O banco de dados `regioes.db` é criado automaticamente na primeira execução.

---

## Exemplo de Listagem Geral

```
DF - Brasília - Asa Norte
DF - Brasília - Esplanada
SP - São Paulo - Praça da Sé
```

---

## Tecnologias

- **TypeScript** — tipagem estática
- **ts-node** — execução direta de `.ts`
- **Drizzle ORM** — schema type-safe e queries
- **@libsql/client** — SQLite local (sem compilação nativa)
- **prompt-sync** — input interativo no terminal
