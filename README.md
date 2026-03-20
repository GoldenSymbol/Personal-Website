# Personal Portfolio Website

A clean, modern single-page portfolio built with React, Vite, and Tailwind CSS.

## Features

- **Sections**: Navbar, Hero, About, Projects, Skills, Contact
- **Responsive**: Mobile-first design
- **Dark mode**: Toggle with persistence via system preference
- **Smooth scrolling**: Anchor navigation between sections
- **Animations**: Subtle fade-in and hover effects

## Project Structure

```
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation with smooth scroll & dark mode toggle
│   │   ├── Hero.jsx        # Hero section with CTA buttons
│   │   ├── About.jsx       # About me section
│   │   ├── ProjectCard.jsx # Individual project card
│   │   ├── Projects.jsx    # Projects grid
│   │   ├── Skills.jsx      # Skills by category
│   │   └── Contact.jsx     # Contact info & social links
│   ├── data/
│   │   └── projects.js     # Project data (edit to add your projects)
│   ├── pages/
│   │   └── Home.jsx        # Main page layout
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

Outputs to the `dist/` folder, ready for deployment (Vercel, Netlify, GitHub Pages, etc.).

### Preview Production Build

```bash
npm run preview
```

## Customization

1. **Personal info**: Edit `src/components/Hero.jsx` for name and intro
2. **Projects**: Update `src/data/projects.js` with your projects
3. **Skills**: Modify `src/components/Skills.jsx` for your tech stack
4. **Social links**: Update URLs in `src/components/Contact.jsx` and `src/components/Navbar.jsx`
5. **Resume**: Replace the `#` in the Download Resume button with your resume URL
