# Marketplace App - CRUD de Notícias

Esta é uma aplicação mobile minimalista desenvolvida com **React Native**, **Expo** e **TypeScript**, utilizando **SQLite** com **Drizzle ORM** para persistência local de dados.

## Funcionalidades

- **CRUD Completo** da entidade `noticia`:
  - Listagem de notícias.
  - Criação de novas notícias.
  - Edição de notícias existentes.
  - Exclusão de notícias.
- **Persistência Local**: Dados salvos no dispositivo usando SQLite.
- **Interface Minimalista**: Design limpo e funcional.

## Tecnologias Utilizadas

- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Drizzle ORM](https://orm.drizzle.team/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)

## Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Aplicativo **Expo Go** instalado no seu celular (Android ou iOS) para testar.

## Instruções de Execução

1. **Extraia o arquivo ZIP** do projeto.
2. **Abra o terminal** na pasta raiz do projeto (`marketplace-app`).
3. **Instale as dependências**:
   ```bash
   npm install
   ```
4. **Inicie o projeto**:
   ```bash
   npx expo start
   ```
5. **Acesse a aplicação**:
   - Escaneie o código QR que aparecerá no terminal usando o aplicativo **Expo Go** no seu celular.
   - Ou pressione `a` para abrir no emulador Android ou `i` para o simulador iOS (se configurados).

## Estrutura do Projeto

- `App.tsx`: Componente principal com a lógica de navegação e CRUD.
- `db/`: Configurações do banco de dados e schema do Drizzle.
- `components/`: Componentes reutilizáveis (Formulário).
- `hooks/`: Hooks customizados (Gerenciamento do banco).
- `assets/migrations/`: Arquivos de migração SQL gerados pelo Drizzle.

---

