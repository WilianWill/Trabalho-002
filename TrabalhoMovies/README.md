# TrabalhoMovies

Uma aplicação web moderna para explorar filmes populares, com tela de login, autenticação de usuários, visualização de detalhes dos filmes em modal e carregamento dinâmico.

## Funcionalidades

- **Login seguro**: Apenas usuários cadastrados podem acessar a Home.
- **Home com filmes populares**: Lista de filmes exibida de forma dinâmica e responsiva.
- **Modal de detalhes**: Clique em um filme para ver informações detalhadas em um modal estilizado.
- **Loading animado**: Feedback visual durante o carregamento dos filmes.
- **Filmes diferentes a cada recarregamento**: Sempre uma nova seleção de filmes populares.

## Tecnologias Utilizadas

- HTML5, CSS3 (moderno e responsivo)
- JavaScript (ES6+)
- Vite (dev server)
- TMDB API (filmes populares)

## Estrutura do Projeto

```
TrabalhoMovies/
├── index.html
├── package.json
├── public/
│   ├── pages/
│   │   ├── Login.html
│   │   └── Home.html
│   ├── styles/
│   │   ├── styles.css
│   │   └── modal.css
├── src/
│   ├── main.js
│   ├── DB/
│   │   └── FecthMovies.js
│   ├── utils/
│   │   ├── displayMovies.js
│   │   ├── loading.js
│   │   └── validateForm.js
```

## Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse no navegador:
   ```
   http://localhost:5173/pages/Login.html
   ```

## Personalização

- Edite os arquivos CSS em `public/styles/` para mudar o visual.
- Adicione novos usuários no array `classMates` em `validateForm.js`.
- Modifique o layout dos cards de filmes em `displayMovies.js`.

## Créditos

- [TMDB API](https://www.themoviedb.org/documentation/api) para dados dos filmes.
- Projeto desenvolvido por Wilian LIMA

---

Sinta-se livre para contribuir, sugerir melhorias ou personalizar para seu uso!
