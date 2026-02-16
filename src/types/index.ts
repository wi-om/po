
export const UserRole = {
  REQUESTER: 'REQUESTER',
  MANAGER: 'MANAGER',
  CEO: 'CEO',
  ADMIN: 'ADMIN',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const POStatus = {
  DRAFT: 'DRAFT',
  SUBMITTED: 'SUBMITTED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CLOSED: 'CLOSED',
} as const;
export type POStatus = (typeof POStatus)[keyof typeof POStatus];

export const PurchaseLocation = {
  INSIDE_UAE: 'INSIDE_UAE',
  OUTSIDE_UAE: 'OUTSIDE_UAE',
} as const;
export type PurchaseLocation = (typeof PurchaseLocation)[keyof typeof PurchaseLocation];

export const LineType = {
  SERVICE: 'SERVICE',
  GOODS: 'GOODS',
  MANUFACTURING: 'MANUFACTURING',
} as const;
export type LineType = (typeof LineType)[keyof typeof LineType];

export const NotificationType = {
  APPROVAL_REQUEST: 'APPROVAL_REQUEST',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  ESCALATION: 'ESCALATION',
  AUTO_CLOSED: 'AUTO_CLOSED',
} as const;
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

export const NotificationStatus = {
  PENDING: 'PENDING',
  SENT: 'SENT',
  FAILED: 'FAILED',
  READ: 'READ',
} as const;
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  avatar_url?: string;
  manager_id?: string;
}

export interface Company {
  id: string;
  name: string;
  address: string;
  company_profile_id?: string;
}

export interface PurchaserProfile {
  id: string;
  company_id: string;
  company_name: string;
  address: string;
  contact_person: string;
  phone: string;
  email: string;
  trn?: string;
  import_code?: string;
}

export interface Vendor {
  id: string;
  vendor_company_name: string;
  contact_person: string;
  phone: string;
  whatsapp?: string;
  email: string;
  address: string;
  vendor_type: PurchaseLocation;
  trn?: string;
  exporter_code?: string;
}

export interface PurchaseOrderItem {
  id: string;
  item_no: number;

  // Universal
  item_name?: string; // Optional SKU/Name lookup
  description: string; // Required. Main description or first line.
  description_lines?: string[]; // For Manufacturing mostly, but usable elsewhere

  line_type: LineType;
  uom: string;
  quantity: number;
  unit_price: number;
  tax_rate: number; // Percentage, e.g. 5 for 5%
  tax_amount: number;
  line_total: number;

  // Lead time
  lead_time_value?: number;
  lead_time_unit?: 'days' | 'weeks' | 'months';

  remarks?: string;

  // Legacy/Optional extra fields
  service_start_date?: string;
  service_end_date?: string;
  delivery_date?: string;
  shipment_date?: string;
  delivery_type?: string;
}

export interface POHeader {
  id: string;
  po_number: string;
  po_date: string;
  quote_date?: string;
  quote_ref?: string;
  currency: string;
  purchase_location: PurchaseLocation;
  purchase_country?: string;
  status: POStatus;
}

// Terms are now optional blocks
export interface PurchaseOrderTerms {
  general?: string;
  goods_services?: {
    appliesTo: 'GOODS' | 'SERVICE' | 'BOTH';
    text?: string;
  };
  specific_product?: string;
  custom?: string;
  delivery_terms?: string;
  payment_terms?: string;
  revision_no: number;
}

export interface ApprovalRecord {
  id: string;
  po_id: string;
  approver_id: string;
  approver_role: UserRole;
  status: 'APPROVED' | 'REJECTED';
  timestamp: string;
  reason?: string;
  signature_url?: string;
}

export interface RejectionLog {
  id: string;
  po_id: string;
  approver_id: string;
  approver_role: UserRole;
  reason: string;
  timestamp: string;
}

export interface PurchaseOrder extends POHeader {
  requester_id: string;

  total_amount: number;
  subtotal: number;
  vat_total: number;

  vendor_id: string;
  vendor_snapshot?: Vendor;
  purchaser_profile_id: string;
  purchaser_snapshot?: PurchaserProfile;

  items: PurchaseOrderItem[];
  terms: PurchaseOrderTerms;

  created_at: string;
  updated_at: string;
  submitted_at?: string;
  approved_at?: string;
  closed_at?: string;

  current_approver_role?: UserRole;

  approvals: ApprovalRecord[];
  rejections: RejectionLog[];
}

export interface Notification {
  id: string;
  recipient_id: string;
  type: NotificationType;
  title: string;
  message: string;
  status: NotificationStatus;
  created_at: string;
  link?: string;
}

export interface Settings {
  manager_approval_limit: number;
  po_date_past_days_limit: number;
  escalation_days: number;
  auto_close_days: number;
  google_drive_folder_id?: string;
  allowed_currencies: string[];
}
