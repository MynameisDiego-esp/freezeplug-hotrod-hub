# PROKAR – sitio web

## Datos de contacto y dominio

Todo está en [`src/config/site.ts`](src/config/site.ts): dominio, correo, WhatsApp, teléfono y dirección.
Si un dato está vacío, no se muestra en el sitio (por ejemplo, el botón de WhatsApp).

Títulos y descripciones de cada página (SEO): [`src/config/seo.ts`](src/config/seo.ts).

## Compilar

```sh
npm install
npm run build
```

`npm run build` genera la carpeta `dist/` con:

- un HTML ya armado por página (`/`, `/catalogo-sets`, `/plugs-individuales`) para que Google lea el contenido,
- `sitemap.xml`, `robots.txt`, `404.html`,
- `.htaccess` para Hostinger (HTTPS, sin www, rutas de las páginas, caché y compresión).

## Publicar en Hostinger

1. `npm run build`
2. En hPanel → **Administrador de archivos**, abre `public_html` del dominio y borra lo que tenga.
3. Sube **el contenido** de `dist/` (no la carpeta en sí), incluido el archivo oculto `.htaccess`.
4. En hPanel activa el **SSL** del dominio.
5. En [Google Search Console](https://search.google.com/search-console) agrega el dominio y envía `https://TU-DOMINIO/sitemap.xml`.

Para probar el build en local: `python -m http.server 4174 --directory dist` y abre http://localhost:4174

---

# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/f4edac98-a6a7-4e2b-b2d8-8b692f4cb6e4

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/f4edac98-a6a7-4e2b-b2d8-8b692f4cb6e4) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/f4edac98-a6a7-4e2b-b2d8-8b692f4cb6e4) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
