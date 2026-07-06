# FaviTech Website

A React + Vite company website scaffold for FaviTech with multi-subdomain page structure.

## Features
- React 18 + TypeScript
- Vite-powered fast development server
- React Router pages for Home, About, Services, Contact
- Sample multi-subdomain pages for marketing, blog, and portal sections
- Responsive layout and modern company website styling

## Development
Install dependencies and start the local server:

```bash
npm install
npm run dev
```

Open `http://localhost:4173` in your browser.

## Local subdomain testing
The app includes sample subdomain content at paths like:
- `/subdomain/marketing`
- `/subdomain/blog`
- `/subdomain/portal`

For real multi-subdomain deployment, configure your DNS and host rules so `marketing.favitech.com`, `blog.favitech.com`, and `portal.favitech.com` point to the same app.

## Build

```bash
npm run build
```
