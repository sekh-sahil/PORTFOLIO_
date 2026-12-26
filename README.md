# SAHIL.DEV — Full-stack portfolio

React + Vite frontend, Express + MongoDB backend, protected admin dashboard, project publishing, Gmail contact delivery, and a Bru portfolio chat widget. The existing midnight navy / aqua visual direction is retained.

## 1. Requirements
- Node.js 20 LTS or newer (Node 22 LTS recommended)
- npm
- MongoDB Atlas database (free tier is sufficient for a small portfolio)
- Gmail account with 2-Step Verification enabled (only if using Gmail contact delivery)

## 2. Install and run locally
Open two VS Code terminals from the extracted `sahil-dev-portfolio` folder.

Terminal A — frontend:
```bash
npm install
copy .env.example .env
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).

Terminal B — backend:
```bash
cd backend
npm install
copy .env.example .env
```
Edit `backend/.env` and set `MONGODB_URI` and a long random `JWT_SECRET` (32+ random characters). Set `CLIENT_URL=http://localhost:5173`.
```bash
npm run dev
```
Check `http://localhost:5000/health` — it should return `{"status":"ok"}`.

In the root `.env`, keep `VITE_API_URL=http://localhost:5000`. Restart Vite after changing `.env`.

## 3. Create your private admin login
With the backend running and MongoDB configured, open a third terminal:
```bash
cd backend
npm run create-admin
```
Enter your chosen admin email and a strong password of at least 12 characters. This creates/updates the admin account with a bcrypt password hash. There is **no default username or password** in this ZIP.

Open `http://localhost:5173/admin`, sign in with the email/password you just created, and use the dashboard. The form asks for exactly:
- Project name
- Deployment link (http/https)
- GitHub repository link

The server checks the admin JWT on create/delete requests. Hiding the admin page in React is not the security mechanism; the backend enforces authorization. Public visitors can read projects but cannot publish or delete them.

## 4. Connect Gmail to the contact form
The backend sends contact form submissions to `CONTACT_TO` using Gmail SMTP. Do **not** put your normal Gmail password in the app.

1. Sign in to the Google Account that will send portfolio mail.
2. Open Google Account → Security.
3. Enable 2-Step Verification if it is not already enabled.
4. Find **App passwords** in Google Account security (Google may require a fresh sign-in). Create an app password named `Sahil Portfolio`.
5. Copy the generated 16-character app password. Store it only in `backend/.env` as `GMAIL_APP_PASSWORD`; remove spaces if Google displays them.
6. Set `GMAIL_USER=rahulvekky@gmail.com` and `CONTACT_TO=rahulvekky@gmail.com` (or your chosen receiving address).
7. Restart the backend and submit a test message from the portfolio Contact form. Check Inbox and Spam.

If Google does not show App passwords, check that 2-Step Verification is enabled and that the account type/security policy permits them. Never share the app password in chat, screenshots, GitHub or the frontend `.env`. Revoke it from Google Account security if exposed.

## 5. Bru assistant notes
The floating **Ask Brus AI** button opens a chat panel. It displays both the user's message and Bru's reply, and can speak replies using browser speech synthesis. Without a live bridge it uses a small set of portfolio FAQs as a local demo.

To connect the real desktop Bru assistant, configure `VITE_BRUS_WS_URL` only after the desktop app exposes a WebSocket endpoint that accepts JSON `{ "type":"message", "message":"..." }` and sends JSON containing a `reply`, `response`, or `text` field. The portfolio cannot automatically connect to a desktop-only Python process from a remote deployed website; the bridge must be running and reachable, and must implement this message contract. The existing Bru WebSocket port alone does not prove that it supports this protocol.

## 6. Deploy
Frontend (Vercel):
- Import the repository and set Root Directory to the portfolio root.
- Build command: `npm run build`; output directory: `dist`.
- Environment variable `VITE_API_URL=https://YOUR-BACKEND.onrender.com`.
- Add SPA rewrite if required by the host: rewrite all paths to `/index.html`.

Backend (Render Web Service):
- Root Directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Add all values from `backend/.env.example` as Render environment variables.
- Set `CLIENT_URL` to your exact Vercel portfolio origin (no trailing slash). For preview deployments, add each permitted origin separated by commas.
- Set MongoDB Atlas Network Access to allow Render's outbound access (for a quick demo, `0.0.0.0/0` is broad; use a restricted allowlist when your hosting setup supports stable outbound IPs).
- After deployment, check `/health`, then create the admin account from a secure local terminal using the production `MONGODB_URI` and `JWT_SECRET` environment. Do not expose production secrets to the browser.
- Set the frontend's `VITE_API_URL` to the deployed backend and redeploy the frontend.

## 7. Before publishing
- Replace placeholder LinkedIn/YouTube/X URLs in `src/data/portfolio.js` with your real profiles.
- Add your actual resume as `public/Sekh-Sahil-Resume.pdf`.
- Verify the profile photo in `public/images/profile.jpg` is the photo you want to publish.
- Verify all project descriptions, image rights, and repository/deployment URLs. Taskora and IdeaNest are deliberately marked Mini Project; their details are conservative until verified.
- Run `npm run build` from the root and test the deployed contact form, admin login, and public project list.

## 8. Security checklist
- Never commit `.env` files. `.gitignore` excludes them.
- Use a unique 32+ character `JWT_SECRET`; rotate it if exposed.
- Use a strong unique admin password and keep it private.
- Admin passwords are stored as bcrypt hashes. JWTs expire after 8 hours; login and contact routes are rate-limited.
- Contact messages are validated and sent via backend only; Gmail credentials never reach the browser.
- Use HTTPS in production.
