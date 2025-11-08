# SVKB AND ASSOCIATES – CA Firm Website

A full-stack web application for SVKB AND ASSOCIATES featuring services showcase, appointment booking with admin approval, resources download, and multilingual support (EN/MR).

## Tech Stack
- Frontend: React.js, Vite, Tailwind CSS, React Router, i18next, swiper, react-calendar, react-helmet-async
- Backend: Node.js, Express.js, JWT, bcrypt, multer, nodemailer, fast2sms, json2csv
- Database: MongoDB Atlas
- Hosting: Vercel (client) + Render (server)

## Monorepo Layout

```
ca-firm/
  client/   # React + Tailwind app
  server/   # Express + MongoDB API
```

## Quick Start

1) Clone and configure env
```
git clone <repo-url>
cd ca-firm
cp .env.example .env
```

2) Install dependencies
```
cd server && npm i && cd ../client && npm i && cd ..
```

3) Run development
```
# Terminal A
cd server && npm run dev

# Terminal B
cd client && npm run dev
```

4) Access
- API: http://localhost:5000
- Web: http://localhost:5173

## Environment Variables
Copy `.env.example` to `.env` and fill the values.

## Scripts
- server: `npm run dev` (nodemon), `npm start`
- client: `npm run dev`, `npm run build`, `npm run preview`

## Features
- Appointment booking: slot selection (Mon–Sat, 10:00–18:00) and admin approval
- Notifications: email (nodemailer) and SMS (Fast2SMS)
- Admin dashboard: CRUD for Services, Testimonials approval, Resources upload, CSV export
- Multilingual content: English and Marathi

## Deployment
- Client (Vercel)
  - Import `ca-firm/client` in Vercel
  - Build command: `npm run build` • Output dir: `dist`
  - Env vars: `VITE_API_BASE_URL` → your Render server URL (e.g. https://svkb-server.onrender.com)
- Server (Render)
  - Use `render.yaml` (root) or create a Web Service pointing to `ca-firm/server`
  - Build: `npm install` • Start: `npm start`
  - Node: 18 • PORT is provided by Render
  - Set env vars: `MONGO_URI`, `JWT_SECRET`, optional SMTP and Fast2SMS; optionally `ADMIN_EMAIL`, `ADMIN_PHONE`

## Screenshots
Place screenshots in `ca-firm/screenshots/` and include:
- Home, Services, Service Detail (FAQ), About (map), Resources, Appointment flow
- Admin: Login, Dashboard (Appointments, Inquiries, Services, Resources, Testimonials)


## License
Academic/educational use.


