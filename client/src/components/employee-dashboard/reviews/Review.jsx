// Admin Reviews page inside the employee dashboard (DT-370).
import RecentlyApprovedList from "./RecentlyApprovedList";
import ReasonPopup from "../../popup/ReasonPopup";
import Toast from "../../popup/Toast";
import rejectIcon from "../../../assets/owner-dashboard/reject-review-icon.svg";
import useAdminReviews from "../../../hooks/useAdminReviews";

/**
 * Renders the admin Reviews page.
 * @returns {JSX.Element} The reviews page.
 */
export default function Review() {
    const reviews = useAdminReviews();

    return (
        <div>
            {/* DT-371: <RatingSummary rating={reviews.rating} pendingCount={reviews.counts.pending} /> */}
            {/* DT-372: <ReviewList pending={reviews.pending} approved={reviews.approved} rejected={reviews.rejected}
                         counts={reviews.counts} onApprove={reviews.handleApprove} onReject={reviews.openReject} /> */}

            <RecentlyApprovedList reviews={reviews.approved} />

            {reviews.rejectingReviewId && (
                <ReasonPopup
                    icon={rejectIcon}
                    title="Reject this review?"
                    description="It won’t appear on the website. The customer will receive your reason below."
                    fieldLabel="Reason sent to the customer"
                    placeholder="e.g. Your review included a phone number, so we couldn’t post it."
                    confirmLabel="Reject review"
                    onCancel={reviews.closeReject}
                    onConfirm={(reason) => reviews.handleReject(reviews.rejectingReviewId, reason)}
                />
            )}

            {reviews.toastMessage && <Toast message={reviews.toastMessage} onClose={reviews.closeToast} />}
        </div>
    );
}