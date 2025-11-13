# Quick Start Guide

Get up and running in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Configure Firebase

Edit `src/lib/firebase.ts` and add your Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN", 
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

**Get your config from:**
1. [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing
3. Go to Project Settings > Your apps > Web app > Config

## 3. Enable Firebase Services

In Firebase Console:

### Authentication
- Go to Authentication > Sign-in method
- Enable **Google** provider
- Add support email

### Firestore Database  
- Go to Firestore Database
- Create database in **production mode**
- Deploy security rules from `firestore.rules` file

## 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 5. Sign In

Click "Sign In with Google" and start managing your construction projects!

---

## What's Next?

- ✅ Create your first project
- ✅ Add team members
- ✅ Track tasks and materials
- ✅ Monitor progress

See [SETUP.md](./SETUP.md) for detailed instructions.

