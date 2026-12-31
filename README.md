# create-mern-auth-kit

Scaffold a MERN authentication starter: Express 5 + MongoDB API, and React + Vite + Tailwind CSS UI.

## Requirements

- Node.js 22.22 or newer
- MongoDB (local or Atlas)

## Usage

```bash
npx create-mern-auth-kit my-app
npx create-mern-auth-kit            # asks for a name
npx create-mern-auth-kit my-app --no-install
```

Set `MONGO_URI` in `my-app/backend/.env`, then run `npm run dev` in `backend/` and in `frontend/`. Open http://localhost:5173.

## What you get

- Register, log in, log out, current user, protected dashboard
- JWT in an `httpOnly`, `sameSite=strict` cookie; bcrypt password hashing
- Helmet, strict CORS, rate limiting, input validation, central error handling
- A random `JWT_SECRET` generated per project

| Endpoint | Purpose |
| --- | --- |
| `POST /api/v1/auth/register` | Create an account |
| `POST /api/v1/auth/login` | Log in |
| `POST /api/v1/auth/logout` | Clear the cookie |
| `GET /api/v1/auth/me` | Current user |

## Adding a feature

Backend: model, service, controller, route, then mount it in `src/routes/index.js`. Frontend: add a folder under `src/features/`.

## Deploying

- Set `NODE_ENV=production` so cookies are `Secure`, and serve over HTTPS.
- `sameSite=strict` needs the UI and API on the same site, such as `app.example.com` and `api.example.com`. Two unrelated domains (for example `*.vercel.app` and `*.onrender.com`) will not keep users logged in.
- Behind a reverse proxy, set `app.set('trust proxy', 1)` in `src/app.js` (match your number of proxies) so rate limiting sees real client IPs.
- Serve `index.html` for all frontend routes.
- Logout clears the cookie but does not revoke an already copied token; add token versioning if you need that.
- Email verification and password reset are not included.

## Developing this CLI

```bash
npm install
node bin/index.js ../test-app
npm publish
```

## License

MIT
