/** @type {number} Milliseconds in one day for review date calculations. */
export const REVIEW_DAY_MS = 24 * 60 * 60 * 1000;
/** @type {number} Maximum number of characters allowed in a review. */
export const WRITE_REVIEW_MAX_LENGTH = 400;
/** @type {number[]} Star levels shown in a rating breakdown, highest first. */
export const REVIEW_STAR_LEVELS = [5, 4, 3, 2, 1];
/** @type {string} Reminder on the admin Reviews page that a reason can be sent when rejecting. */
export const REJECT_REVIEW_HINT = "When you reject a review, you can send the customer a short reason.";
/** @type {{PENDING: string, APPROVED: string, REJECTED: string}} Review moderation statuses. */
export const REVIEW_STATUS = { PENDING: "pending", APPROVED: "approved", REJECTED: "rejected" };
/** @type {{id: string, label: string}[]} Status tabs on the admin Reviews page, in display order. */
export const REVIEW_TABS = [
    { id: REVIEW_STATUS.PENDING, label: "Pending" },
    { id: REVIEW_STATUS.APPROVED, label: "Approved" },
    { id: REVIEW_STATUS.REJECTED, label: "Rejected" },
];
/** @type {Object<string, string>} Status pill text for each review status. */
export const REVIEW_STATUS_LABELS = {
    [REVIEW_STATUS.PENDING]: "Waiting for approval",
    [REVIEW_STATUS.APPROVED]: "Approved",
    [REVIEW_STATUS.REJECTED]: "Rejected",
};
