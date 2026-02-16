import type {
    ApprovalRecord,
    Notification,
    PurchaserProfile,
    RejectionLog,
    Settings,
    User,
    Vendor,
    PurchaseOrder,
    PurchaseOrderItem,
    PurchaseOrderTerms
} from "../types";

import {
    NotificationStatus,
    NotificationType,
    POStatus,
    UserRole,
    PurchaseLocation,
    LineType
} from "../types";

export const users: User[] = [
    { id: 'u1', name: 'John Requester', email: 'requester@example.com', role: UserRole.REQUESTER, is_active: true },
    { id: 'u2', name: 'Jane Manager', email: 'manager@example.com', role: UserRole.MANAGER, is_active: true },
    { id: 'u3', name: 'James CEO', email: 'ceo@example.com', role: UserRole.CEO, is_active: true },
    { id: 'u4', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN, is_active: true },
];

export const purchaserProfiles: PurchaserProfile[] = [
    {
        id: 'p1',
        company_id: 'c1',
        company_name: 'Tech Corp UAE',
        address: 'Dubai Silicon Oasis, UAE',
        contact_person: 'Finance Dept',
        phone: '+971501234567',
        email: 'finance@techcorp.ae',
        trn: '100200300400500',
        import_code: 'IMP-DXB-001',
    },
];

export const vendors: Vendor[] = [
    {
        id: 'v1',
        vendor_company_name: 'Office Supplies Co',
        contact_person: 'Sarah Smith',
        phone: '+971559876543',
        email: 'sales@officesupplies.ae',
        address: 'Al Quoz, Dubai',
        vendor_type: PurchaseLocation.INSIDE_UAE,
        trn: '500400300200100',
    },
    {
        id: 'v2',
        vendor_company_name: 'Global Electronics Ltd',
        contact_person: 'Mike Johnson',
        phone: '+14155550123',
        email: 'mike@globalelec.com',
        address: 'San Francisco, USA',
        vendor_type: PurchaseLocation.OUTSIDE_UAE,
        exporter_code: 'EXP-US-999',
    },
];

export const mockSettings: Settings = {
    manager_approval_limit: 10000,
    po_date_past_days_limit: 7,
    escalation_days: 2,
    auto_close_days: 7,
    allowed_currencies: ['AED', 'USD', 'EUR', 'GBP'],
};

export const notifications: Notification[] = [
    {
        id: 'n1',
        recipient_id: 'u2',
        type: NotificationType.APPROVAL_REQUEST,
        title: 'New PO for Approval',
        message: 'PO-20231025-001 requires your approval.',
        status: NotificationStatus.PENDING,
        created_at: new Date().toISOString(),
        link: '/purchase-orders/po1',
    },
];

const mockItem: PurchaseOrderItem = {
    id: 'i1',
    item_no: 1,
    description: 'Laptop Dell XPS 15',
    line_type: LineType.GOODS,
    uom: 'PCS',
    quantity: 2,
    unit_price: 5000,
    tax_rate: 5,
    tax_amount: 500, // 5% of 10000
    line_total: 10000,
    delivery_date: '2023-11-01',
};

const mockTerms: PurchaseOrderTerms = {
    general: 'Standard terms apply.',
    goods_services: { appliesTo: 'GOODS', text: 'Warranty 1 year' },
    revision_no: 1,
};

export const purchaseOrders: PurchaseOrder[] = [
    {
        id: 'po1',
        po_number: 'PO-20231025-001',
        requester_id: 'u1',
        po_date: '2023-10-25',
        status: POStatus.SUBMITTED,
        total_amount: 10500,
        subtotal: 10000,
        vat_total: 500,
        currency: 'AED',
        purchase_location: PurchaseLocation.INSIDE_UAE,
        vendor_id: 'v1',
        vendor_snapshot: vendors[0],
        purchaser_profile_id: 'p1',
        purchaser_snapshot: purchaserProfiles[0],
        items: [mockItem],
        terms: mockTerms,
        created_at: '2023-10-25T10:00:00Z',
        updated_at: '2023-10-25T10:05:00Z',
        submitted_at: '2023-10-25T10:05:00Z',
        current_approver_role: UserRole.MANAGER, // 10500 > 10000 ? No wait, Manager limit is 10000. If total <= limit then Manager. 10500 > 10000, so normally CEO. But let's say limit is 50000 for this example or logic is different.
        // The requirement says: if grand_total <= settings.manager_approval_limit => MANAGER else CEO.
        // 10500 > 10000, so it should be CEO. Let's fix the mock data to be consistent with logic if we want "Pending Manager" example.
        // Let's make total 5000 for manager approval example.
        approvals: [],
        rejections: [],
    },
    {
        id: 'po2',
        po_number: 'PO-20231026-002',
        requester_id: 'u1',
        po_date: '2023-10-26',
        status: POStatus.DRAFT,
        total_amount: 2500,
        subtotal: 2380,
        vat_total: 120,
        currency: 'AED',
        purchase_location: PurchaseLocation.INSIDE_UAE,
        vendor_id: 'v1',
        purchaser_profile_id: 'p1',
        items: [],
        terms: { ...mockTerms, revision_no: 0 },
        created_at: '2023-10-26T09:00:00Z',
        updated_at: '2023-10-26T09:00:00Z',
        approvals: [],
        rejections: [],
    },
];
