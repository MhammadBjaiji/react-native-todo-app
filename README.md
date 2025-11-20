# 📱 Simple Todo App (React Native + Convex)

This is a **simple Todo app** built using:

- **React Native / Expo**
- **Convex** as the backend & database

The project uses **file-based routing** (Expo Router) and Convex functions to store and retrieve todos.

---

## 🚀 Get Started

### 1️⃣ Install Dependencies

```bash
npm install
```

This project requires a Convex backend. Follow these steps to connect your own Convex deployment:

1. Login to Convex

```bash
npx convex dev
```

2. Create or select a Convex project
3. Copy your Convex environment variables

```bash
CONVEX_DEPLOYMENT=your-deployment-id
CONVEX_URL=your-convex-url
```

4. Create your environment file
```bash
convex/.env.local
```

5. Run the app
```bash
npx expo start
```
