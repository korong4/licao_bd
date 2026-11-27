-- ============================================================
-- Banco de dados do Catálogo de Jogos Clássicos
-- Execute no MySQL:  mysql -u root -p < banco.sql
--
-- ATENÇÃO: este script apaga a tabela "obras" e a recria vazia.
-- Cards cadastrados pelo formulário serão perdidos se você rodar de novo.
-- ============================================================

CREATE DATABASE IF NOT EXISTS temp
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE temp;

DROP TABLE IF EXISTS obras;

-- ------------------------------------------------------------
-- Modelo relacional:
--   OBRAS (id PK, titulo, descricao, imagem, desc_imagem, criado_em)
--
-- Correspondência com a classe ObraDeArte (formulario.js):
--   titulo      <- input    #titulo     (nome do jogo)
--   descricao   <- textarea #paragrafo  (sobre o jogo)
--   imagem      <- input    #imagem     (link/caminho da imagem de capa)
--   desc_imagem <- input    #descricao  (descrição da imagem = descImagem)
-- ------------------------------------------------------------
CREATE TABLE obras (
    id          INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    titulo      VARCHAR(150)  NOT NULL,
    descricao   TEXT          NOT NULL,
    imagem      VARCHAR(1000) NOT NULL,
    desc_imagem VARCHAR(255)  NOT NULL,
    criado_em   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB;
