
export enum UserRole {
  REQUESTER = 'REQUESTER',
  MANAGER = 'MANAGER',
  CEO = 'CEO',
  ADMIN = 'ADMIN',
}

export enum POStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CLOSED = 'CLOSED',
}

export enum VendorType {
  INSIDE_UAE = 'INSIDE_UAE',
  OUTSIDE_UAE = 'OUTSIDE_UAE',
}

export enum LineType {
  SERVICE = 'SERVICE',
  GOODS = 'GOODS',
}

export enum NotificationType {
  APPROVAL_REQUEST = 'APPROVAL_REQUEST',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  ESCALATION = 'ESCALATION',
  AUTO_CLOSED = 'AUTO_CLOSED',
}

export enum NotificationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
  READ = 'READ',
}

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
  vendor_type: VendorType;
  trn?: string;
  exporter_code?: string;
}

export interface PurchaseOrderItem {
  id: string;
  item_no: number;
  description: string;
  remarks?: string;
  line_type: LineType;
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

export interface PurchaseOrder {
  id: string;
  po_number: string;
  requester_id: string;
  po_date: string;
  status: POStatus;
  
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
  
  current_approver_role?: UserRole; // If pending approval
  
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
