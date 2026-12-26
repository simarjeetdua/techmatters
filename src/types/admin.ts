import type { MESSAGE_STATUSES } from "@/lib/catalog";

/** What the owner sees. Never sent to anyone else. */
export interface OwnerMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: (typeof MESSAGE_STATUSES)[number];
  emailDelivered: boolean;
  createdAt: Date;
}

export interface ApprovedAdmin {
  email: string;
  since: Date;
}

export interface ProjectListing {
  slug: string;
  title: string;
  priceInr?: number;
  published: boolean;
  featured: boolean;
}

export interface OwnerSummary {
  toCheck: number;
  awaitingPayment: number;
  sold: number;
  /** Total of orders whose payment the owner confirmed. */
  receivedInr: number;
  newMessages: number;
  published: number;
  projects: number;
}
