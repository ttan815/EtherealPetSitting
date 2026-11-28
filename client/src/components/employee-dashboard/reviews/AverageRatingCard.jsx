// Renders the average rating card on the admin Reviews page (DT-371).
import RatingSummary from "../../parent-component/RatingSummary";
import { getAverageRating, getReviewStats } from "../../../services/reviews/review-service";
import { REJECT_REVIEW_HINT } from "../../../constants/reviews/reviews";
import clockIcon from "../../../assets/icons/clock.svg";
import infoIcon from "../../../assets/icons/info-medium.svg";
import "../../../styles/employee-dashboard/AverageRatingCard.css";

/**
 * Renders the shared rating summary plus the admin-only pending count and reject hint.
 * @param {number} pendingCount Number of reviews waiting for approval.
 * @returns {JSX.Element} The average rating card.
 */
export default function AverageRatingCard({ pendingCount }) {
    const { average, count } = getAverageRating();
    const distribution = getReviewStats();

    return (
        <RatingSummary average={average} count={count} distribution={distribution}>
            <p className="average-rating-pending">
                <img src={clockIcon} alt="" />
                {pendingCount} {pendingCount === 1 ? "review" : "reviews"} waiting for approval
            </p>
            <p className="average-rating-hint">
                <img src={infoIcon} alt="" />
                {REJECT_REVIEW_HINT}
            </p>
        </RatingSummary>
    );
}
