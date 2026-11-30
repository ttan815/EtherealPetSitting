// Admin Reviews page inside the employee dashboard (DT-370).
import RecentlyApprovedList from "./RecentlyApprovedList";
import ReasonPopup from "../../popup/ReasonPopup";
import Toast from "../../popup/Toast";
import rejectIcon from "../../../assets/owner-dashboard/reject-review-icon.svg";
import useAdminReviews from "../../../hooks/useAdminReviews";
<<<<<<< HEAD
import AverageRatingCard from "./AverageRatingCard";
import ReviewList from "./ReviewList";
import { REVIEW_STATUS } from "../../../constants/reviews/reviews";
import PageHeader from "../../parent-component/PageHeader";
import "../../../styles/employee-dashboard/Review.css";

export default function Review() {
    const reviews = useAdminReviews();
    const [activeTab, setActiveTab] = useState(REVIEW_STATUS.PENDING);

    const reviewsByStatus = {
        [REVIEW_STATUS.PENDING]: reviews.pending,
        [REVIEW_STATUS.APPROVED]: reviews.approved,
        [REVIEW_STATUS.REJECTED]: reviews.rejected,
    };

    return (
        <div>
            {/* TODO: header goes here */}
            <PageHeader
                title="Reviews"
                subtitle="New review wait here until they're approved. Only approved reviews show on the website."
            />
            <div className="admin-reviews-body">
                <AverageRatingCard pendingCount={reviews.pending.length} />
                <div className="admin-reviews-main">
                    <ReviewList
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        reviewsByStatus={reviewsByStatus}
                        renderActions={(review) => (
                            <>
                                <button
                                    type="button"
                                    className="pending-review-reject"
                                    aria-label={`Reject ${review.customerName}'s review`}
                                    onClick={() => reviews.openReject(review.id)}
                                >
                                    Reject
                                </button>
                                <button
                                    type="button"
                                    className="pending-review-approve"
                                    aria-label={`Approve ${review.customerName}'s review`}
                                    onClick={() => reviews.handleApprove(review.id)}
                                >
                                    Approve
                                </button>
                            </>
                        )}
                    />
                    {activeTab === REVIEW_STATUS.PENDING && <RecentlyApprovedList reviews={reviews.approved} />}
                </div>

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
=======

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
>>>>>>> admin-reviews/DT-373-approve-reject
        </div>
    );
}
