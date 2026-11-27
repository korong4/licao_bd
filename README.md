# Catálogo de Jogos Clássicos

Projeto de Desenvolvimento Web (IFSP Salto): formulário → API Express → MySQL → galeria de cards.

## Modelo relacional

```
OBRAS (id PK, titulo, descricao, imagem, desc_imagem, criado_em)
```

```mermaid
erDiagram
    OBRAS {
        INT_UNSIGNED id PK "AUTO_INCREMENT"
        VARCHAR_150   titulo      "NOT NULL"
        TEXT          descricao   "NOT NULL"
        VARCHAR_1000  imagem      "NOT NULL (link da imagem)"
        VARCHAR_255   desc_imagem "NOT NULL (alt da imagem)"
        TIMESTAMP     criado_em   "DEFAULT CURRENT_TIMESTAMP"
    }
```

| Campo do formulário | Atributo da classe `ObraDeArte` | Coluna em `obras` |
|---|---|---|
| `#titulo` | `titulo` | `titulo` |
| `#paragrafo` | `descricao` | `descricao` |
| `#imagem` | `imagem` | `imagem` |
| `#descricao` | `descImagem` | `desc_imagem` |

## Como rodar

1. Criar o banco: `mysql -u root -p < banco.sql`
2. Instalar dependências: `npm install`
3. Iniciar: `npm start`
4. Abrir <http://localhost:3000>

A conexão (usuário `root`, senha `ifsp`, banco `temp`) está no começo do `index.js`.

## Estrutura

```
index.js        servidor Express + rotas GET/POST /api/lista (MySQL)
banco.sql       criação do banco e da tabela obras
site/           arquivos estáticos (index.html, fomrs.html, script.js, formulario.js, style.css)
```
