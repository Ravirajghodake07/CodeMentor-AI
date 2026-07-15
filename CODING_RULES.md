# 🚀 CodeMentor AI - Coding Rules

These rules must be followed throughout the entire project.

Read this file before generating or modifying any code.

---

# General Rules

- Use JavaScript only.
- Do not use TypeScript.
- Follow clean architecture.
- Write production-quality code.
- Keep code modular.
- Keep files small.
- Use meaningful names.
- Avoid duplicated logic.

---

# Backend Rules

Architecture

Routes

↓

Controllers

↓

Services

↓

Repositories

↓

Prisma

↓

Database

Controllers must only:

- Receive request
- Call service
- Return response

Never write business logic inside controllers.

Business logic belongs inside services.

Database queries belong inside repositories.

---

# Folder Rules

Never create unnecessary folders.

Follow this structure.

backend

```
src

controllers

middlewares

repositories

routes

services

utils

validations

config

app.js

server.js
```

Frontend

```
src

components

common

layout

review

pages

auth

dashboard

review

history

profile

hooks

context

services

utils

lib
```

---

# Naming Rules

Use

camelCase

for

Variables

Functions

Hooks

Example

```
getUserProfile

createReview

reviewService

reviewRepository
```

Components

Use

PascalCase

```
Navbar

ReviewCard

CodeEditor

LoginPage
```

Files

```
auth.service.js

review.controller.js

review.repository.js

review.routes.js
```

---

# API Rules

Always return

```
{
    success: true,
    message: "...",
    data: ...
}
```

Errors

```
{
    success: false,
    message: "..."
}
```

Never return raw database objects.

---

# Validation

Use Zod.

Every POST

PUT

PATCH

request should be validated.

Never trust user input.

---

# Authentication

Use JWT.

Hash passwords using bcrypt.

Store JWT in localStorage.

Use Axios Interceptors.

Protect frontend routes.

Protect backend routes.

---

# Database Rules

Use Prisma ORM.

Never write raw SQL.

Keep repositories responsible for database access.

---

# Frontend Rules

Use React Functional Components.

Use Hooks only.

Never use Class Components.

Use reusable components.

Avoid duplicate JSX.

---

# React Query

Use React Query for

GET requests.

Use Mutations for

POST

PUT

DELETE.

Avoid unnecessary useEffect.

---

# Axios

Create only one Axios instance.

Use interceptors.

Automatically attach JWT.

---

# Tailwind Rules

Prefer utility classes.

Avoid inline CSS.

Use responsive design.

Keep spacing consistent.

Rounded corners

Smooth transitions

Minimal animations

---

# Theme

Dark theme only.

Background

```
#0A0A0A
```

Navbar

```
#111827
```

Cards

```
#18181B
```

Border

```
#27272A
```

Primary Text

```
#F4F4F5
```

Secondary Text

```
#A1A1AA
```

Accent

```
#3B82F6
```

---

# UI Rules

No sidebar.

Use Navbar.

Keep UI minimal.

Inspired by

ChatGPT

VS Code

Cursor

No excessive gradients.

No glassmorphism.

No unnecessary animations.

---

# AI Review

Never display AI as chat.

Display review inside sections.

Example

```
Overall Score

Strengths

Issues

Performance

Security

Best Practices

Refactored Code

Explanation
```

---

# Error Handling

Always use try/catch.

Create reusable AppError class.

Use global error middleware.

Never expose stack traces.

---

# Code Quality

Use async/await.

No callback hell.

Keep functions under approximately 50 lines where practical.

Split reusable logic.

Prefer readability over clever code.

---

# Git Rules

Each completed phase

↓

Commit

↓

Push GitHub

Commit messages

```
Project setup

Authentication

Dashboard

AI Review

History

Deployment
```

---

# Before Writing Code

Always read

PROJECT_SPEC.md

and

CODING_RULES.md

before making changes.

Do not invent new architecture.

Do not create unnecessary dependencies.

Do not simplify implementation.

Write production-quality code.

When finished, explain every file created or modified.