---
title: "Link Shortener API"
description: "REST API to create and manage short links, with JWT auth, refresh tokens, password reset by email and visit counters."
descriptionPt: "API REST para criar e gerenciar links curtos, com autenticação JWT, refresh token, redefinição de senha por e-mail e contador de visitas."
highlights:
  - "access token plus refresh token in an httpOnly cookie"
  - "password reset by email with a single-use token"
  - "rate limiting, pagination, search and visit counters"
  - "integration tests against a separate database"
highlightsPt:
  - "access token e refresh token em cookie httpOnly"
  - "redefinição de senha por e-mail com token de uso único"
  - "rate limiting, paginação, busca e contador de visitas"
  - "testes de integração com banco separado"
url: "https://github.com/smkhb/link-short-api"
repo: "https://github.com/smkhb/link-short-api"
year: 2026
tags: ["fastify", "typescript", "postgresql", "drizzle"]
featured: true
order: 2
---

Built with Fastify 5, TypeScript, Drizzle ORM and PostgreSQL. Users register, log in, create short links and manage their own links. Includes ownership checks, single-use reset tokens, Vitest tests and an interactive Scalar API reference.
