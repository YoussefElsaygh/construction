# Construction Manager - Next.js App

A comprehensive construction management application built with Next.js, TypeScript, Firebase, and Ant Design. Manage your construction projects, tasks, materials, and team all in one place!

## 🚀 Features

### 🏗️ Project Management

- **Project Tracking**: Create and manage multiple construction projects
- **Status Monitoring**: Track project status (planning, in-progress, on-hold, completed, cancelled)
- **Budget Management**: Monitor project budgets and expenses
- **Timeline Tracking**: Set start/end dates and track estimated vs actual duration
- **Progress Monitoring**: Visual progress indicators for each project
- **Client & Contractor Info**: Store important contact information

### ✅ Task Management

- **Task Organization**: Create tasks linked to specific projects
- **Priority Levels**: Set priorities (low, medium, high, urgent)
- **Task Assignment**: Assign tasks to team members
- **Status Tracking**: Monitor task progress (pending, in-progress, completed, blocked)
- **Dependencies**: Define task dependencies and prerequisites
- **Time Tracking**: Estimate and track actual hours spent

### 🔧 Materials Management

- **Inventory Tracking**: Maintain a comprehensive materials catalog
- **Category Organization**: Organize by material categories (concrete, steel, lumber, etc.)
- **Usage Logging**: Track material usage across projects
- **Cost Tracking**: Monitor costs per unit and suppliers
- **Quantity Management**: Track quantities and units (kg, m³, pieces, etc.)

### 👷 Team Management

- **Worker Profiles**: Manage team members with roles and skills
- **Time Entries**: Log hours worked per project
- **Hourly Rates**: Track labor costs
- **Skills Tracking**: Document team member skills and specializations
- **Contact Information**: Store essential contact details

## 🛠️ Tech Stack

- **Frontend**: Next.js 15.4.6 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Ant Design
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (Google Sign-In)
- **State Management**: React hooks with Firebase integration
- **Build Tool**: Turbopack (for faster development)
- **Analytics**: Vercel Analytics

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager
- Firebase account (for cloud features)

### Installation

1. Navigate to the project directory:

   ```bash
   cd construction
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up Firebase:

   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Firestore Database and Authentication (Google provider)
   - Copy your Firebase config and update `src/lib/firebase.ts`:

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

4. Set up Firestore Security Rules:

   Create the following collections with user-scoped security rules:
   - `projects`
   - `tasks`
   - `materials`
   - `materialUsage`
   - `workers`
   - `timeEntries`
   - `expenses`

   Example security rule:
   ```
   match /projects/{projectId} {
     allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
   }
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## 📖 Usage

### Authentication

1. Sign in with Google to access all features
2. Your data is securely stored in Firebase and synced across devices

### Projects Module

1. Click "New Project" to create a construction project
2. Fill in project details (name, location, dates, budget, etc.)
3. Track status and progress over time
4. View all projects in a dashboard view

### Tasks Module

1. Create tasks and link them to specific projects
2. Assign tasks to team members
3. Set priorities and due dates
4. Track dependencies between tasks
5. Monitor completion status

### Materials Module

1. Add materials to your inventory catalog
2. Track quantities and units
3. Log material usage per project
4. Monitor costs and suppliers

### Team Module

1. Add team members with their roles
2. Log time entries for projects
3. Track skills and specializations
4. Manage contact information

## 💾 Data Storage

All data is stored in Firebase Firestore with the following collections:

- **projects**: Construction project information
- **tasks**: Task management and assignments
- **materials**: Materials inventory catalog
- **materialUsage**: Material usage logs per project
- **workers**: Team member profiles
- **timeEntries**: Time tracking logs
- **expenses**: Project expense tracking
- **inspections**: Quality and safety inspections
- **documents**: Project documents and files
- **dailyLogs**: Daily progress reports

All data is user-specific and secured with Firebase authentication rules.

## 📁 Project Structure

```
src/
├── app/                      # Next.js app router pages
│   ├── projects/            # Projects management page
│   ├── tasks/               # Tasks tracking page
│   ├── materials/           # Materials inventory page
│   ├── team/                # Team management page
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── shared/              # Shared components (Navbar, Auth, etc.)
│   ├── projects/            # Project-specific components
│   ├── tasks/               # Task management components
│   ├── materials/           # Materials tracking components
│   └── team/                # Team management components
├── hooks/                   # Custom React hooks
│   └── useFirebaseData.ts   # Firebase data fetching
├── lib/                     # Utilities
│   └── firebase.ts          # Firebase configuration
└── types/                   # TypeScript type definitions
    └── index.ts             # All app types
```

## 🔐 Firebase Security

The app uses Firestore security rules to protect user data:

- All data is user-scoped and accessible only by the authenticated user
- Collections secured with `userId` checks
- Read/write permissions require authentication

## 🎯 Future Enhancements

### Planned Features

- **Enhanced Project Management**:
  - Gantt charts and timeline views
  - Project templates
  - Milestone tracking
  - Budget vs actual cost analysis
  
- **Advanced Task Management**:
  - Kanban board view
  - Calendar integration
  - Task comments and attachments
  - Automated notifications
  
- **Materials & Equipment**:
  - Equipment rental tracking
  - Maintenance scheduling
  - Purchase order management
  - Vendor management
  
- **Reporting & Analytics**:
  - Project performance reports
  - Cost analysis dashboards
  - Time tracking reports
  - Export to PDF/Excel
  
- **Mobile App**:
  - Progressive Web App (PWA) features
  - Offline support
  - Photo uploads from site
  - Real-time updates
  
- **Collaboration**:
  - Team messaging
  - Document sharing
  - Daily log reports
  - Inspection checklists

## 🐛 Troubleshooting

### Common Issues

**Firebase Connection Errors:**

- Ensure Firebase config is correctly set in `src/lib/firebase.ts`
- Check that Firestore and Authentication are enabled in Firebase Console
- Verify security rules are properly configured

**Data Not Syncing:**

- Sign in with Google to enable cloud sync
- Check internet connection
- Verify Firestore rules allow read/write access

**Build Errors:**

- Ensure all dependencies are installed: `npm install`
- Clear Next.js cache: `rm -rf .next`
- Check for TypeScript errors: `npm run lint`

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ using Next.js, TypeScript, Firebase, and Ant Design**

# construction
