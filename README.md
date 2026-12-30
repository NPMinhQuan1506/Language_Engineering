# Language_Engineering

Bilingual foundation table of contents and progress tracker.

## Run locally

Install Node.js 18 or newer, then run `npm install` and `npm run dev`. Open the URL shown in the terminal. The tracker stores checkboxes in your browser on the same origin.

The frontend uses React with TypeScript (`src/main.tsx`) and SCSS (`src/style.scss`). Run `npm run typecheck` to validate TypeScript and `npm run build` to create a production build.

The optional Python backend starts with `python backend/app.py`; its health endpoint is `http://127.0.0.1:8000/health`. The current app uses static content and has no database connection. PostgreSQL integration is planned for a later stage.

The original TOC is preserved in `public/P0_Foundation_W01_TOC.html` and can also be opened directly in a browser. Browser storage is separate between local files and the development server.

The Google Drive page embeds the linked learning folder. It displays Drive's current contents rather than copying or syncing files to this project; Google sign-in and existing folder permissions apply. If embedding is blocked, use the page's direct link. This is not two-way file synchronization.
