import SharedReview from "../parent-component/reviews/SharedReview";

/** Renders owner reviews through the shared role-aware section.
 * @param {Object} props Props forwarded to the shared reviews section.
 * @returns {JSX.Element} The owner reviews section.
 */
export default function Review(props) {
    return <SharedReview role="owner" {...props} />;
}