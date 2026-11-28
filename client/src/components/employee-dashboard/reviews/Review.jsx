import { useState } from "react";
import RecentlyApprovedList from "./RecentlyApprovedList";
import AverageRatingCard from "./AverageRatingCard";
import { getApprovedReviews, getPendingReviews } from "../../../services/reviews/review-service";
import "../../../styles/employee-dashboard/Review.css";

/**
 * Renders the admin Reviews page inside the employee dashboard.
 * @returns {JSX.Element} The reviews page.
 */
export default function Review() {
    const [approved, setApproved] = useState(() => getApprovedReviews());
    const [pendingReviews] = useState(() => getPendingReviews());

    return (
        <div>
            {/* TODO: header goes here */}
            <div className="admin-reviews-body">
                <AverageRatingCard pendingCount={pendingReviews.length} />
                <div className="admin-reviews-main">
                    {/* TODO: tabs and review list go here */}
                    <RecentlyApprovedList reviews={approved} />
                </div>
            </div>
        </div>
    );
}