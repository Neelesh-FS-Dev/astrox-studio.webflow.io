# Astrox Studio website

React and Vite rebuild of an Astrox Studio site that was first built in Webflow. The original exported HTML is kept in legacy/ for reference.

## Stack

- React, TypeScript, Vite and React Router
- A script converts the legacy HTML pages into the React app
- Prettier and TypeScript checks

## Structure

```
legacy/html/  Original exported pages (blogs, projects, pricing, career, and more)
public/       Static assets
scripts/      HTML conversion script
src/          React app
```

## Run it

```bash
npm install
npm run dev           # local development
npm run convert:html  # regenerate from legacy/html (if the script is needed)
npm run typecheck
npm run build
```
