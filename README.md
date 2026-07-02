# Music Ministry - Sistema de Gerenciamento de Louvor 🎶

O **Music Ministry** é um sistema completo desenvolvido para auxiliar igrejas e ministérios de louvor no gerenciamento de escalas, repertórios e controle de membros. Com uma interface moderna, o sistema divide o acesso entre Administradores (Líderes) e Usuários (Membros), garantindo organização e segurança para as atividades do ministério.

---

## 📋 Funcionalidades do Sistema

### 1. Autenticação e Perfis (RBAC - Role Based Access Control)
O sistema possui controle de acesso por perfis, garantindo que as ações sensíveis sejam feitas apenas pelos responsáveis.
- **Admin (Líder):** Tem acesso irrestrito. Pode criar, editar e excluir qualquer escala, qualquer música do repertório, e gerenciar qualquer membro do sistema. Além disso, pode promover outros membros a Administrador.
- **Member (Membro/Músico):** Possui acesso restrito. Pode visualizar as escalas e repertórios. Pode adicionar suas próprias músicas ao repertório (editando e excluindo as que ele próprio criou) e pode editar exclusivamente o seu próprio perfil para sinalizar as suas datas indisponíveis.

### 2. Gestão de Integrantes (Músicos)
Permite o cadastro completo de todos os membros do ministério.
- **Cadastro Detalhado:** Nome, Instrumento Principal, Telefone, E-mail e Data de Nascimento.
- **Calendário Dinâmico de Indisponibilidade:** Cada integrante pode clicar nos dias de um calendário interativo para marcar os dias em que **não** poderá participar das escalas (viagens, trabalho, etc.).

### 3. Gestão de Repertório
Um local centralizado para armazenar todas as músicas tocadas no ministério.
- **Cadastro de Músicas:** Adição de Título, Artista/Banda, Tom Original, Tom Ministrado, Link para Cifra e Link para Áudio (YouTube/Spotify).
- **Controle de Propriedade:** Cada música fica registrada no nome de quem a cadastrou, permitindo edição descentralizada sem perder o controle das versões oficiais.

### 4. Gerador de Escalas e Eventos
A principal funcionalidade para organizar os cultos e ensaios.
- **Criação de Eventos:** Define o Tipo de Culto (Jovens, Domingo, Mulheres, etc.), Data, Horário e Local.
- **Bloqueio Inteligente:** Ao selecionar a data do culto, o sistema **bloqueia automaticamente** a seleção de músicos que marcaram aquela data como "Indisponível" no calendário deles, evitando furos na escala.
- **Associação de Músicos e Repertório:** Seleciona com um clique os músicos escalados e as músicas que serão tocadas.

### 5. Detector de Tom e Afinador (Extras)
Ferramentas úteis para o ensaio e momento de ministração.
- Auxilia músicos a encontrarem o tom da música ou a afinarem seus instrumentos rapidamente via microfone.

---

## 🔑 Instruções de Login e Cadastro de Perfis

O sistema utiliza o Firebase Authentication para a criação de contas de forma segura (E-mail e Senha). Siga as instruções abaixo para começar a utilizar o sistema:

### Como funciona o registro do 1º Administrador?
O sistema possui uma regra inteligente de inicialização no Backend:
1. **O primeiro usuário a criar uma conta no sistema será promovido automaticamente a Administrador (`admin`).**
2. Se você é o líder do ministério, seja o primeiro a acessar a tela "Ainda não tem conta? Cadastre-se" e crie sua conta. Você terá acesso total automaticamente.
3. Para adicionar novos líderes (Admins), basta acessar o seu perfil (clicando no seu nome no canto superior direito), selecionar **Gerenciar Usuários** e promover os perfis desejados de "Member" para "Admin".

### Como registrar os Músicos (Membros)?
Todos os usuários que criarem contas **após o primeiro usuário** receberão automaticamente o perfil de Membro (`member`). 
1. Peça aos seus músicos para acessarem a página inicial do sistema.
2. Eles devem clicar em "Cadastre-se", preencher e-mail e senha.
3. Após o login, o sistema vinculará as ações deles ao perfil de membro (eles não verão botões de criar Escalas, por exemplo).

### Passo a Passo para o Músico vincular suas "Datas Indisponíveis":
1. O músico faz o **Login** no sistema.
2. O Líder (Admin) deve ter criado um "Card de Integrante" para este músico na aba **Músicos**.
3. Quando o músico clicar para editar o integrante, o sistema vinculará o card de integrante à conta dele (via ID de usuário).
4. No modal de edição, haverá um **Calendário**. Basta o músico clicar nos dias em que não estará disponível. A cor mudará indicando o bloqueio.
5. Clicar em "Salvar Alterações". O Líder não conseguirá mais escalá-lo naquelas datas específicas.

---

## 🛠️ Tecnologias Utilizadas
- **Frontend:** React, TypeScript, TailwindCSS (com estilização Glassmorphism), Vite e Lucide-React para ícones.
- **Backend:** Node.js, Express e Firebase Admin SDK.
- **Banco de Dados & Autenticação:** Firebase Cloud Firestore (NoSQL) e Firebase Auth.

---

*Documentação gerada pelo Music Ministry App.*
