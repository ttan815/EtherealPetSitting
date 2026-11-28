import { useState } from "react";
import RecentlyApprovedList from "./RecentlyApprovedList";
import AverageRatingCard from "./AverageRatingCard";
import ReviewList from "./ReviewList";
import { getApprovedReviews, getPendingReviews, getReviews } from "../../../services/reviews/review-service";
import { REVIEW_STATUS } from "../../../constants/reviews/reviews";
import "../../../styles/employee-dashboard/Review.css";

export default function Review() {
    const [approved, setApproved] = useState(() => getApprovedReviews());
    const [pendingReviews] = useState(() => getPendingReviews());
    // TODO (DT-373): update these lists after Approve / Reject
    const [approvedReviews] = useState(() => getReviews(REVIEW_STATUS.APPROVED));
    const [rejectedReviews] = useState(() => getReviews(REVIEW_STATUS.REJECTED));
    const [activeTab, setActiveTab] = useState(REVIEW_STATUS.PENDING);

    const reviewsByStatus = {
        [REVIEW_STATUS.PENDING]: pendingReviews,
        [REVIEW_STATUS.APPROVED]: approvedReviews,
        [REVIEW_STATUS.REJECTED]: rejectedReviews,
    };

    return (
        <div>
            {/* TODO: header goes here */}
            <div className="admin-reviews-body">
                {/* TODO (DT-373): pass updated rating numbers so this card refreshes after each action */}
                <AverageRatingCard pendingCount={pendingReviews.length} />
                <div className="admin-reviews-main">
                    {/* TODO (DT-373): pass renderActions for the Approve / Reject buttons */}
                    <ReviewList
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                        reviewsByStatus={reviewsByStatus}
                    />
                    {activeTab === REVIEW_STATUS.PENDING && <RecentlyApprovedList reviews={approved} />}
                </div>
            </div>
        </div>
    );
}
