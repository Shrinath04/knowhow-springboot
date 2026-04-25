-- KnowHow Database Schema (MySQL)
-- Run this manually if you prefer explicit setup over ddl-auto=update

CREATE DATABASE IF NOT EXISTS knowhow_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE knowhow_db;

CREATE TABLE IF NOT EXISTS users (
  id       BIGINT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100)  NOT NULL,
  email    VARCHAR(150)  NOT NULL UNIQUE,
  password VARCHAR(255)  NOT NULL
);

CREATE TABLE IF NOT EXISTS questions (
  id       BIGINT AUTO_INCREMENT PRIMARY KEY,
  pqid     BIGINT        NOT NULL UNIQUE,
  question TEXT          NOT NULL,
  subject  VARCHAR(20)   NOT NULL
    CHECK (subject IN ('PHYSICS','MATHEMATICS','ENGLISH','CHEMISTRY','BOTANY','ZOOLOGY','COMPUTER'))
);

CREATE TABLE IF NOT EXISTS answers (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  answer_text TEXT    NOT NULL,
  question_id BIGINT  NOT NULL,
  CONSTRAINT fk_answers_question FOREIGN KEY (question_id)
    REFERENCES questions(id) ON DELETE CASCADE
);
