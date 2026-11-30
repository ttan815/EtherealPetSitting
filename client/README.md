# Ethereal Pet Sitting — Frontend

This is the React frontend, built with Vite.

## Local development

From this directory, install dependencies and start Vite:

```sh
npm install
npm run dev
```

The API defaults to `http://localhost:5002/api`. To override it locally, copy `.env.example` to `.env` and set `VITE_API_URL` to your API base URL. Do not put secrets in `VITE_*` variables; they are included in browser code.

## Production deployment

- Build command: `npm run build`
- Output/publish directory: `dist`
- Set the hosting provider's build-time environment variable `VITE_API_URL` to the deployed backend's public base URL, including `/api` (for example, `https://api.example.com/api`). Rebuild after changing it.
- Configure the backend's `CLIENT_ORIGIN` to the exact deployed frontend origin (for example, `https://your-site.example`), without a trailing slash.
- The app uses React Router's `BrowserRouter`; configure the static host to rewrite unknown paths to `/index.html`. The `public/_redirects` file provides this fallback on hosts that support the `_redirects` convention. For other hosts, configure an equivalent SPA fallback in that provider's settings.
- Deploy over HTTPS, then test sign-in and account creation and check browser developer tools for failed API requests or CORS errors.

You can test the production build locally with `npm run preview` after `npm run build`.