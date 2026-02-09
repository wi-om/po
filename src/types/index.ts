
export const UserRole = {
  REQUESTER: 'REQUESTER',
  MANAGER: 'MANAGER',
  CEO: 'CEO',
  ADMIN: 'ADMIN',
} as const;

export const POStatus = {
  DRAFT: 'DRAFT',
  SUBMITTED: 'SUBMITTED',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  CLOSED: 'CLOSED',
} as const;

export const VendorType = {
  INSIDE_UAE: 'INSIDE_UAE',
  OUTSIDE_UAE: 'OUTSIDE_UAE',
} as const;

export const LineType = {
  SERVICE: 'SERVICE',
  GOODS: 'GOODS',
} as const;

export const NotificationType = {
  APPROVAL_REQUEST: 'APPROVAL_REQUEST',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  ESCALATION: 'ESCALATION',
  AUTO_CLOSED: 'AUTO_CLOSED',
} as const;

export const NotificationStatus = {
  PENDING: 'PENDING',
  SENT: 'SENT',
  FAILED: 'FAILED',
  READ: 'READ',
} as const;

// Type aliases for the const objects
export type UserRoleType = typeof UserRole[keyof typeof UserRole];
export type POStatusType = typeof POStatus[keyof typeof POStatus];
export type VendorTypeType = typeof VendorType[keyof typeof VendorType];
export type LineTypeType = typeof LineType[keyof typeof LineType];
export type NotificationTypeType = typeof NotificationType[keyof typeof NotificationType];
export type NotificationStatusType = typeof NotificationStatus[keyof typeof NotificationStatus];

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRoleType;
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
  vendor_type: VendorTypeType;
  trn?: string;
  exporter_code?: string;
}

export interface PurchaseOrderItem {
  id: string;
  item_no: number;
  description: string;
  remarks?: string;
  line_type: LineTypeType;
  uom: string;
  quantity: number;
  unit_price: number;
  vat_amount: number;
  line_total: number;
  
  // Service optional dates
  service_start_date?: string;
  service_end_date?: string;
  
  // Goods optional dates
  delivery_date?: string;
  shipment_date?: string;
  delivery_type?: string;
}

export interface PurchaseOrderTerms {
  payment_terms: string;
  general_terms: string;
  service_terms?: string;
  goods_terms?: string;
  product_specific_terms?: string;
  custom_terms?: string;
  revision_no: number;
}

export interface ApprovalRecord {
  id: string;
  po_id: string;
  approver_id: string;
  approver_role: UserRoleType;
  status: 'APPROVED' | 'REJECTED';
  timestamp: string;
  reason?: string;
  signature_url?: string;
}

export interface RejectionLog {
  id: string;
  po_id: string;
  approver_id: string;
  approver_role: UserRoleType;
  reason: string;
  timestamp: string;
}

export interface PurchaseOrder {
  id: string;
  po_number: string;
  requester_id: string;
  po_date: string;
  status: POStatusType;
  
  total_amount: number;
  subtotal: number;
  vat_total: number;
  currency: string;
  
  vendor_id: string;
  vendor_snapshot?: Vendor; // Snapshot of vendor at time of PO
  purchaser_profile_id: string;
  purchaser_snapshot?: PurchaserProfile; // Snapshot of purchaser at time of PO
  
  quote_date?: string;
  quote_ref?: string;
  
  items: PurchaseOrderItem[];
  terms: PurchaseOrderTerms;
  
  created_at: string;
  updated_at: string;
  submitted_at?: string;
  approved_at?: string;
  closed_at?: string;
  
  current_approver_role?: UserRoleType; // If pending approval
  
  approvals: ApprovalRecord[];
  rejections: RejectionLog[];
}

export interface Notification {
  id: string;
  recipient_id: string;
  type: NotificationTypeType;
  title: string;
  message: string;
  status: NotificationStatusType;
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
