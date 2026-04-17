# 📰 NewsApp — React Native + Expo SDK 54

Aplicação de portal de notícias com múltiplos perfis de usuário, desenvolvida com React Native e Expo SDK 54 utilizando Expo Router para navegação.

---

## 🚀 Como executar

### Pré-requisitos
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`

### Instalar dependências
```bash
npm install
```

### Iniciar o projeto
```bash
npx expo start
```
Escaneie o QR code com o app **Expo Go** (iOS/Android) ou pressione `w` para abrir no navegador.

---

## 🗂️ Estrutura de Telas

```
app/
├── index.tsx              → Home pública (lista de notícias)
├── login.tsx              → Login com 3 botões de simulação
├── cadastro.tsx           → Cadastro de novo usuário
├── lembrar.tsx            → Recuperação de senha
├── busca-uf.tsx           → Busca de notícias por estado (UF)
├── busca-tag.tsx          → Busca de notícias por tag/categoria
├── noticia/[id].tsx       → Detalhe da notícia + comentários
│
├── autor/
│   ├── index.tsx          → Minhas Notícias
│   ├── nova.tsx           → Nova Notícia
│   ├── editar.tsx         → Editar Notícia
│   └── perfil.tsx         → Meu Perfil (Autor)
│
├── leitor/
│   ├── index.tsx          → Feed de notícias
│   └── perfil.tsx         → Meu Perfil (Leitor)
│
├── editor/
│   ├── index.tsx          → Painel (Publicar/Despublicar + Editar qualquer notícia)
│   ├── editar.tsx         → Editar Qualquer Notícia
│   └── perfil.tsx         → Meu Perfil (Editor)
│
└── superadmin/
    ├── index.tsx          → Dashboard
    ├── noticias.tsx       → CRUD Notícias
    ├── usuarios.tsx       → CRUD Usuários
    ├── comentarios.tsx    → Gerenciar Comentários
    └── config.tsx         → CRUD Tags, UF, Cidades, Perfis
```

---

## 👥 Perfis de Usuário

| Perfil       | Acesso                                            |
|-------------|---------------------------------------------------|
| Público      | Home, Busca por UF/Tag, Detalhe, Cadastro, Login |
| Leitor       | Feed de notícias, Comentar, Meu Perfil           |
| Autor        | Minhas Notícias, Nova/Editar notícia, Perfil     |
| Editor       | Painel, Publicar/Despublicar, Editar tudo        |
| Super Admin  | Dashboard + todos os CRUDs                       |

---

## 🔐 Simulação de Login

Na tela de Login (`/login`), existem **3 botões de simulação** para entrar diretamente como:
- ✅ **Autor**
- ✅ **Leitor**
- ✅ **Super Admin**

---

## 🛠️ Tecnologias

- **React Native 0.76.5**
- **Expo SDK 54**
- **Expo Router 4** (navegação baseada em arquivos)
- **@expo/vector-icons** (ícones Ionicons)
- **TypeScript**
- **Context API** (gerenciamento de estado de autenticação)

---

## 📁 Arquivos importantes

| Arquivo                        | Descrição                              |
|-------------------------------|----------------------------------------|
| `context/AuthContext.tsx`     | Contexto global de autenticação        |
| `constants/theme.ts`          | Cores, espaçamentos, tipografia        |
| `constants/mockData.ts`       | Dados fictícios de notícias/usuários   |
| `components/shared.tsx`       | Componentes reutilizáveis              |
