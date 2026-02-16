
import type {
    User,
    Vendor,
    PurchaserProfile,
    PurchaseOrder,
    Settings
} from "../types";
import {
    POStatus,
    UserRole
} from "../types";
import {
    users as initialUsers,
    vendors as initialVendors,
    purchaserProfiles as initialProfiles,
    mockSettings as initialSettings,
    purchaseOrders as initialPOs
} from "../mock/data";

// Keys
const KEYS = {
    USERS: 'poms:users',
    VENDORS: 'poms:vendors',
    BUYERS: 'poms:buyers',
    POS: 'poms:po:list',
    DRAFT_PREFIX: 'poms:po:draft:',
    SETTINGS: 'poms:settings',
    USER_SESSION: 'pom_user'
};

// --- Generic Helper ---
function get<T>(key: string, defaultVal: T): T {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultVal;
    } catch (e) {
        console.error(`Error parsing ${key}`, e);
        return defaultVal;
    }
}

function set<T>(key: string, val: T): void {
    try {
        localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
        console.error(`Error saving ${key}`, e);
    }
}

// --- Specific Repositories ---

export const UserRepository = {
    getAll: () => get<User[]>(KEYS.USERS, initialUsers),
    saveAll: (users: User[]) => set(KEYS.USERS, users),
    getCurrentUser: () => get<User | null>(KEYS.USER_SESSION, null),
};

export const VendorRepository = {
    getAll: () => get<Vendor[]>(KEYS.VENDORS, initialVendors),
    add: (vendor: Vendor) => {
        const list = VendorRepository.getAll();
        list.push(vendor);
        set(KEYS.VENDORS, list);
        return vendor;
    }
};

export const BuyerRepository = {
    getAll: () => get<PurchaserProfile[]>(KEYS.BUYERS, initialProfiles),
    add: (buyer: PurchaserProfile) => {
        const list = BuyerRepository.getAll();
        list.push(buyer);
        set(KEYS.BUYERS, list);
        return buyer;
    }
};

export const SettingsRepository = {
    get: () => get<Settings>(KEYS.SETTINGS, initialSettings),
    save: (settings: Settings) => set(KEYS.SETTINGS, settings)
};

export const PORepository = {
    getAll: () => get<PurchaseOrder[]>(KEYS.POS, initialPOs),

    getById: (id: string) => {
        const list = PORepository.getAll();
        return list.find(p => p.id === id);
    },

    save: (po: PurchaseOrder) => {
        const list = PORepository.getAll();
        const index = list.findIndex(p => p.id === po.id);
        if (index >= 0) {
            list[index] = po;
        } else {
            list.push(po);
        }
        set(KEYS.POS, list);
        // Clear draft if it became a real PO
        PORepository.deleteDraft(po.id);
    },

    // Drafts
    saveDraft: (po: Partial<PurchaseOrder>) => {
        if (!po.id) return;
        set(KEYS.DRAFT_PREFIX + po.id, po);
    },

    getDraft: (id: string) => {
        return get<Partial<PurchaseOrder> | null>(KEYS.DRAFT_PREFIX + id, null);
    },

    deleteDraft: (id: string) => {
        localStorage.removeItem(KEYS.DRAFT_PREFIX + id);
    },

    generatePoNumber: () => {
        const prefix = new Date().toISOString().replace(/-/g, '').slice(0, 8); // YYYYMMDD
        // Simple mock increment. In real app, check DB for last count today.
        const random = Math.floor(Math.random() * 999).toString().padStart(3, '0');
        return `PO-${prefix}-${random}`;
    }
};
