# ⚡ Ponto Ligeirinho

Sistema moderno de **Registro de Entrada de Funcionários** com tema **Dark Mode premium** (preto + amarelo vibrante).

Construído com **Vite + React + TypeScript + Tailwind CSS + Firebase Firestore**.

![Screenshot](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge)

---

## ✨ Funcionalidades

- 🕐 **Relógio em tempo real** no cabeçalho
- 📝 **Registro de chegada** com modal intuitivo
- 📅 **Calendário interativo** com navegação mensal
- 🔄 **Sincronização em tempo real** com Firebase (onSnapshot)
- 🍽️ **Controle de comida** (checkbox "Trouxe Comida?")
- 📱 **Responsivo** — funciona em desktop e mobile
- 🎨 **Tema cyberpunk** — preto profundo com amarelo vibrante

---

## 🚀 Como Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- Uma conta no [Firebase](https://console.firebase.google.com/)

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/pontoligeirinho.git
cd pontoligeirinho
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure o Firebase

1. Acesse o [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto (ou selecione um existente)
3. Vá em **Configurações do Projeto > Geral**
4. Em "Seus apps", clique em **Web** (`</>`) e registre um app
5. Copie os valores do `firebaseConfig`
6. No painel lateral, acesse **Firestore Database** e crie um banco de dados

### 4. Crie o arquivo `.env.local`

Copie o `.env.example` e preencha com suas credenciais:

```bash
cp .env.example .env.local
```

Preencha as variáveis:

```env
VITE_FIREBASE_API_KEY=sua-api-key
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 5. Rode o projeto

```bash
npm run dev
```

O sistema estará disponível em `http://localhost:5173`

> **Nota:** Na primeira execução, o sistema criará automaticamente 4 funcionários fictícios (Ana Silva, Carlos Souza, Beatriz Santos, João Oliveira) se a coleção `funcionarios` estiver vazia no Firestore.

---

## 🌐 Deploy na Vercel

1. Faça push do código para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Nas **Environment Variables**, adicione todas as variáveis do `.env.local`
4. Clique em **Deploy**

---

## 📁 Estrutura do Projeto

```
pontoligeirinho/
├── index.html              # HTML principal com Google Fonts
├── .env.example            # Template de variáveis de ambiente
├── tailwind.config.js      # Configuração do Tailwind CSS v3
├── postcss.config.js       # PostCSS + Autoprefixer
├── vite.config.ts          # Configuração do Vite
├── package.json
├── src/
│   ├── main.tsx            # Entry point React
│   ├── App.tsx             # Componente principal (orquestra tudo)
│   ├── index.css           # Estilos globais (tema escuro)
│   ├── firebase.ts         # Configuração isolada do Firebase
│   ├── types.ts            # Tipos TypeScript (Funcionario, Registro)
│   ├── services/
│   │   └── firestore.ts    # CRUD + onSnapshot + seed
│   └── components/
│       ├── Header.tsx       # Cabeçalho com relógio
│       ├── BotaoRegistrar.tsx # Botão "Registrar Chegada"
│       ├── RegistroModal.tsx  # Modal de registro
│       ├── Calendario.tsx     # Calendário mensal interativo
│       └── ListaRegistros.tsx # Lista de registros do dia
└── public/
    └── favicon.svg         # Ícone do app
```

---

## 🛠️ Tecnologias

| Tecnologia | Versão |
|-----------|--------|
| React | 19+ |
| TypeScript | 5+ |
| Vite | 6+ |
| Tailwind CSS | 3 |
| Firebase | 11+ |
| Lucide React | Ícones |

---

## 📄 Licença

MIT
