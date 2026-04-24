# Notícias App — API + Mobile

Projeto fullstack com API REST minimalista e aplicativo React Native para gerenciamento de notícias.

---

## Estrutura do Projeto

```
projeto/
├── api/          # Backend: Express + TypeScript + SQLite + Drizzle ORM
└── mobile/       # Frontend: React Native (Expo) + Axios
```

---

## Pré-requisitos

- **Node.js** 18+ ([nodejs.org](https://nodejs.org))
- **npm** ou **yarn**
- **Expo CLI** (para o mobile): `npm install -g expo-cli`
- **Expo Go** no celular OU emulador Android/iOS

---

## Executando a API

### 1. Instalar dependências

```bash
cd api
npm install
```

### 2. Iniciar em modo desenvolvimento

```bash
npm run dev
```

> A API iniciará em `http://localhost:3000`  
> O banco de dados SQLite (`noticias.db`) é criado automaticamente na primeira execução.

### 3. Build para produção (opcional)

```bash
npm run build
npm start
```

---

## Endpoints da API

| Método | Rota            | Descrição                        |
|--------|-----------------|----------------------------------|
| GET    | `/noticias`     | Lista todas as notícias (paginado) |
| GET    | `/noticias/:id` | Busca uma notícia por ID         |
| POST   | `/noticias`     | Cria uma nova notícia            |
| PUT    | `/noticias/:id` | Atualiza uma notícia existente   |
| DELETE | `/noticias/:id` | Remove uma notícia               |
| GET    | `/health`       | Health check da API              |

### Parâmetros de query (GET /noticias)

| Parâmetro   | Tipo    | Padrão | Descrição                    |
|-------------|---------|--------|------------------------------|
| `page`      | number  | 1      | Página atual                 |
| `limit`     | number  | 10     | Itens por página (máx. 50)   |
| `categoria` | string  | -      | Filtrar por categoria        |

### Exemplo de corpo (POST / PUT)

```json
{
  "titulo": "Título da notícia",
  "conteudo": "Conteúdo completo da notícia...",
  "autor": "Nome do Autor",
  "categoria": "tecnologia"
}
```

**Campos obrigatórios:** `titulo`, `conteudo`, `autor`  
**Categorias disponíveis:** `geral`, `tecnologia`, `esporte`, `politica`, `cultura`, `economia`

### Exemplo de resposta (GET /noticias)

```json
{
  "data": [
    {
      "id": 1,
      "titulo": "Exemplo de notícia",
      "conteudo": "Conteúdo...",
      "autor": "João Silva",
      "categoria": "tecnologia",
      "publicadoEm": "2024-04-24T12:00:00",
      "atualizadoEm": "2024-04-24T12:00:00"
    }
  ],
  "meta": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5
  }
}
```

---

## Executando o App Mobile

### 1. Instalar dependências

```bash
cd mobile
npm install
```

### 2. Configurar a URL da API

Edite o arquivo `src/services/api.ts` e ajuste a `BASE_URL`:

```ts
// Para emulador Android
const BASE_URL = 'http://10.0.2.2:3000';

// Para dispositivo físico (substitua pelo IP da sua máquina)
const BASE_URL = 'http://192.168.1.XXX:3000';

// Para emulador iOS / Web
const BASE_URL = 'http://localhost:3000';
```

> Para descobrir o IP da sua máquina:
> - **Windows:** `ipconfig` no terminal
> - **macOS/Linux:** `ifconfig` ou `ip addr`

### 3. Iniciar o Expo

```bash
npm start
```

Escaneie o QR Code com o app **Expo Go** (Android/iOS) ou pressione:
- `a` para abrir no emulador Android
- `i` para abrir no simulador iOS
- `w` para abrir no navegador

---

## Funcionalidades do App

- **Listar** notícias com paginação infinita (scroll)
- **Criar** nova notícia via formulário modal
- **Editar** notícia ao tocar no card
- **Excluir** notícia com confirmação
- **Pull to refresh** para atualizar a lista
- Categorias com cores distintas

---

## Schema do Banco de Dados

```sql
CREATE TABLE noticias (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo       TEXT    NOT NULL,
  conteudo     TEXT    NOT NULL,
  autor        TEXT    NOT NULL,
  categoria    TEXT    NOT NULL DEFAULT 'geral',
  publicado_em TEXT    NOT NULL DEFAULT (datetime('now')),
  atualizado_em TEXT   NOT NULL DEFAULT (datetime('now'))
);
```

---

## Stack Tecnológica

### API
| Tecnologia     | Versão  | Função                        |
|----------------|---------|-------------------------------|
| TypeScript     | 5.4     | Tipagem estática              |
| Express        | 4.19    | Framework HTTP                |
| better-sqlite3 | 9.4     | Driver SQLite                 |
| Drizzle ORM    | 0.30    | ORM type-safe                 |
| tsx            | 4.8     | Execução de TS em dev         |

### Mobile
| Tecnologia   | Versão | Função                         |
|--------------|--------|--------------------------------|
| React Native | 0.74   | Framework mobile               |
| Expo         | 51     | Toolchain e runtime            |
| Axios        | 1.6    | Cliente HTTP                   |
| TypeScript   | 5.3    | Tipagem estática               |

---

## Notas

- O banco SQLite é criado automaticamente ao iniciar a API — não é necessário nenhuma configuração adicional.
- CORS está habilitado para todas as origens (ideal para desenvolvimento).
- Não há autenticação implementada conforme especificado.
