my-portfolio/
├─ public/                  
│   ├─ images/              # Static images (project screenshots, hero images)
│   └─ favicon.ico
├─ src/
│   ├─ assets/              # Importable images/icons used in components
│   │   ├─ projects/
│   │   └─ icons/
│   ├─ components/          # Reusable UI components
│   │   └─ ui/              # Atomic, shadcn-style components
│   │       ├─ Button.tsx
│   │       ├─ Card.tsx
│   │       ├─ Navbar.tsx
│   │       └─ BackgroundCircles.tsx
│   ├─ sections/            # Page sections for single-page HomePage
│   │   ├─ Hero.tsx
│   │   ├─ Projects.tsx
│   │   ├─ About.tsx
│   │   └─ Contact.tsx
│   ├─ pages/               # React “pages” for routing
│   │   ├─ HomePage.tsx     # Main SPA sections
│   │   └─ ProjectPage.tsx  # Detailed project view + more projects
│   ├─ hooks/               # Custom React hooks (e.g., scroll, animation)
│   ├─ context/             # Optional: Theme or global state
│   ├─ data/                # Local JSON or JS for projects, skills, etc.
│   │   └─ projects.json
│   ├─ types/               # TypeScript interfaces / types
│   │   └─ project.ts
│   ├─ App.tsx              # Entry component with React Router setup
│   ├─ main.tsx             # Vite entry point
│   └─ styles/              # Tailwind + global styles
│       └─ globals.css
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ tailwind.config.js
