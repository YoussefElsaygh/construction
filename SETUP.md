# Setup Guide - Construction Manager

This guide will help you get the Construction Manager app up and running.

## Prerequisites

Before you begin, make sure you have:

- **Node.js 18+** installed ([download here](https://nodejs.org/))
- A **Firebase account** ([sign up here](https://firebase.google.com/))
- **Git** (optional, for version control)

## Step 1: Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including Next.js, React, Firebase, Ant Design, and TypeScript.

## Step 2: Set Up Firebase

### 2.1 Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "construction-manager")
4. Accept the terms and click "Continue"
5. (Optional) Enable Google Analytics
6. Click "Create project"

### 2.2 Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get started"
3. Go to the **Sign-in method** tab
4. Click on "Google" provider
5. Toggle **Enable**
6. Enter a support email
7. Click "Save"

### 2.3 Enable Firestore Database

1. In Firebase Console, go to **Build > Firestore Database**
2. Click "Create database"
3. Choose **Start in production mode**
4. Select a Firestore location (closest to your users)
5. Click "Enable"

### 2.4 Get Firebase Configuration

1. In Firebase Console, click the **gear icon** (Settings) next to "Project Overview"
2. Select "Project settings"
3. Scroll down to "Your apps"
4. Click the **Web** icon (`</>`)
5. Register your app:
   - App nickname: "Construction Manager"
   - Don't check "Firebase Hosting"
   - Click "Register app"
6. Copy the `firebaseConfig` object

### 2.5 Update Firebase Configuration

1. Open `src/lib/firebase.ts` in the project
2. Replace the placeholder config with your actual config:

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

### 2.6 Deploy Firestore Security Rules

1. In Firebase Console, go to **Firestore Database > Rules**
2. Replace the default rules with the content from `firestore.rules` file
3. Click "Publish"

**Important:** The security rules ensure that each user can only access their own data.

## Step 3: Run the Development Server

Start the development server:

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Step 4: Test the App

1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. Click "Sign In with Google"
3. Sign in with your Google account
4. You should be redirected to the Projects page

## Step 5: Build for Production (Optional)

When you're ready to deploy:

```bash
npm run build
npm run start
```

This creates an optimized production build and starts the production server.

## Troubleshooting

### Firebase Connection Issues

**Error:** "Firebase: Error (auth/...)"

**Solution:**
- Double-check your Firebase config in `src/lib/firebase.ts`
- Ensure Google Sign-In is enabled in Firebase Console
- Check browser console for specific error messages

### Build Errors

**Error:** TypeScript errors during build

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

### Firestore Permission Errors

**Error:** "Missing or insufficient permissions"

**Solution:**
- Ensure Firestore security rules are deployed from `firestore.rules`
- Verify you're signed in with Google
- Check that rules include `userId` checks

### Port Already in Use

**Error:** "Port 3000 is already in use"

**Solution:**
```bash
# Run on a different port
PORT=3001 npm run dev
```

## Next Steps

Now that your app is running, you can:

1. **Create your first project** - Click "New Project" on the Projects page
2. **Add team members** - Go to the Team section
3. **Track tasks** - Create tasks and assign them to projects
4. **Manage materials** - Add materials to your inventory

## Development Tips

- **Hot Reload**: The dev server automatically reloads when you save files
- **TypeScript**: All types are defined in `src/types/index.ts`
- **Styling**: Uses Tailwind CSS v4 + Ant Design components
- **Firebase**: Data automatically syncs across devices when signed in

## Need Help?

- Check the main [README.md](./README.md) for feature documentation
- Review Firebase documentation: https://firebase.google.com/docs
- Check Next.js documentation: https://nextjs.org/docs

---

**Ready to manage your construction projects!** 🏗️

