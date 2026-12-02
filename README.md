# XGitHubDetails

React + Vite app that looks up a GitHub user and shows their profile details.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it works

- Type a username in `input[name="username"]` and press Search or Enter.
- Details come from `https://api.github.com/users/${username}` (`src/utils/api.js`).
- Empty search shows "Please enter a GitHub username." without calling the API.
- An unknown user shows "User not found. Please try another username."; the next successful search clears it.

## Deploy (Vercel)

```bash
npx vercel --prod
```
