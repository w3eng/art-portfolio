# Pablo's Art — Artist Portfolio

A responsive artist portfolio website built with **React, TypeScript, Vite, and Tailwind CSS**. The project presents original artwork, introduces the artist, and provides a contact form for visitors interested in getting in touch.

**Live Demo:** [https://w3eng.github.io/art-portfolio/](https://w3eng.github.io/art-portfolio/)

**Repository:** [https://github.com/w3eng/art-portfolio](https://github.com/w3eng/art-portfolio)

## Overview

Pablo's Art is a portfolio website designed to showcase original artwork through a clean, minimal interface. It combines a gallery-focused layout with subtle animations and straightforward navigation.

The project includes a frontend built with React and a separate Node.js backend responsible for handling contact form submissions.

## Features

- **Home page** — introduction to the artist and selected artwork.
- **Artwork gallery** — responsive image grid with an interactive lightbox for viewing larger images.
- **About page** — artist introduction and personal background.
- **Contact form** — visitors can submit messages through the website.
- **Responsive navigation** — desktop navigation and collapsible mobile menu.
- **GSAP animations** — entrance animations and transitions across website sections.
- **Backend integration** — contact messages are stored in MongoDB.
- **GitHub Pages deployment** — automated frontend deployment using GitHub Actions.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Tailwind CSS 3 | Styling and responsive layouts |
| GSAP | Animations |
| React Router | Client-side navigation |
| Node.js | Backend runtime |
| Express | REST API |
| MongoDB / Mongoose | Message storage |
| GitHub Actions | Automated deployment |

## Project Structure

```text
art-portfolio/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── backend/
│   ├── models/
│   │   └── Message.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── public/
│   └── 12.jpg
│
├── src/
│   ├── assets/
│   │   └── react.svg
│   │
│   ├── components/
│   │   ├── HeroTitle/
│   │   │   └── herotitle.tsx
│   │   ├── article/
│   │   │   └── article.tsx
│   │   ├── artsections/
│   │   │   ├── artsection1.tsx
│   │   │   └── artsection2.tsx
│   │   ├── footer/
│   │   │   └── footer.tsx
│   │   └── header/
│   │       └── header.tsx
│   │
│   ├── pages/
│   │   ├── Gallery.tsx
│   │   ├── Kontakt.tsx
│   │   ├── O_mnie.tsx
│   │   └── img/
│   │       └── p/
│   │           └── [artwork images]
│   │
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── index.tsx
│
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

Artwork image files are represented as a directory placeholder for readability.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/w3eng/art-portfolio.git
```

Navigate to the project directory:

```bash
cd art-portfolio
```

Install dependencies:

```bash
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

The application will be available at the local address displayed in the terminal.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

## Backend Setup

The backend is a separate Express application connected to MongoDB through Mongoose.

Navigate to the backend directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend:

```bash
node server.js
```

### API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Receives and stores contact form messages |

The endpoint accepts a JSON request containing:

```json
{
  "name": "John",
  "email": "john@example.com",
  "message": "Hello!"
}
```

## Deployment

The frontend is deployed using **GitHub Pages**.

A GitHub Actions workflow automatically:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies with `npm ci`.
4. Builds the application.
5. Uploads the production build.
6. Deploys the website to GitHub Pages.

The workflow is triggered by pushes to the `main` branch or manually through GitHub Actions.

## Author

**Paweł Ziółkowski**

GitHub: [@w3eng](https://github.com/w3eng)

Portfolio: [Pablo's Art](https://w3eng.github.io/art-portfolio/)

---

*Developed as a personal project combining frontend development with visual art and creative presentation.*
