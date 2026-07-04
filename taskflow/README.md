# TaskFlow

Aplicação local em HTML, CSS e JavaScript puro, inspirada nas telas de referência do projeto.

## Funcionalidades

- Cadastro de empresas e usuários.
- Login e autenticação simulada com persistência local da sessão visual.
- Criação, edição visual e exclusão simulada de tarefas.
- Atribuição de tarefas para um ou mais membros.
- Definição de prazo, prioridade, status e etiquetas.
- Comentários e anexos representados na visão de detalhes.
- Notificações quando uma tarefa é atribuída ao usuário.
- Dashboard com indicadores de produtividade e desempenho.
- Controle de acesso por perfis: Administrador, Gerente, Líder e Membro.
- Busca por título e filtros por responsável, status, prioridade, prazo, etiquetas e departamento.

## Estrutura

- `index.html` - interface principal.
- `styles.css` - layout e identidade visual.
- `app.js` - dados locais, filtros e interações.

## Como executar

1. Abra `taskflow/index.html` no navegador, ou
2. Sirva a pasta com um servidor estático local.

## Observações

- A aplicação funciona sem backend.
- Os fluxos de autenticação, permissão e notificações são simulados no frontend para permitir testes locais rápidos.
