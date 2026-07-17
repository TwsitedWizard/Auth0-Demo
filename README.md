# Auth0 Demo — React + Vite

A polished, production-feel Auth0 authentication demo built with **React 19**, **Vite 8**, **Framer Motion**, and **Tailwind CSS v4**.

---

## ✨ Features

- 🔐 **Auth0 Universal Login** via `@auth0/auth0-react`
- 🎬 **iOS-inspired animations** — sliding panel toggle, page transitions, spring physics
- 💎 **Glassmorphism UI** — backdrop-blur card, animated gradient mesh background
- 🛡️ **Protected route** — unauthenticated `/profile` redirects to login
- ✅ **Client-side validation** — inline error states with animated field glow
- 💪 **Password strength indicator** — real-time strength meter on sign-up
- 🖼️ **Skeleton avatar loader** — fade/scale-in on profile picture load
- 🌙 **Dark-first theme** — deep indigo/violet palette

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
npm install
```

### 2. Configure Auth0

Copy the example env file:

```bash
cp .env.example .env
```

Fill in your values from the [Auth0 Dashboard](https://manage.auth0.com/):

```env
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
```

### 3. Run

```bash
npm run dev
```

---

## 🔧 Auth0 Application Setup

Follow these steps in your Auth0 Dashboard:

### Create an Application

1. Go to **Applications → Applications**
2. Click **Create Application**
3. Name it (e.g., `Auth0 Demo`), select **Single Page Application**, click **Create**

### Configure URLs

In your application's **Settings** tab, set:

| Setting | Value |
|---|---|
| **Allowed Callback URLs** | `http://localhost:5173` |
| **Allowed Logout URLs** | `http://localhost:5173` |
| **Allowed Web Origins** | `http://localhost:5173` |

> For production deployments, replace `http://localhost:5173` with your production URL (e.g., `https://myapp.example.com`). You can add multiple comma-separated URLs.

### Enable Sign Up (if needed)

Sign up is enabled by default in Auth0. To customize:
- Go to **Authentication → Database** → your database connection → **Settings**
- Toggle **Disable Sign Ups** off (it should be off by default)

### Grab Credentials

From your application's **Settings** tab, copy:
- **Domain** → `VITE_AUTH0_DOMAIN`  
- **Client ID** → `VITE_AUTH0_CLIENT_ID`

---

## 📁 Project Structure

```
src/
  components/
    AuthCard.tsx        — Glassmorphism card + branded logo header
    LoginForm.tsx       — Email/password form + Auth0 Universal Login button
    SignUpForm.tsx      — Sign-up form with inline validation + strength meter
    ProfileCard.tsx     — User profile display with skeleton avatar
    ProtectedRoute.tsx  — Auth guard (redirects unauthenticated users)
    LoadingSpinner.tsx  — Full-screen spinner during SDK init
  pages/
    Login.tsx           — Login/SignUp toggle page
    Profile.tsx         — Dashboard page
  App.tsx               — Auth0Provider + Router + AnimatePresence
  main.tsx
  index.css             — Global styles, design tokens, animations
.env.example
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 19 + TypeScript | UI framework |
| Vite 8 | Build tool & dev server |
| @auth0/auth0-react | Auth0 SDK |
| Framer Motion | Animations & transitions |
| React Router DOM | Client-side routing |
| Tailwind CSS v4 | Utility styling |
| Lucide React | Icon set |

---

## 🔒 How Auth Works

1. `Auth0Provider` wraps the entire app in `App.tsx`, reading domain/clientId from `import.meta.env`
2. On login/signup, the app calls `loginWithRedirect()` which sends the user to Auth0's Universal Login page
3. After successful auth, Auth0 redirects back to `window.location.origin` (your app root)
4. `useAuth0()` hook provides `isAuthenticated`, `user`, `isLoading`, and `logout()`
5. `ProtectedRoute` guards `/profile` — if not authenticated, `loginWithRedirect()` is called automatically
6. Logout calls `logout({ logoutParams: { returnTo: window.location.origin } })`

---

## 📝 Notes

- The email/password fields on the landing page are UI-only; clicking **Sign In** forwards the user to Auth0 Universal Login with `login_hint` pre-filled — Auth0 handles the actual credential verification
- The **Create Account** button uses `screen_hint: 'signup'` to open Auth0's sign-up screen directly
- `updated_at` from the Auth0 user object is used as the "Last Login" timestamp (accurate after each login)
