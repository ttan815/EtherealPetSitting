// Renders the status tabs and review cards on the admin Reviews page (DT-372).
import FilterChips from "../../parent-component/FilterChips";
import ReviewCard from "../../parent-component/ReviewCard";
import { REVIEW_STATUS, REVIEW_STATUS_LABELS, REVIEW_TABS } from "../../../constants/reviews/reviews";
import clockIcon from "../../../assets/icons/clock-small.svg";
import checkIcon from "../../../assets/icons/check-small.svg";
import "../../../styles/employee-dashboard/ReviewList.css";

// Status pill and date wording for each tab
const STATUS_DETAILS = {
    [REVIEW_STATUS.PENDING]: { icon: clockIcon, variant: "neutral", dateKey: "visitDate", datePrefix: "Visit on" },
    [REVIEW_STATUS.APPROVED]: { icon: checkIcon, variant: "positive", dateKey: "approvedAt", datePrefix: "Approved" },
    [REVIEW_STATUS.REJECTED]: { icon: clockIcon, variant: "neutral", dateKey: "rejectedAt", datePrefix: "Rejected" },
};

// "Sep 26"
function formatShortDate(date) {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// "Biscuit · Dog Walking · Visit on Sep 26"
function buildMeta(review, details) {
    const date = review[details.dateKey];
    return [review.petName, review.service, date && `${details.datePrefix} ${formatShortDate(date)}`]
        .filter(Boolean)
        .join(" · ");
}

/**
 * Renders the Pending / Approved / Rejected tabs with counts and the cards for the active tab.
 * @param {string} activeTab Selected REVIEW_STATUS value.
 * @param {function(string): void} onTabChange Called with the new status when a tab is clicked.
 * @param {Object<string, Object[]>} reviewsByStatus Review lists keyed by REVIEW_STATUS value.
 * @param {function(Object): JSX.Element} renderActions Optional buttons for a pending review card.
 * @returns {JSX.Element} The review tabs and list.
 */
export default function ReviewList({ activeTab, onTabChange, reviewsByStatus, renderActions }) {
    const counts = Object.fromEntries(REVIEW_TABS.map((tab) => [tab.id, reviewsByStatus[tab.id].length]));
    const reviews = reviewsByStatus[activeTab];
    const details = STATUS_DETAILS[activeTab];
    const status = { label: REVIEW_STATUS_LABELS[activeTab], icon: details.icon, variant: details.variant };

    return (
        <section className="review-list-section">
            <FilterChips
                tabs={REVIEW_TABS}
                activeTab={activeTab}
                counts={counts}
                onChange={onTabChange}
                label="Filter reviews by status"
            />

            {reviews.length === 0 ? (
                <p className="review-list-empty">No {activeTab} reviews.</p>
            ) : (
                <ul className="review-list" role="tabpanel">
                    {reviews.map((review) => (
                        <li key={review.id}>
                            <ReviewCard
                                review={review}
                                status={status}
                                meta={buildMeta(review, details)}
                                actions={activeTab === REVIEW_STATUS.PENDING ? renderActions?.(review) : null}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
