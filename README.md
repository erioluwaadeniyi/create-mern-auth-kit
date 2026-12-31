# @kodexy/create-mern-auth-kit

A CLI tool that scaffolds a complete MERN stack authentication project with an Express 5 + MongoDB backend and a React + Vite + Tailwind CSS frontend.

## Prerequisites

- Node.js 22.22 or higher
- A local MongoDB instance or a free MongoDB Atlas cluster

## Quick Start

Create a new project using:

```bash
npx @kodexy/create-mern-auth-kit my-app
```

You can also run the CLI interactively without specifying a project name:

```bash
npx @kodexy/create-mern-auth-kit
```

To skip automatic dependency installation:

```bash
npx @kodexy/create-mern-auth-kit my-app --no-install
```

## Running Locally

After generating your project:

1. Open `my-app/backend/.env` and add your MongoDB connection string to `MONGO_URI`.
2. Start the backend server:

```bash
cd my-app/backend
npm run dev
```

3. Open another terminal and start the frontend:

```bash
cd my-app/frontend
npm run dev
```

4. Open your browser and visit:

```text
http://localhost:5173
```

## Included Features

- **Authentication:** User registration, login, logout, session checking, and protected dashboard routes.
- **Secure Sessions:** HTTP-only cookies with `sameSite=strict` and bcrypt password hashing.
- **Security:** Helmet security headers, strict CORS configuration, rate limiting, and input validation.
- **Error Handling:** Centralized global error handling.
- **JWT Configuration:** Automatically generates a unique `JWT_SECRET` for every scaffolded project.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new account |
| POST | `/api/v1/auth/login` | Authenticate and issue a session cookie |
| POST | `/api/v1/auth/logout` | Clear the active session cookie |
| GET | `/api/v1/auth/me` | Retrieve the authenticated user's profile |

## Extending the Project

The generated project follows a modular structure, making it easier to add new features as your application grows.

### Backend

Create your model, service, controller, and route files. Register new routes in:

```text
backend/src/routes/index.js
```

### Frontend

Create new domain modules inside:

```text
frontend/src/features/
```

Keep related components, hooks, and logic organized within their respective feature directories.

## Production Deployment Checklist

Before deploying your application, consider the following:

- Set `NODE_ENV=production` and deploy over HTTPS so cookies receive the `Secure` attribute.
- Configure frontend and backend domains carefully. With `sameSite=strict`, cross-site deployments such as separate Vercel and Render domains will not share cookies. Prefer a same-site deployment architecture or configure an appropriate cookie and CORS strategy.
- Configure `app.set('trust proxy', 1)` in `backend/src/app.js` when deploying behind a trusted reverse proxy, adjusting the value to match your infrastructure.
- Configure your hosting provider to serve `index.html` for unmatched frontend routes to support client-side routing.
- Keep all secrets and database credentials in environment variables. Never commit your `.env` files.

### Current Limitations

- Logging out clears the browser's session cookie but does not invalidate an already-copied JWT.
- Email verification is not currently implemented.
- Password reset functionality is not currently implemented.

## Local CLI Development

To work on the CLI locally:

```bash
npm install
node bin/index.js ../test-app
```

To publish the package to npm:

```bash
npm publish --access public
```

## Contributing

Contributions are welcome!

You can contribute by reporting bugs, suggesting improvements, or submitting pull requests.

Check the [GitHub Issues](../../issues) tab for existing tasks or open a new issue to suggest a feature.

## License

This project is licensed under the [MIT License](LICENSE).
