/** Wire types for the Business Hub API (backend/app/routers/hub_*.py). camelCase, as the API sends them. */

export type RoleKey = "owner" | "administrator" | "manager" | "sales" | "support" | "employee" | "judge";
export type Priority = "low" | "normal" | "high" | "urgent";

export interface Person {
  id: number;
  name: string;
  username: string | null;
  role: RoleKey;
  roleLabel: string;
  department: string | null;
  jobTitle: string | null;
  avatarUrl: string | null;
  status: "active" | "suspended" | "deactivated";
  lastActiveAt: string | null;
}

export interface Me extends Person {
  email: string;
  phone: string | null;
  isOwner: boolean;
  permissions: string[];
  mutedNotifications: string[];
}

export interface StaffDetail extends Person {
  email: string;
  phone: string | null;
  createdAt: string;
  lastLoginAt: string | null;
  grants: string[];
  revokes: string[];
  permissions: string[];
  openTasks: number;
  canManage: boolean;
}

export interface RoleInfo {
  key: RoleKey;
  label: string;
  rank: number;
  description: string;
  permissions: string[];
}

export interface RolesInfo {
  roles: RoleInfo[];
  catalog: Record<string, string[]>;
  assignable: RoleKey[];
}

export interface Invitation {
  id: number;
  name: string | null;
  email: string | null;
  role: RoleKey | null;
  createdAt: string;
  expiresAt: string;
  status: "pending" | "accepted" | "revoked" | "expired";
}

export interface LinkOut {
  url: string;
  expiresAt: string;
}

export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";

export interface Lead {
  id: number;
  name: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  source: string | null;
  status: LeadStatus;
  priority: Priority;
  assignedTo: number | null;
  assignee: Person | null;
  estimatedValue: number | null;
  notes: string | null;
  customerId: number | null;
  position: number;
  lastContactedAt: string | null;
  nextFollowUpAt: string | null;
  createdAt: string;
  updatedAt: string;
  canEdit: boolean;
}

export interface Activity {
  id: number;
  kind: string;
  body: string;
  actor: Person | null;
  createdAt: string;
}

export interface LeadDetail extends Lead {
  activities: Activity[];
}

export interface Pipeline {
  columns: { status: LeadStatus; count: number; value: number }[];
  leads: Lead[];
}

export interface Customer {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  country: string | null;
  tags: string[];
  notes: string | null;
  source: string;
  assignedTo: number | null;
  assignee: Person | null;
  createdAt: string;
  bookings: number;
  tripPlans: number;
  conversations: number;
  lastActivityAt: string | null;
}

export interface TimelineItem {
  kind: "booking" | "trip_plan" | "conversation" | "activity" | "lead" | "task";
  id: number;
  title: string;
  detail: string | null;
  status: string | null;
  link: string | null;
  at: string;
}

export interface CustomerDetail extends Customer {
  timeline: TimelineItem[];
  leads: Lead[];
}

export type OrderStatus = "requested" | "contacted" | "confirmed" | "declined" | "cancelled";

export interface Order {
  id: number;
  reference: string;
  kind: "tour" | "stay" | "transfer" | "experience" | "enquiry" | "art" | "rental";
  status: OrderStatus;
  itemSlug: string | null;
  itemTitle: string | null;
  startDate: string | null;
  endDate: string | null;
  adults: number;
  children: number;
  fullName: string;
  email: string;
  phone: string | null;
  country: string | null;
  message: string | null;
  details: Record<string, unknown>;
  locale: string | null;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
  needsAttention: boolean;
  assignedTo: number | null;
  assignee: Person | null;
  quotedAmount: number | null;
  paidAmount: number | null;
  currency: string | null;
}

export interface CatalogStatus {
  available: boolean;
  source: string;
}

export interface Product {
  slug: string;
  title: string;
  type: string | null;
  region: string | null;
  durationDays: number | null;
  priceFrom: string | null;
  priceFromAmount: number | null;
  seasons: string[];
  image: string | null;
  url: string | null;
  departures: number;
  seatsLeft: number | null;
  bookings: number;
}

/** A tour request and the dates the customer chose (there are no fixed departures). */
export interface RequestedDate {
  reference: string;
  tourSlug: string | null;
  tourTitle: string | null;
  start: string | null;
  end: string | null;
  travellers: number;
  status: string;
  createdAt: string;
}

export interface Point {
  day: string;
  value: number;
}

export interface Stat {
  key: string;
  value: number;
  previous: number | null;
}

export interface ActivityItem {
  id: number;
  action: string;
  summary: string;
  actor: Person | null;
  createdAt: string;
}

export interface Overview {
  rangeFrom: string;
  rangeTo: string;
  stats: Stat[];
  salesSeries: Point[] | null;
  ordersSeries: Point[] | null;
  recentCustomers: { id: number; name: string; email: string | null; source: string; createdAt: string }[] | null;
  recentOrders: Order[] | null;
  activity: ActivityItem[];
  team: { person: Person; actions: number }[] | null;
}

export interface Breakdown {
  label: string;
  value: number;
}

export interface Reports {
  rangeFrom: string;
  rangeTo: string;
  ordersByStatus: Breakdown[];
  ordersByKind: Breakdown[];
  ordersSeries: Point[];
  salesSeries: Point[] | null;
  salesTotal: number | null;
  quotedTotal: number | null;
  leadsByStage: Breakdown[];
  leadWinRate: number | null;
  pipelineValue: number | null;
  tasksCompleted: number;
  tasksCreated: number;
  supportByStatus: Breakdown[];
  topProducts: Breakdown[];
}

export type TaskStatus = "todo" | "in_progress" | "review" | "completed";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: Priority;
  dueAt: string | null;
  assigneeId: number | null;
  creatorId: number | null;
  assignee: Person | null;
  creator: Person | null;
  relatedType: string | null;
  relatedId: number | null;
  position: number;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  comments: number;
  overdue: boolean;
  canEdit: boolean;
}

export interface TaskComment {
  id: number;
  body: string;
  author: Person | null;
  createdAt: string;
}

export interface TaskDetail extends Task {
  commentList: TaskComment[];
}

export interface Channel {
  id: number;
  kind: "channel" | "group" | "direct";
  name: string;
  description: string | null;
  isPrivate: boolean;
  members: Person[];
  unread: number;
  lastMessageAt: string;
  lastMessage: string | null;
}

export interface TeamMessage {
  id: number;
  channelId: number;
  author: Person | null;
  body: string;
  parentId: number | null;
  createdAt: string;
  editedAt: string | null;
  deleted: boolean;
  replies: number;
}

export type SupportStatus = "new" | "open" | "waiting_customer" | "waiting_staff" | "resolved";

export interface Ticket {
  conversationId: number;
  customerName: string;
  customerEmail: string;
  tripReference: string | null;
  status: SupportStatus;
  priority: Priority;
  assignee: Person | null;
  assigneeId: number | null;
  labels: string[];
  escalated: boolean;
  aiEnabled: boolean;
  aiPending: boolean;
  unreadCount: number;
  lastMessage: { id: number; sender: string; body: string; authorName: string | null; createdAt: string } | null;
  lastMessageAt: string;
}

export interface SupportNote {
  id: number;
  body: string;
  author: Person | null;
  createdAt: string;
}

export interface Notification {
  id: number;
  kind: string;
  title: string;
  body: string | null;
  link: string | null;
  readAt: string | null;
  createdAt: string;
}

export interface Badges {
  orders: number;
  tripPlans: number;
  support: number;
  chat: number;
  tasks: number;
  notifications: number;
  partners: number;
}

export interface AuditEntry {
  id: number;
  action: string;
  summary: string;
  entityType: string | null;
  entityId: string | null;
  actor: Person | null;
  actorName: string | null;
  meta: Record<string, unknown>;
  ip: string | null;
  createdAt: string;
}

export interface AiStatus {
  enabled: boolean;
  provider: string;
  configured: boolean;
  model: string | null;
  message: string;
}

export interface AiAction {
  id: number;
  kind: string;
  summary: string;
  payload: Record<string, unknown>;
  status: "pending" | "done" | "cancelled" | "expired";
  createdAt: string;
}
