# Portfolio Contact Backend

This is a simple Node.js + Express backend for a portfolio contact form.
It accepts POST /contact and forwards messages to the site owner via Gmail (using App Password).

## Setup

1. Copy `.env.example` to `.env` and fill in values:
```
EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=your_app_password_here
CLIENT_ORIGIN=https://smprofolio.netlify.app
PORT=5000
```

2. Install dependencies:
```
npm install
```

3. Run locally:
```
npm start
```

## Deploy on Render

1. Create a new Web Service on Render, connect to your GitHub repo.
2. Set the root directory to the repository root (where server.js is).
3. Add environment variables in Render settings (EMAIL_USER, EMAIL_PASS, CLIENT_ORIGIN, PORT).
4. Start command: `npm start`

Notes:
- Use a Gmail App Password (2FA enabled) for EMAIL_PASS.
- Make sure CLIENT_ORIGIN matches your Netlify site URL.
