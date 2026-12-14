# Pablo's Art — Artist Portfolio

<p align="center">
  <a href="https://w3eng.github.io/art-portfolio/">
    <img src="screenshots/landing-page.png" width="32%" alt="Landing Page" />
  </a>
  <a href="https://w3eng.github.io/art-portfolio/#/Galeria">
    <img src="screenshots/gallery.png" width="32%" alt="Gallery" />
  </a>
  <img src="screenshots/mongodb-message.png" width="32%" alt="MongoDB — received contact message" />
</p>

<p align="center">
  <strong>Landing Page</strong>
  &nbsp;&nbsp;&nbsp;
  <strong>Gallery</strong>
  &nbsp;&nbsp;&nbsp;
  <strong>MongoDB — Message Received</strong>
</p>

<p align="center">
  <a href="https://w3eng.github.io/art-portfolio/">Live Demo</a> ·
  <a href="https://github.com/w3eng/art-portfolio">GitHub Repository</a> ·
  <a href="https://art-portfolio-fullstack.onrender.com">Backend API</a>
</p>

A full-stack artist portfolio website built to present artworks, introduce the artist, and provide a working contact form.

---

## Project Overview

Pablo's Art is a portfolio website designed to showcase original artworks in a clean, modern, and responsive interface.

The application combines a React frontend with a Node.js and Express backend. Contact form submissions are processed by the backend and stored in a MongoDB database.

The project demonstrates frontend development, backend integration, REST API communication, database connectivity, and deployment.

## Features

- **Home page** — introduction and featured artwork.
- **Gallery** — responsive artwork grid.
- **Image lightbox** — enlarged artwork preview.
- **About page** — information about the artist.
- **Contact form** — sends messages to the backend API.
- **Database integration** — contact messages stored in MongoDB.
- **GSAP animations** — animated page elements and transitions.
- **Responsive layout** — adapted to different screen sizes.

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- GSAP
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

### Deployment
- GitHub Pages — frontend hosting
- Render — backend hosting
- MongoDB Atlas — cloud database
- GitHub Actions — automated frontend deployment

## Application Architecture

The application follows a client-server architecture.

```mermaid
flowchart TD
    A["User / Browser"] --> B["React + TypeScript"]
    B --> C["GitHub Pages"]
    B -->|"POST /api/contact"| D["Express API on Render"]
    D --> E["Mongoose"]
    E --> F[("MongoDB Atlas")]
```

### Data Flow

1. The user fills out the contact form.
2. React sends a POST request to the Express API.
3. The backend validates the submitted data.
4. Mongoose creates a database document.
5. MongoDB Atlas stores the contact message.
6. The API returns a response to the frontend.

## Backend API

The backend exposes a contact endpoint:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit a contact message |

### Example Request

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello! I am interested in your artwork."
}
```

The backend validates the required fields and saves valid messages to MongoDB.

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
│   └── server.js
│
├── public/
│   └── 12.jpg
│
├── src/
│   ├── components/
│   │   ├── HeroTitle/
│   │   ├── article/
│   │   ├── artsections/
│   │   ├── footer/
│   │   └── header/
│   │
│   ├── pages/
│   │   ├── Gallery.tsx
│   │   ├── Kontakt.tsx
│   │   ├── O_mnie.tsx
│   │   └── img/
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── index.tsx
│
├── screenshots/
│   ├── landing-page.png
│   ├── gallery.png
│   └── mongodb-message.png
│
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account (for backend development)

### 1. Clone the repository

```bash
git clone https://github.com/w3eng/art-portfolio.git
cd art-portfolio
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Run the frontend

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

### 4. Build the frontend

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Backend Setup

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never commit your `.env` file or expose database credentials in a public repository.

### 4. Start the backend

```bash
node server.js
```

The API will run locally on port 5000 unless another port is configured.

## Deployment

### Frontend — GitHub Pages

The frontend is deployed using GitHub Actions.

The workflow automatically builds and deploys the application when changes are pushed to the `main` branch.

**Live URL:**  
https://w3eng.github.io/art-portfolio/

### Backend — Render

The Express backend is hosted separately on Render.

**Backend URL:**  
https://art-portfolio-fullstack.onrender.com

The backend requires the `MONGO_URI` environment variable to connect to MongoDB Atlas.

### Database — MongoDB Atlas

MongoDB Atlas is used to store contact form submissions.

The backend connects to the database through Mongoose using an environment variable.

## Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `PORT` | Backend server port |

Environment variables must be configured locally or through the hosting provider's environment settings.

## Future Improvements

- Add more portfolio projects and artwork categories.
- Improve form security and spam protection.
- Add more detailed project descriptions.
- Expand accessibility and performance optimizations.
- Add dedicated application screenshots.

## Author

**Paweł Ziółkowski**

GitHub: [@w3eng](https://github.com/w3eng)

Artist, painter, and IT technician.

---

<p align="center">
  <strong>Designed and developed by Paweł Ziółkowski</strong>
</p>
