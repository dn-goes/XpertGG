# XpertGG - Plataforma de Gerenciamento de Jogos

Desenvolvido por Daniel

## Sobre o Projeto

XpertGG é uma plataforma web para gerenciamento de jogos, cadastros de usuários e administração de catálogo de jogos. O sistema permite o registro de usuários, gerenciamento de jogos e interface administrativa.

## Diagrama de Classes

```mermaid
classDiagram
    class Usuario {
        +id: Integer
        +nome: String
        +email: String
        +senha: String
        +bio: String
        +create()
        +update()
        +delete()
    }

    class Jogo {
        +id: Integer
        +titulo: String
        +descricao: String
        +categoria: String
        +preco: Decimal
        +create()
        +update()
        +delete()
    }

    class Cadastro {
        +id: Integer
        +usuarioId: Integer
        +jogoId: Integer
        +data: Date
        +create()
        +delete()
    }

    Usuario "1" -- "*" Cadastro
    Jogo "1" -- "*" Cadastro
```

## Diagrama de Casos de Uso

```mermaid
graph TD
    Usuario[Usuário] --> Login[Fazer Login]
    Usuario --> Cadastro[Criar Conta]
    Usuario --> VerJogos[Visualizar Jogos]
    Usuario --> VerPerfil[Visualizar Perfil]
    
    Admin[Administrador] --> GerenciarJogos[Gerenciar Jogos]
    Admin --> GerenciarUsuarios[Gerenciar Usuários]
    Admin --> GerenciarCadastros[Gerenciar Cadastros]
    
    GerenciarJogos --> AdicionarJogo[Adicionar Jogo]
    GerenciarJogos --> EditarJogo[Editar Jogo]
    GerenciarJogos --> RemoverJogo[Remover Jogo]
```

## Tecnologias Utilizadas

- Node.js
- Express.js
- Sequelize ORM
- MySQL/MariaDB
- EJS (Template Engine)
- Bootstrap
- Express Session

## Como Executar o Projeto

### Pré-requisitos

- Node.js instalado
- MySQL/MariaDB instalado
- NPM ou Yarn

### Configuração

1. Clone o repositório:
```bash
git clone [URL_DO_REPOSITORIO]
cd XpertGG
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o banco de dados:
- Crie um banco de dados MySQL
- Atualize as configurações em `database/database.js`

4. Inicie o servidor:
```bash
npm run dev
```

O projeto estará disponível em `http://localhost:3000`

## Estrutura do Projeto

```
XpertGG/
├── admin/              # Rotas administrativas
├── d_Cadastro/        # Controlador e modelo de cadastros
├── d_Jogos/          # Controlador e modelo de jogos
├── d_Usuario/        # Controlador e modelo de usuários
├── database/         # Configuração do banco de dados
├── public/           # Arquivos estáticos (CSS, JS, imagens)
├── views/            # Templates EJS
└── index.js         # Arquivo principal da aplicação
```

## Funcionalidades

- Autenticação de usuários
- Gerenciamento de jogos
- Cadastro de usuários
- Painel administrativo
- Visualização de catálogo
- Perfis de usuário

## Rotas Principais

- `/` - Página inicial
- `/login` - Página de login
- `/cadastro` - Página de cadastro
- `/admin` - Painel administrativo
- `/jogos` - Catálogo de jogos
- `/usuario` - Perfil do usuário

## Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Faça commit das mudanças
4. Push para a branch
5. Abra um Pull Request

## Autor

Daniel

## Licença

Este projeto está sob a licença MIT.

---
Desenvolvido como parte do projeto XpertGG © 2025