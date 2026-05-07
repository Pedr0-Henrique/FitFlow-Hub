# 💪 FitFlow Hub

Uma plataforma moderna e responsiva para academia e fitness, desenvolvida com tecnologias de ponta para oferecer uma experiência de usuário excepcional.

## ✨ Características

- **Design Moderno**: Interface limpa e intuitiva construída com React + TypeScript
- **UI Components Avançados**: Biblioteca completa de componentes reutilizáveis usando shadcn/ui e Radix UI
- **Animações Fluidas**: Efeitos visuais elegantes com Framer Motion
- **Responsivo**: Totalmente adaptável para dispositivos móveis, tablets e desktops
- **Otimizado**: Construído com Vite para máximo desempenho
- **Type-Safe**: TypeScript em todo o projeto para maior confiabilidade
- **Testes**: Suite de testes com Vitest

## 🚀 Tecnologias

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultrarrápido
- **TailwindCSS** - Utilitários de CSS
- **Framer Motion** - Animações
- **React Router** - Navegação
- **React Query** - Gerenciamento de dados

### UI & Componentes
- **shadcn/ui** - Componentes acessíveis reutilizáveis
- **Radix UI** - Primitivos de UI sem estilo
- **Lucide React** - Ícones

### Ferramentas & Testing
- **ESLint** - Linting
- **Vitest** - Testing framework
- **Bun** - Package manager

## 📋 Pré-requisitos

- Node.js 18+ ou Bun
- npm, yarn, pnpm ou bun como gerenciador de pacotes

## 🔧 Instalação

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd fitflow-hub
```

2. **Instale as dependências**
```bash
bun install
# ou
npm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
bun run dev
# ou
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## 📦 Scripts Disponíveis

- `bun run dev` - Inicia servidor de desenvolvimento com hot reload
- `bun run build` - Cria build otimizado para produção
- `bun run build:dev` - Cria build em modo desenvolvimento
- `bun run preview` - Visualiza o build de produção localmente
- `bun run lint` - Executa validação ESLint
- `bun run test` - Executa testes uma única vez
- `bun run test:watch` - Executa testes em modo watch

## 📁 Estrutura do Projeto

```
fitflow-hub/
├── src/
│   ├── components/
│   │   ├── site/              # Componentes específicos do site
│   │   │   ├── Hero.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Plans.tsx
│   │   │   ├── Activities.tsx
│   │   │   ├── Enrollment.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/                # Componentes UI reutilizáveis
│   │   └── NavLink.tsx
│   ├── pages/                 # Páginas da aplicação
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilitários e helpers
│   ├── assets/                # Imagens e arquivos estáticos
│   ├── test/                  # Testes unitários
│   ├── App.tsx                # Componente raiz
│   ├── main.tsx               # Ponto de entrada
│   └── index.css              # Estilos globais
├── public/                    # Arquivos públicos
├── index.html                 # HTML principal
├── vite.config.ts             # Configuração Vite
├── tailwind.config.ts         # Configuração TailwindCSS
├── tsconfig.json              # Configuração TypeScript
├── vitest.config.ts           # Configuração Vitest
└── package.json               # Dependências do projeto
```

## 🎨 Componentes Disponíveis

A aplicação inclui uma biblioteca completa de componentes UI:

- Accordion, Alert, Avatar, Badge
- Button, Calendar, Card, Carousel
- Checkbox, Collapsible, Command, Context Menu
- Dialog, Drawer, Dropdown Menu, Form
- Hover Card, Input, Label, Menubar
- Navigation Menu, Pagination, Popover, Progress
- Radio Group, Scroll Area, Select, Separator
- Sheet, Sidebar, Skeleton, Slider
- Switch, Table, Tabs, Textarea
- Toggle, Tooltip, e muito mais!

## 🌐 Roteamento

A aplicação utiliza React Router com as seguintes rotas:

- `/` - Página inicial
- `*` - Página 404 (Not Found)

Para adicionar novas rotas, edite [src/App.tsx](src/App.tsx#L14).

## 🧪 Testes

Execute os testes com:

```bash
bun run test
```

Os testes estão localizados em [src/test/](src/test/) e podem ser executados em modo watch:

```bash
bun run test:watch
```

## 🚀 Deploy

### Build de Produção

```bash
bun run build
```

Os arquivos compilados estarão em `dist/`

### Verificar Build Localmente

```bash
bun run preview
```

## 📱 Responsividade

O projeto é totalmente responsivo e testado para:
- 📱 Smartphones (320px+)
- 📱 Tablets (768px+)
- 🖥️ Desktops (1024px+)
- 🖥️ Grandes telas (1440px+)

## 🎯 Features Principais

### 1. **Hero Section**
Seção inicial impressionante com imagens de fundo e gradientes

### 2. **Navbar**
Navegação intuitiva com links para as principais seções

### 3. **Planos**
Apresentação de planos de academia

### 4. **Atividades**
Galeria de atividades e aulas disponíveis

### 5. **Inscrição**
Formulário de inscrição para novos membros

### 6. **Footer**
Rodapé com informações complementares

## 🔐 Segurança

- TypeScript garante segurança de tipos
- ESLint previne padrões de código inseguros
- Componentes reutilizáveis reduzem bugs
- Testes automatizados validam funcionalidades

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT.


