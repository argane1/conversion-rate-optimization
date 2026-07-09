/**
 * Shared Type Definitions for Customer Pain Radar
 */

export interface CustomerInteraction {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderId: string;
  text: string;
  source: "review" | "support_ticket" | "email" | "social_comment";
  date: string;
  rating?: number;
  productName: string;
  status: "unread" | "analyzed" | "escalated" | "resolved";
  anonymized: boolean;
  
  // AI insights
  sentimentScore: number;
  category: "Product Quality" | "Shipping & Delivery" | "Refunds & Billing" | "Customer Service" | "Sizing & Fit" | "Other";
  emotion: "Angry" | "Frustrated" | "Disappointed" | "Neutral" | "Satisfied";
  painPoints: string[];
  actionPlan: string;
  revenueRiskUsd: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  category: "AUTHENTICATION" | "GDPR_COMPLIANCE" | "SECURITY" | "API_INTEGRATION";
  status: "SUCCESS" | "FAILED" | "WARNING";
  details: string;
  ipAddress: string;
}

export interface EncryptionMeta {
  ciphertext: string;
  salt: string;
  iv: string;
  tag: string;
}
