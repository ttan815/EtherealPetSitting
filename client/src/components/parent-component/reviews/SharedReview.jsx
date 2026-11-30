import ReviewSection from "./Review";

/** Shared review section entry point for dashboard roles.
 * @param {Object} props Component props.
 * @param {"owner"|"employee"} props.role Dashboard role.
 * @returns {JSX.Element} The review section.
 */
export default function SharedReview({ role }) {
    return role === "owner" ? <ReviewSection role={role} /> : <ReviewSection role={role} />;
}