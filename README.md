# 🥗 Cardápio Web - Frontend Mobile/Desktop

Interface client-side moderna e responsiva para visualização e gerenciamento em tempo real do cardápio de um restaurante. O projeto foi construído focando em uma experiência fluida para o usuário (UX) e forte consistência de dados.

### 🔗 Links Importantes
* **Repositório do Backend (API):** https://github.com/dev-CarlosAndrey/backend-crud-ia

### 🛠️ Tecnologias e Bibliotecas Utilizadas
* **React 18** (Componentização funcional e Hooks)
* **TypeScript** (Tipagem estática e segurança em tempo de compilação)
* **Tailwind CSS & Camada Backdrop-blur** (Estilização utilitária e efeitos visuais modernos)
* **Axios** (Cliente HTTP para consumo da API)
* **Lucide React / Ícones** (Feedback visual)

### 🚀 Funcionalidades Implementadas e Evolução
* **Grid Dinâmica e Responsiva:** Exibição dos pratos do cardápio adaptável para dispositivos móveis e desktops.
* **Modal Avançado de Cadastro/Edição (`FoodModal`):** Formulário híbrido reaproveitado tanto para a criação de novos itens quanto para a edição de itens existentes (`editingFood`), otimizando o ciclo de vida do componente.
* **Validação de Formulário Local:** Sistema de captura de erros com estados dedicados que impede o envio de dados inválidos à API, limpando as mensagens de erro assim que o usuário corrige o input.
* **Refatoração para Imagens Opcionais (Evolução Técnica):** Inicialmente, o sistema exigia obrigatoriamente a URL da imagem. Após testes de usabilidade, a regra de negócio foi alterada: o campo tornou-se opcional. Tratamos o cenário no TypeScript usando *Optional Chaining* (`formData.imageUrl?.trim() || ''`) para evitar exceções de propriedades indefinidas (`ts(18048)`), garantindo o envio de uma string limpa ou vazia para o servidor.
* **Suporte a Dark Mode:** Classes utilitárias estruturadas para transição nativa entre temas claro e escuro.

### 📂 Estrutura de Pastas do Projeto
```text
src/
├── assets/          # Imagens e placeholders estáticos
├── components/      # Componentes reutilizáveis (FoodModal, Card, etc.)
├── services/        # Configuração do Axios e chamadas de API
├── hooks/           # Hooks desenvolvidos para melhorar e facilitar
├── types/           # Interfaces TypeScript (Definição do contrato FoodData)
├── App.tsx          # Componente principal e controle de estados centrais
└── main.tsx         # Ponto de entrada da aplicação