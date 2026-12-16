# Kitsu Front

## Tecnologias

![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)
![Node.js 26.15.0](https://img.shields.io/badge/Node.js-26.15.0-339933?logo=nodedotjs&logoColor=white)
![nginx 1.30.9](https://img.shields.io/badge/nginx-1.30.9-009639?logo=nginx&logoColor=white)
![Docker Compose](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

## Descrição

Frontend do desafio Kitsu. A interface é React e consulta o backend [desafio-kitsu-backend](https://github.com/Peter-son/desafio-kitsu-backend). O navegador fala só com este site. As chamadas da interface saem em `/desafio`.

## Funcionalidades

- consulta de um anime, um mangá ou um episódio pelo identificador;
- listas de animes e mangás em alta;
- filtro de anime ou mangá;
- relatório dos itens mais pesquisados.

A consulta por identificador entra no relatório. As listas em alta e o filtro não entram.

## Execução

É preciso ter o Docker e o Docker Compose. Node local não é necessário.

A API vem do projeto [desafio-kitsu-backend](https://github.com/Peter-son/desafio-kitsu-backend). Com ela no ar, suba este frontend:

```bash
docker compose up
```

O site abre em http://127.0.0.1:3000. Esse comando sobe o Vite com a pasta do projeto montada no container. Salvar um arquivo atualiza a página no navegador, sem outro comando e sem reconstruir a imagem.

Na primeira subida o container instala as dependências. Nas seguintes ele reutiliza essa instalação, até o `package-lock.json` mudar.

Os valores padrão publicam a porta 3000 e apontam o container para a API em `http://host.docker.internal:8080`. Para mudar a porta do site, copie o exemplo e edite:

```bash
cp .env.example .env
```

`FRONTEND_PORT` não pode ser `8080`, `5432` nem a porta da API.

## Telas

### Início

Rota `/`.

Lista as consultas do site. Cada linha abre a tela daquela consulta.

![Tela inicial, com a lista de consultas](docs/telas/inicio.png)

### Animes em alta

Rota `/animes`.

Mostra os animes mais populares. O card traz o tipo, o título, a nota e um trecho da sinopse. Clicar no card abre o anime. A lista oferece 10, 15 ou 20 itens por página, com `page[offset]` a partir de 0. Sem parâmetros, a página inicial traz 10 itens.

![Lista de animes em alta](docs/telas/animes.png)

### Anime

Rota `/animes/{id}`.

Busca um anime pelo identificador e mostra os dados dele. Essa consulta entra no relatório de pesquisas.

![Detalhe de um anime](docs/telas/anime.png)

### Mangás em alta

Rota `/mangas`.

Mostra os mangás mais populares, no mesmo formato da lista de animes, com a mesma paginação.

![Lista de mangás em alta](docs/telas/mangas.png)

### Mangá

Rota `/mangas/{id}`.

Busca um mangá pelo identificador e mostra os dados dele. Essa consulta também entra no relatório.

![Detalhe de um mangá](docs/telas/manga.png)

### Filtro

Rota `/filtrar`.

Escolhe anime ou mangá, um atributo e um valor. O GIF percorre as opções dos dois tipos. Quando o atributo tem lista, o valor também vira uma lista. O resultado usa a mesma paginação das listas em alta. Essa consulta não entra no relatório.

![Opções do filtro de anime e de mangá](docs/telas/filtro.gif)

### Episódio

Rota `/episodios/{id}`.

Busca um episódio pelo identificador e mostra o que a API devolve. Essa consulta entra no relatório.

![Detalhe de um episódio](docs/telas/episodio.png)

### Pesquisas

Rota `/pesquisas`.

Lista o que já foi aberto pelo identificador, com título, tipo e recorrência. Listas em alta e filtro não aparecem aqui.

![Relatório de itens pesquisados](docs/telas/pesquisas.png)

## Testes

Na raiz deste projeto, o comando abaixo instala as dependências, roda os testes, o lint e o build com Node 26.15.0. Não precisa de Node instalado na máquina.

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:26.15.0-alpine sh -c "npm ci && npm test && npm run lint && npm run build && npm audit --audit-level=moderate"
```
