# Architecture Guide

This document explains the architecture and structure of the Construction Manager application.

## Technology Stack

### Frontend Framework
- **Next.js 15.4.6** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript 5** - Type safety

### UI Components & Styling
- **Ant Design 5.22.5** - Component library
- **Tailwind CSS v4** - Utility-first CSS
- **@ant-design/icons** - Icon library
- **@ant-design/plots** - Data visualization
- **Recharts** - Chart library

### Backend & Database
- **Firebase Firestore** - NoSQL cloud database
- **Firebase Authentication** - User authentication (Google Sign-In)

### Build Tools
- **Turbopack** - Fast development builds
- **ESLint** - Code linting
- **PostCSS** - CSS processing

## Project Structure

```
construction/
├── public/                    # Static assets
│   ├── icon.svg              # App icon
│   └── robots.txt            # SEO configuration
│
├── src/
│   ├── app/                  # Next.js App Router pages
│   │   ├── layout.tsx        # Root layout with providers
│   │   ├── page.tsx          # Home/landing page
│   │   ├── loading.tsx       # Global loading component
│   │   ├── globals.css       # Global styles
│   │   ├── favicon.ico       # Favicon
│   │   │
│   │   ├── projects/         # Projects module
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── tasks/            # Tasks module
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── materials/        # Materials module
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   └── team/             # Team module
│   │       ├── layout.tsx
│   │       └── page.tsx
│   │
│   ├── components/           # React components
│   │   ├── shared/          # Shared/common components
│   │   │   ├── Navbar.tsx           # Main navigation
│   │   │   ├── AuthGuard.tsx        # Protected route wrapper
│   │   │   ├── LoadingScreen.tsx    # Loading indicator
│   │   │   └── AuthRedirectHandler.tsx
│   │   │
│   │   ├── projects/        # Project-specific components (to be added)
│   │   ├── tasks/           # Task-specific components (to be added)
│   │   ├── materials/       # Material-specific components (to be added)
│   │   └── team/            # Team-specific components (to be added)
│   │
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # All application types
│   │
│   ├── lib/                 # Core utilities
│   │   ├── firebase.ts      # Firebase configuration & auth
│   │   └── utils.ts         # Helper functions
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── useFirebaseData.ts   # Firestore data fetching hook
│   │
│   └── constants/           # Application constants
│       └── projectStatuses.ts   # Status/priority definitions
│
├── Configuration Files
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── eslint.config.mjs        # ESLint configuration
├── postcss.config.mjs       # PostCSS configuration
├── firestore.rules          # Firestore security rules
├── .gitignore               # Git ignore rules
│
└── Documentation
    ├── README.md            # Main documentation
    ├── SETUP.md             # Detailed setup guide
    ├── QUICKSTART.md        # Quick start guide
    └── ARCHITECTURE.md      # This file
```

## Data Architecture

### Firebase Collections

All collections include a `userId` field for multi-tenant data isolation:

#### 1. `projects`
Stores construction project information.

**Fields:**
- `id`, `userId`, `name`, `description`, `location`
- `status`, `priority`, `startDate`, `endDate`
- `estimatedDuration`, `budget`, `progress`
- `client`, `contractor`, `createdAt`, `updatedAt`

#### 2. `tasks`
Stores tasks associated with projects.

**Fields:**
- `id`, `userId`, `projectId`, `projectName`, `title`, `description`
- `status`, `priority`, `assignedTo`
- `startDate`, `dueDate`, `completedDate`
- `estimatedHours`, `actualHours`, `dependencies`
- `notes`, `createdAt`, `updatedAt`

#### 3. `materials`
Catalog of construction materials.

**Fields:**
- `id`, `userId`, `name`, `category`, `quantity`, `unit`
- `costPerUnit`, `supplier`, `description`

#### 4. `materialUsage`
Tracks material usage per project.

**Fields:**
- `id`, `userId`, `projectId`, `materialId`
- `materialName`, `quantity`, `unit`, `usedDate`
- `notes`, `createdAt`

#### 5. `workers`
Team member profiles.

**Fields:**
- `id`, `userId`, `name`, `role`, `email`, `phone`
- `hourlyRate`, `skills[]`, `active`, `createdAt`

#### 6. `timeEntries`
Tracks time spent by workers on projects.

**Fields:**
- `id`, `userId`, `projectId`, `workerId`, `workerName`
- `date`, `hoursWorked`, `taskId`, `notes`, `createdAt`

#### 7. `expenses`
Project expenses and costs.

**Fields:**
- `id`, `userId`, `projectId`, `category`, `description`
- `amount`, `date`, `vendor`, `receipt`, `approvedBy`, `createdAt`

### Additional Collections (for future implementation)

- `inspections` - Quality and safety inspections
- `documents` - Project documents and files
- `dailyLogs` - Daily progress reports
- `equipment` - Equipment/machinery tracking
- `budgetCategories` - Budget breakdown by category

## Authentication Flow

```
User → Google Sign-In → Firebase Auth → Firestore (user-scoped data)
```

1. User clicks "Sign In with Google"
2. Firebase Auth popup opens
3. User selects Google account
4. Firebase returns authenticated user
5. App stores user session
6. User redirected to `/projects`
7. All Firestore queries automatically filter by `userId`

## Component Architecture

### Layout Hierarchy

```
RootLayout (app/layout.tsx)
├── AntdRegistry (Ant Design provider)
├── ConfigProvider (theme configuration)
├── AuthRedirectHandler (auto-redirect logic)
├── Navbar (global navigation)
└── Page Content
    └── AuthGuard (protected routes)
        └── Page Component
```

### Shared Components

**Navbar.tsx**
- Responsive navigation (desktop + mobile bottom nav)
- User authentication status
- Sign in/out functionality

**AuthGuard.tsx**
- Protects routes requiring authentication
- Redirects unauthenticated users to home

**LoadingScreen.tsx**
- Consistent loading indicator
- Used during data fetching

**AuthRedirectHandler.tsx**
- Auto-redirects authenticated users from home to projects

## State Management

### Firebase Real-time Data

Uses custom `useFirebaseData` hook:

```typescript
const { data, loading, error } = useFirebaseData<Project>("projects", {
  orderByField: "createdAt",
  orderByDirection: "desc",
});
```

**Features:**
- Real-time synchronization
- Automatic user filtering
- Loading states
- Error handling
- Prevents duplicate loads

## Styling Approach

### Ant Design Theme

```typescript
{
  token: {
    colorPrimary: "#000000",     // Black primary color
    borderRadius: 8,              // 8px border radius
    colorBorder: "#8c8c8c",       // Darker borders
    colorBorderSecondary: "#a6a6a6",
  }
}
```

### Tailwind CSS

Used for utility classes and responsive design.

### Custom CSS

Global styles in `app/globals.css`:
- CSS variables for theming
- Status/priority color classes
- Mobile navigation styles

## Security

### Firestore Security Rules

```javascript
// User can only access their own data
allow read, write: if request.auth != null && 
  resource.data.userId == request.auth.uid;
```

### Best Practices

1. ✅ All collections include `userId` field
2. ✅ Security rules enforce user isolation
3. ✅ Authentication required for all data operations
4. ✅ Client-side auth state management
5. ✅ Automatic session handling

## Performance Optimizations

1. **Turbopack** - Fast development builds
2. **Code Splitting** - Next.js automatic route-based splitting
3. **Lazy Loading** - Components load on-demand
4. **Firebase Caching** - Data cached locally
5. **Optimistic Updates** - UI updates before server confirmation

## Extending the Application

### Adding a New Module

1. Create page directory: `src/app/newmodule/`
2. Add `layout.tsx` and `page.tsx`
3. Create component directory: `src/components/newmodule/`
4. Add types to `src/types/index.ts`
5. Update Navbar with new route
6. Create Firestore collection
7. Update `firestore.rules`

### Adding Components

```typescript
// src/components/projects/ProjectCard.tsx
import { Project } from "@/types";
import { Card } from "antd";

interface ProjectCardProps {
  project: Project;
  onEdit?: (project: Project) => void;
}

export default function ProjectCard({ project, onEdit }: ProjectCardProps) {
  return (
    <Card title={project.name}>
      {/* Component content */}
    </Card>
  );
}
```

### Adding Firebase Operations

```typescript
// src/lib/projectService.ts
import { db, auth } from "./firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { Project } from "@/types";

export async function addProject(project: Omit<Project, "id">): Promise<string> {
  const userId = auth.currentUser?.uid;
  if (!userId) throw new Error("Not authenticated");
  
  const docRef = await addDoc(collection(db, "projects"), {
    ...project,
    userId,
    createdAt: new Date().toISOString(),
  });
  
  return docRef.id;
}
```

## Development Workflow

1. **Start dev server**: `npm run dev`
2. **Make changes**: Files auto-reload
3. **Check types**: `npm run lint`
4. **Build**: `npm run build`
5. **Test production**: `npm run start`

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

Build the app:
```bash
npm run build
```

The build output is in `.next/` directory.

## Environment Variables

Create `.env.local` (not committed to git):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Best Practices

### TypeScript
- Always define types in `src/types/index.ts`
- Use strict mode
- Avoid `any` type

### React
- Use functional components
- Leverage hooks for state management
- Keep components small and focused

### Firebase
- Always include `userId` in documents
- Use batch writes for multiple operations
- Handle loading and error states

### UI/UX
- Follow Ant Design patterns
- Maintain responsive design
- Use consistent spacing and colors

---

**Ready to build amazing construction management features!** 🏗️

