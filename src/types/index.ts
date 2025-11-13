// Construction Project Types
export type ProjectStatus = "planning" | "in-progress" | "on-hold" | "completed" | "cancelled";
export type ProjectPriority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "pending" | "in-progress" | "completed" | "blocked";

export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  estimatedDuration: number; // days
  budget?: number;
  progress: number; // percentage 0-100
  client?: string;
  contractor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  projectName?: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: ProjectPriority;
  assignedTo?: string; // worker ID or name
  startDate?: string;
  dueDate?: string;
  completedDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  dependencies?: string[]; // task IDs that must be completed first
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Material {
  id: string;
  name: string;
  category: string; // e.g., "concrete", "steel", "lumber", "electrical", "plumbing"
  quantity: number;
  unit: string; // e.g., "kg", "m³", "pieces", "bags"
  costPerUnit?: number;
  supplier?: string;
  description?: string;
}

export interface MaterialUsage {
  id: string;
  projectId: string;
  projectName?: string;
  materialId: string;
  materialName: string;
  quantity: number;
  unit: string;
  usedDate: string; // YYYY-MM-DD
  notes?: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  name: string;
  role: string; // e.g., "Foreman", "Carpenter", "Electrician", "Plumber"
  email?: string;
  phone?: string;
  hourlyRate?: number;
  skills?: string[];
  active: boolean;
  createdAt: string;
}

export interface TimeEntry {
  id: string;
  projectId: string;
  projectName?: string;
  workerId: string;
  workerName: string;
  date: string; // YYYY-MM-DD
  hoursWorked: number;
  taskId?: string;
  notes?: string;
  createdAt: string;
}

export interface ProjectMilestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  completedDate?: string;
  status: "pending" | "completed";
  createdAt: string;
}

export interface Document {
  id: string;
  projectId: string;
  projectName?: string;
  name: string;
  type: "blueprint" | "permit" | "contract" | "inspection" | "photo" | "other";
  url: string;
  uploadDate: string;
  uploadedBy?: string;
  notes?: string;
}

export interface Inspection {
  id: string;
  projectId: string;
  projectName?: string;
  type: string; // e.g., "Safety", "Quality", "Code Compliance"
  date: string; // YYYY-MM-DD
  inspector: string;
  status: "passed" | "failed" | "conditional";
  findings?: string;
  actionItems?: string[];
  nextInspectionDate?: string;
  createdAt: string;
}

// Daily Report / Log
export interface DailyLog {
  id: string;
  projectId: string;
  projectName?: string;
  date: string; // YYYY-MM-DD
  weather?: string;
  workersPresent?: number;
  workCompleted?: string;
  materialsUsed?: MaterialUsage[];
  issues?: string;
  photos?: string[];
  reportedBy?: string;
  createdAt: string;
}

// Equipment/Machinery
export interface Equipment {
  id: string;
  name: string;
  type: string; // e.g., "Excavator", "Crane", "Concrete Mixer"
  serialNumber?: string;
  status: "available" | "in-use" | "maintenance" | "unavailable";
  currentProjectId?: string;
  rentalCostPerDay?: number;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  createdAt: string;
}

// Project Budget Tracking
export interface BudgetCategory {
  id: string;
  projectId: string;
  category: string; // e.g., "Labor", "Materials", "Equipment", "Permits"
  budgeted: number;
  spent: number;
  remaining: number;
}

export interface Expense {
  id: string;
  projectId: string;
  projectName?: string;
  category: string;
  description: string;
  amount: number;
  date: string; // YYYY-MM-DD
  vendor?: string;
  receipt?: string; // URL to receipt image
  approvedBy?: string;
  createdAt: string;
}

