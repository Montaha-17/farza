# Farza — Brand Guidelines

Farza is an Arabic RTL brand guidelines website for a public transportation application designed to help users navigate transportation routes in Sana'a, Yemen.

The website presents Farza's visual identity, including its logo, color palette, typography, visual elements, and brand applications.

## Live Website

[View Farza Brand Guidelines](https://farza-zeta.vercel.app/)

## Tech Stack

- React
- Vite
- Tailwind CSS
- Cairo Font (locally hosted)
- Vercel

## Local Development

Use Node.js 22.

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Brand Assets

Official brand assets are managed in the `public/brand/` directory. Brand asset references and configurations are maintained in `src/brand.js`.

## Deployment

The website is hosted on Vercel using the following build settings:

- Framework: Vite
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

The repository also includes a GitHub Actions workflow for GitHub Pages deployment. Each hosting platform requires the appropriate Vite base path.

## Brand Language

- Language: Arabic
- Direction: RTL
- Typography: Cairo
- Slogan: اعرف من فين تركب
