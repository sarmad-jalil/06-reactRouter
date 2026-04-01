# Dev Portfolio

A developer portfolio website built with React Router for multi-page navigation.

## Features

- Multi-page navigation with React Router
- Home page with hero section and download CTA
- About page with company/personal info
- Contact page for getting in touch
- GitHub integration section
- User profile pages with dynamic routing
- Responsive header and footer layout

## Tech Stack

- React + TypeScript
- Vite
- React Router DOM
- Tailwind CSS

## Project Structure

```
src/
├── components/
│   ├── Header/     # Navigation header
│   ├── Footer/     # Site footer
│   ├── Home/       # Home page component
│   ├── About/      # About page component
│   ├── Contact/    # Contact page component
│   ├── Github/     # GitHub integration component
│   └── User/       # Dynamic user profile component
├── Layout.tsx      # Main layout wrapper with Outlet
└── App.tsx         # App component
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Learning Concepts

- React Router for client-side routing
- Nested routes and Outlet component
- Dynamic route parameters
- Layout patterns in React
- Component organization by feature
