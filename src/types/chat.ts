/** Chat and admin shapes, mirroring backend/app/schemas.py. */

/** `assistant` is the AI chat assistant, answering for the company. */
export type MessageSender = "customer" | "admin" | "assistant" | "system";

/** A tour card the assistant attached to its reply. */
export interface TourAttachment {
  slug: string;
  title: string;
  region: string;
  durationDays: number;
  priceFrom: string;
  /** Localized tour page path. */
  url: string;
  image: string;
}

export interface ChatMessage {
  id: number;
  sender: MessageSender;
  /** Staff member's name on admin replies. */
  authorName: string | null;
  body: string;
  attachment: TourAttachment | null;
  /** ISO timestamp (UTC). */
  createdAt: string;
}

/** The visitor's own conversation. */
export interface CustomerConversation {
  id: number;
  customerName: string;
  tripReference: string | null;
  unreadCount: number;
  /** The AI assistant is writing a reply. */
  assistantTyping: boolean;
  messages: ChatMessage[];
}

export interface AdminConversationSummary {
  id: number;
  customerName: string;
  customerEmail: string;
  tripPlanId: number | null;
  tripReference: string | null;
  lastMessageAt: string;
  lastMessage: ChatMessage | null;
  unreadCount: number;
  /** The AI assistant replies in this conversation. */
  aiEnabled: boolean;
  aiPending: boolean;
}

export interface AdminConversation extends AdminConversationSummary {
  messages: ChatMessage[];
}

export type TripPlanStatus = "new" | "contacted" | "quoted" | "booked" | "closed";

export interface TripPlanSummary {
  id: number;
  reference: string;
  status: TripPlanStatus;
  fullName: string;
  email: string;
  country: string | null;
  startDate: string | null;
  days: number;
  adults: number;
  children: number;
  budget: string;
  createdAt: string;
  conversationId: number | null;
  unreadCount: number;
}

export interface TripPlanDetail extends TripPlanSummary {
  phone: string | null;
  message: string | null;
  endDate: string | null;
  interests: string[];
  destinations: string[];
  activityLevel: string;
  accommodationStyle: string;
  tourType: string | null;
  adminNotes: string | null;
  updatedAt: string;
}

export interface AdminUser {
  id: number;
  email: string;
  name: string;
}

export interface AdminSummary {
  newTripPlans: number;
  unreadConversations: number;
  newBookingRequests: number;
  newPartnerApplications: number;
}

export type BookingStatus = "requested" | "contacted" | "confirmed" | "declined" | "cancelled";

/** A traveller's booking request, as staff see it (backend BookingRequestOut). */
export interface AdminBookingRequest {
  id: number;
  reference: string;
  kind: "tour" | "stay" | "transfer" | "experience" | "enquiry" | "art" | "rental";
  status: BookingStatus;
  itemSlug: string | null;
  itemTitle: string | null;
  departureId: string | null;
  partnerSlug: string | null;
  startDate: string | null;
  endDate: string | null;
  adults: number;
  children: number;
  details: Record<string, string>;
  fullName: string;
  email: string;
  phone: string | null;
  country: string | null;
  message: string | null;
  locale: string | null;
  currency: string | null;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

export type PartnerApplicationStatus = "new" | "reviewing" | "approved" | "declined";

export interface AdminPartnerApplication {
  id: number;
  reference: string;
  status: PartnerApplicationStatus;
  businessName: string;
  category: string;
  region: string;
  contactName: string;
  email: string;
  phone: string | null;
  website: string | null;
  languages: string[];
  description: string;
  credentials: string | null;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}
