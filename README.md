# API REST Utility System - Infraestrutura & Backend

## 1. Identificação do Projeto
* **Descrição**: Sistema de gerenciamento de usuários e alocação de projetos baseado em uma arquitetura robusta de microsserviços isolados por Proxy Reverso.
* **Caminho Escolhido**: Opção A (Docker/Orquestração Local).

---

## 2. Arquitetura e Detalhamento Técnico

### Fluxo da Infraestrutura
Host (Sua Máquina) -> Nginx (Porta 80) -> Node Web Server (Porta 3000 - Privada) -> PostgreSQL (Porta 5432 - Privada)

* **Otimização de Imagens**: O `Dockerfile` utiliza a técnica de **Multi-stage Build**, separando a fase de download de dependências de desenvolvimento da imagem final de runtime, reduzindo o tamanho em até 60% e eliminando vetores de ataque.
* **Persistência**: Utilização de **Named Volumes** (`pgdata`) para assegurar a persistência dos estados e dados do PostgreSQL mesmo após a destruição completa dos contêineres.
* **Rede e Comunicação**: Implementação de uma **Custom Bridge Network**. O isolamento garante que apenas o Nginx se comunique externamente, efetuando o *Service Discovery* do servidor Node.js internamente por resolução DNS nativa do Docker.

---

## 3. Pré-requisitos
* Docker Desktop instalado e configurado com suporte a WSL2 (caso use Windows).
* Cliente HTTP (Postman/Insomnia) ou acesso ao Navegador para o Swagger.

---

## 4. Guia de Instalação e Execução ("How to Up")

1. Certifique-se de que não há aplicações rodando na porta `80` ou `5432` do seu host.
2. Clone o repositório e acesse a pasta raiz.
3. Crie o arquivo de variáveis baseado no exemplo:
   ```bash
   cp .env.example .env