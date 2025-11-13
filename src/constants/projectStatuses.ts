import { ProjectStatus, ProjectPriority, TaskStatus } from "@/types";

export const PROJECT_STATUSES: { value: ProjectStatus; label: string; color: string }[] = [
  { value: "planning", label: "Planning", color: "#1890ff" },
  { value: "in-progress", label: "In Progress", color: "#52c41a" },
  { value: "on-hold", label: "On Hold", color: "#faad14" },
  { value: "completed", label: "Completed", color: "#52c41a" },
  { value: "cancelled", label: "Cancelled", color: "#f5222d" },
];

export const PROJECT_PRIORITIES: { value: ProjectPriority; label: string; color: string }[] = [
  { value: "low", label: "Low", color: "#52c41a" },
  { value: "medium", label: "Medium", color: "#faad14" },
  { value: "high", label: "High", color: "#ff7a45" },
  { value: "urgent", label: "Urgent", color: "#f5222d" },
];

export const TASK_STATUSES: { value: TaskStatus; label: string; color: string }[] = [
  { value: "pending", label: "Pending", color: "#8c8c8c" },
  { value: "in-progress", label: "In Progress", color: "#1890ff" },
  { value: "completed", label: "Completed", color: "#52c41a" },
  { value: "blocked", label: "Blocked", color: "#f5222d" },
];

export const MATERIAL_CATEGORIES = [
  "Concrete",
  "Steel",
  "Lumber",
  "Electrical",
  "Plumbing",
  "Masonry",
  "Drywall",
  "Flooring",
  "Roofing",
  "Paint",
  "Hardware",
  "Other",
];

export const MATERIAL_UNITS = [
  "kg",
  "ton",
  "m³",
  "m²",
  "m",
  "cm",
  "pieces",
  "bags",
  "boxes",
  "liters",
  "gallons",
];

export const WORKER_ROLES = [
  "Project Manager",
  "Foreman",
  "Carpenter",
  "Electrician",
  "Plumber",
  "Mason",
  "Laborer",
  "Heavy Equipment Operator",
  "Welder",
  "Painter",
  "HVAC Technician",
  "Safety Officer",
  "Other",
];

export const INSPECTION_TYPES = [
  "Safety Inspection",
  "Quality Inspection",
  "Code Compliance",
  "Foundation",
  "Framing",
  "Electrical",
  "Plumbing",
  "Final Inspection",
  "Other",
];

export const DOCUMENT_TYPES = [
  "blueprint",
  "permit",
  "contract",
  "inspection",
  "photo",
  "other",
] as const;

export const EXPENSE_CATEGORIES = [
  "Labor",
  "Materials",
  "Equipment Rental",
  "Permits & Fees",
  "Subcontractor",
  "Transportation",
  "Utilities",
  "Insurance",
  "Miscellaneous",
];

