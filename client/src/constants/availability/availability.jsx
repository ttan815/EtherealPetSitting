/**
 * Filter chips shown in the owner availability section.
 * @type {Array<{id: string, label: string}>}
 */
export const AVAILABILITY_CHIPS = [
    { key: "requests", label: "Requests", status: "pending", showCount: true },
    { key: "awaiting", label: "Awaiting admin", status: "awaiting_admin", showCount: true },
    { key: "approved", label: "Approved", status: "approved", showCount: false },
    { key: "disapproved", label: "Disapproved", status: "disapproved", showCount: false },
    { key: "all", label: "All", status: null, showCount: false },
];

/**
 * Default filters for the owner availability table.
 * @type {{search: string, admin: string, service: string}}
 */
export const DEFAULT_OWNER_AVAILABILITY_FILTERS = { search: "", admin: "all", service: "all" };

/**
 * Labels for availability status values.
 * @type {Object<string, string>}
 */
export const AVAILABILITY_STATUS_LABELS = {
    pending: "Request",
    awaiting_admin: "Awaiting admin",
    approved: "Approved",
    disapproved: "Disapproved",
};

/**
 * Empty values for the owner availability editor.
 * @type {Object}
 */
export const AVAILABILITY_EMPTY_FORM = {
    admin: "",
    service: "",
    date: "",
    start: "",
    end: "",
    price: "",
    booking: "open",
    customerId: "",
    petId: "",
};

/**
 * Shared icon sizing and stroke settings for availability controls.
 * @type {Object}
 */
export const AVAILABILITY_ICON_PROPS = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
};

/**
 * Filter chips shown on the admin My Availability page. Chips with showCount show "(N)".
 * Pending = the admin's own requests waiting on the owner; From owner = slots the owner offered the admin.
 * @type {Array<{key: string, label: string, status: string|null, showCount: boolean}>}
 */
export const ADMIN_AVAILABILITY_CHIPS = [
    { key: "all", label: "All", status: null, showCount: false },
    { key: "pending", label: "Pending", status: "pending", showCount: true },
    { key: "from-owner", label: "From owner", status: "awaiting_admin", showCount: true },
    { key: "approved", label: AVAILABILITY_STATUS_LABELS.approved, status: "approved", showCount: false },
    { key: "disapproved", label: AVAILABILITY_STATUS_LABELS.disapproved, status: "disapproved", showCount: false },
];

/**
 * Status pill text on the admin My Availability page, where the owner's wording is flipped
 * (the admin's own request is "Pending approval"; an owner-offered slot "Needs your approval").
 * @type {Object<string, string>}
 */
export const ADMIN_AVAILABILITY_STATUS_LABELS = {
    pending: "Pending approval",
    awaiting_admin: "Needs your approval",
    approved: AVAILABILITY_STATUS_LABELS.approved,
    disapproved: AVAILABILITY_STATUS_LABELS.disapproved,
};
