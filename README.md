# Adventure Outdoor Landing Page

A polished, responsive landing page for outdoor adventure and travel experiences. Built with React and Tailwind CSS, it features cinematic hero imagery, smooth scroll navigation, and interactive sections for storytelling, blog previews, trip booking, and contact.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

## Live preview

Run the dev server locally (see [Getting started](#getting-started)) and open `http://localhost:3000`.

## Features

- **Hero carousel** - Auto-rotating full-screen slides with landscape photography and metric highlights
- **Multi-section layout** - Wonders of Nature, Why Choose Us, vacation packages, and explore cards
- **About and blogs** - Brand story and trail journal previews
- **Book Now** - Trip reservation UI with pricing and package details
- **Contact form** - Lead capture section before the footer
- **Sticky navigation** - Active section tracking on scroll with smooth anchor scrolling
- **Motion and polish** - Subtle animations via Motion, custom typography, and a dark gold theme

## Tech stack

| Layer     | Tools                        |
| --------- | ---------------------------- |
| UI        | React 19, Lucide React icons |
| Styling   | Tailwind CSS 4, custom theme |
| Build     | Vite 6                       |
| Animation | Motion                       |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/yousufali3/adventure-outdoor-landing-page.git
cd adventure-outdoor-landing-page
npm install
```

### Development

```bash
npm run dev
```

The app runs at **http://localhost:3000** with hot reload enabled.

### Production build

```bash
npm run build
npm run preview
```

Build output is written to the `dist/` folder.

## Project structure

```text
adventure-outdoor-landing-page/
|-- src/
|   |-- components/     # Page sections (Hero, About, Blogs, BookNow, etc.)
|   |-- App.jsx         # Layout, navigation, and scroll logic
|   |-- data.js         # Hero slides and static content
|   |-- index.css       # Tailwind theme and global styles
|   `-- main.jsx        # App entry point
|-- index.html
|-- vite.config.ts
`-- package.json
```

## Scripts

| Command           | Description                  |
| ----------------- | ---------------------------- |
| `npm run dev`     | Start development server     |
| `npm run build`   | Create production build      |
| `npm run preview` | Preview production build     |
| `npm run lint`    | Type-check with TypeScript   |
| `npm run clean`   | Remove `dist/` and build files |

## License

This project is private. All rights reserved.
