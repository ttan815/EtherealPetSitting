// Holds the admin Reviews page data and the Approve / Reject actions (DT-373).
import { useCallback, useState } from "react";
import {
    approveReview,
    getApprovedReviews,
    getAverageRating,
    getPendingReviews,
    getRejectedReviews,
    rejectReview,
} from "../services/reviews/review-service";

/**
 * Keeps the admin review lists, rating and tab counts in sync after Approve or Reject.
 * @returns {Object} Reviews by status, rating, tab counts, popup state, toast and action handlers.
 */
export default function useAdminReviews() {
    const [pending, setPending] = useState(getPendingReviews);
    const [approved, setApproved] = useState(() => getApprovedReviews());
    const [rejected, setRejected] = useState(getRejectedReviews);
    const [rating, setRating] = useState(getAverageRating);
    const [rejectingReviewId, setRejectingReviewId] = useState(null);
    const [toastMessage, setToastMessage] = useState(null);

    const closeToast = useCallback(() => setToastMessage(null), []);

    function refreshLists() {
        setPending(getPendingReviews());
        setApproved(getApprovedReviews());
        setRejected(getRejectedReviews());
    }

    // BACKEND: approveReview should also tell the API so the review shows on the website.
    function handleApprove(id) {
        const review = approveReview(id);
        if (!review) return;
        setRating((current) => ({
            average: (current.average * current.count + review.rating) / (current.count + 1),
            count: current.count + 1,
        }));
        refreshLists();
        setToastMessage("Review approved");
    }

    // BACKEND: rejectReview should also send the reason to the customer.
    function handleReject(id, reason) {
        if (!rejectReview(id, reason)) return;
        refreshLists();
        setRejectingReviewId(null);
        setToastMessage("Review rejected");
    }

    return {
        pending,
        approved,
        rejected,
        rating,
        counts: { pending: pending.length, approved: rating.count, rejected: rejected.length },
        rejectingReviewId,
        openReject: setRejectingReviewId,
        closeReject: () => setRejectingReviewId(null),
        handleApprove,
        handleReject,
        toastMessage,
        closeToast,
    };
}