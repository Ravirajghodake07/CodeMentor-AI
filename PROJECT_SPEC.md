# 🤖 CodeMentor AI

> AI-Powered Code Review Platform for Developers

---

# 📌 Project Overview

CodeMentor AI is a full-stack web application where developers can paste source code, select a programming language, and receive an AI-powered professional code review.

Unlike a chatbot, the application presents the review in a structured report with suggestions, improvements, performance analysis, security checks, and best practices.

The goal is to build a modern developer tool inspired by GitHub Copilot, Cursor and CodeRabbit.

---

# 🎯 Objectives

- Help developers improve code quality
- Detect bugs and bad practices
- Suggest performance improvements
- Explain issues clearly
- Generate cleaner and optimized code
- Store previous code reviews
- Build a clean portfolio-worthy full-stack application

---

# 🛠 Tech Stack

## Frontend

- React (Vite)
- JavaScript
- Tailwind CSS
- React Router DOM
- Axios
- TanStack React Query
- Monaco Editor
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- JWT Authentication
- bcrypt
- Zod Validation
- Google Gemini API

---

## Database

Neon PostgreSQL

---

## Deployment

Frontend → Vercel

Backend → Render

Database → Neon

---

# 🏗 Architecture

Backend follows MVC Architecture with Repository Pattern.

```
Client

↓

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

PostgreSQL
```

Controllers should never contain business logic.

Business logic belongs inside Services.

Database queries belong inside Repositories.

---

# 📁 Folder Structure

```
CodeMentor-AI

│

├── backend

│   ├── prisma

│   ├── src

│   │

│   ├── config

│   ├── controllers

│   ├── middlewares

│   ├── repositories

│   ├── routes

│   ├── services

│   ├── socket

│   ├── utils

│   ├── validations

│   │

│   ├── app.js

│   └── server.js

│

├── frontend

│   ├── src

│   │

│   ├── assets

│   ├── components

│   │

│   ├── common

│   ├── layout

│   └── review

│

│   ├── context

│   ├── hooks

│   ├── lib

│   ├── pages

│   │

│   ├── auth

│   ├── dashboard

│   ├── history

│   ├── profile

│   └── review

│

│   ├── services

│   ├── utils

│   │

│   ├── App.jsx

│   └── main.jsx

│

├── README.md

├── PROJECT_SPEC.md

└── .gitignore

```

---

# 🎨 UI Theme

Dark theme only.

Inspired by:

- ChatGPT
- VS Code
- Cursor

No sidebar.

Use a clean top navigation.

---

## Color Palette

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

Borders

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

# 📱 Pages

## Public Pages

- Login
- Register

---

## Protected Pages

- Dashboard
- New Review
- Review History
- Profile

---

# 🧭 Navigation

Top Navigation Bar

```
----------------------------------------------------

🤖 CodeMentor AI

Dashboard

New Review

History

Profile

Logout

----------------------------------------------------
```

No sidebar.

---

# 📊 Dashboard

Display

- Welcome message
- New Review button
- Recent Reviews
- Quick Statistics (optional)

---

# 💻 New Review Page

Layout

```
Language Dropdown

↓

Monaco Code Editor

↓

Review Code Button

↓

AI Review Report
```

---

# 🤖 AI Review Format

The AI response should be structured.

Example:

```
Overall Score

Strengths

Issues Found

Performance Suggestions

Security Analysis

Best Practices

Refactored Code

Explanation
```

Never display AI responses as chat messages.

Use professional report cards.

---

# 📚 Review History

Store every review in PostgreSQL.

Users should be able to

- View previous reviews
- Open review details
- Delete reviews (optional)

---

# 👤 Profile

Display

- Name
- Email
- Joined Date

---

# 🗄 Database Design

## User

Fields

- id
- name
- email
- password
- createdAt
- updatedAt

---

## Review

Fields

- id
- language
- code
- score
- review
- improvedCode
- userId
- createdAt
- updatedAt

---

# 🔐 Authentication

Use JWT Authentication.

Passwords must be hashed using bcrypt.

Protected routes should verify JWT before accessing data.

---

# 📡 API Routes

## Authentication

POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile

---

## Reviews

POST /api/reviews

GET /api/reviews

GET /api/reviews/:id

DELETE /api/reviews/:id

---

## AI

POST /api/ai/review

---

# 📝 Coding Standards

- Use JavaScript only.
- Keep files small.
- Use meaningful variable names.
- Follow MVC architecture.
- Use Repository Pattern.
- Controllers should remain thin.
- Validate requests using Zod.
- Use reusable React components.
- Write clean and readable code.
- Avoid duplicate logic.
- Keep consistent naming conventions.

---

# 🎯 Development Phases

## Phase 1

Project Setup

- Backend
- Frontend
- Tailwind
- Prisma
- PostgreSQL

---

## Phase 2

Authentication

- Register
- Login
- JWT
- Protected Routes

---

## Phase 3

Dashboard

- Navbar
- Dashboard
- Protected Layout

---

## Phase 4

AI Review

- Monaco Editor
- Language Selector
- Gemini Integration
- Structured Review

---

## Phase 5

Review History

- Save Reviews
- Fetch Reviews
- View Previous Reviews

---

## Phase 6

Profile

- User Details
- Logout

---

## Phase 7

Deployment

- Render
- Vercel
- Neon

---

# 🚀 Future Features (Version 2)

- GitHub Repository Analysis
- GitHub OAuth Login
- Pull Request Review
- Team Collaboration
- PDF Export
- Theme Switcher
- Docker Support
- Review Sharing
- AI Chat Assistant

---

# 📌 Project Goal

CodeMentor AI should feel like a real developer tool rather than a chatbot.

The focus is:

- Professional UI
- Clean Architecture
- Scalable Codebase
- Portfolio Quality
- Production-ready Practices

Every feature should prioritize maintainability, readability, and developer experience.
