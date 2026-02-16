
# Purchase Order Management System (POMS) - Task Flow & Credentials

This guide outlines the core workflows you can test in the POMS application using the provided mock credentials.

## 🔑 Mock Credentials
Use these accounts to test different roles and permissions. The password for all accounts is `password` (mock).

| Role | Email | Permissions |
| :--- | :--- | :--- |
| **Requester** | `requester@example.com` | Create Draft POs, Submit POs, View Own POs. |
| **Manager** | `manager@example.com` | Approve POs ≤ 10,000 AED. View Pending Approvals. |
| **CEO** | `ceo@example.com` | Approve POs > 10,000 AED. View Pending Approvals. |
| **Admin** | `admin@example.com` | Manage Users, Vendors, Companies, Settings. |

---

## 🚀 Task Flows

### 1. Create & Submit a Purchase Order (Role: Requester)
1.  **Login** as `requester@example.com`.
2.  Click **"Create New PO"** on the Dashboard.
3.  **Step 1 (Header):** Fill in PO Date (defaults to today).
4.  **Step 2 (Purchaser):** Select "Tech Corp UAE". Choose Currency (AED).
5.  **Step 3 (Vendor):** Select a Vendor (e.g., "Office Supplies Co").
6.  **Step 4 (Items):**
    *   Add an Item (e.g., "Laptop").
    *   Set Quantity: `2`, Unit Price: `4000`.
    *   *Note: Total is 8,000 AED (Manager Approval) vs 12,000 AED (CEO Approval).*
7.  **Step 5 (Terms):** Review default terms.
8.  **Step 6 (Review):** Click **"Submit PO"**.
9.  **Result:** PO Status changes to `SUBMITTED`.

### 2. Approve a Purchase Order (Role: Manager/CEO)
1.  **Login** as `manager@example.com` (if Total ≤ 10k) or `ceo@example.com` (if Total > 10k).
2.  Go to **"Pending Approvals"** from the Sidebar.
3.  Locate the PO submitted in the previous step.
4.  **Option A (Quick Action):** Click the **Green Checkmark** to approve instantly.
5.  **Option B (Detailed Review):**
    *   Click the **Eye Icon** to view details.
    *   Review Items and Totals.
    *   Click **"Approve"** button.
    *   Sign in the modal (mock signature) and confirm.
6.  **Result:** PO Status changes to `APPROVED`.

### 3. Reject a Purchase Order
1.  Follow the steps above to view a Pending PO.
2.  Click **"Reject"** (Red X button).
3.  Enter a **Rejection Reason** (e.g., "Price too high").
4.  **Result:** PO Status changes to `REJECTED`. The Requester can now see this status and reason.

### 4. Admin Management (Role: Admin)
1.  **Login** as `admin@example.com`.
2.  Access the **Admin** section in the Sidebar.
3.  **Users:** View/Edit user roles and statuses.
4.  **Vendors:** Add new vendors or edit existing ones.
5.  **Settings:**
    *   Change `Manager Approval Limit` (e.g., increase to 20,000).
    *   Add new `Allowed Currencies`.
    *   Save settings (persisted to localStorage).

---

## 🛠️ Tech Stack & Features
*   **Frontend:** React 19, Vite, TypeScript
*   **Styling:** TailwindCSS 4
*   **State:** React Context API + LocalStorage persistence
*   **Routing:** React Router DOM
*   **Icons:** Lucide React
