# 🏎️ F1 Minimal API

🚀 Uma API minimalista e performática para consultar dados da Fórmula 1, construída com **Node.js** e **Fastify**.

## 🧠 Arquitetura Cognitiva (Visão 2050)

Este projeto foi desenvolvido seguindo os princípios de **Programação Orientada a Estado** e **Sistemas Preditivos**:
- **Minimalismo**: Foco total na performance e baixa latência.
- **Observabilidade**: Logs estruturados integrados nativamente com Fastify.
- **Escalabilidade**: Estrutura pronta para expansão de endpoints e integração quântica híbrida (simulação de estratégias de corrida).

## 🛠️ Tecnologias

- **Node.js**: Runtime core.
- **Fastify**: Framework de altíssima performance para Node.js.
- **@fastify/cors**: Middleware para segurança e acesso cross-origin.

## 📂 Estrutura do Projeto

```
f1-api/
├── src/
│   ├── server.js    # Ponto de entrada e rotas
│   └── data.js      # Mock de dados (Teams & Drivers)
├── package.json     # Configurações e dependências
└── README.md        # Documentação
```

## 🚀 Como Executar

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o servidor:**
   ```bash
   npm start
   ```
   *O servidor estará rodando em `http://localhost:3333`*

## 📌 Endpoints

- `GET /`: Health check.
- `GET /teams`: Lista todas as equipes.
- `GET /drivers`: Lista todos os pilotos.
- `GET /drivers/filter?team=McLaren`: Filtra pilotos por equipe.
- `GET /drivers/:id`: Detalhes de um piloto específico.

---

> "O futuro da programação não é escrever mais código. É pensar melhor e corrigir antes de quebrar." 
> — *Arquitetura 2050*
