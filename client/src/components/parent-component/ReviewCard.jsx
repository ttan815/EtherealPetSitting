import StarRating from "./StarRating";
import StatusPill from "./StatusPill";
import Avatar from "./Avatar";
import "../../styles/parent-component/ReviewCard.css";

/**
 * Renders one customer review: stars, status pill, text, reviewer and an optional reason box.
 * @param {Object} review Review with rating, text, customerName and an optional reason.
 * @param {{label: string, icon: string, variant: string}} status Props for the status pill.
 * @param {string} meta Line under the reviewer name, e.g. "Biscuit · Dog Walking · Visit on Sep 26".
 * @param {JSX.Element} actions Optional buttons shown at the right of the reviewer row.
 * @returns {JSX.Element} The review card.
 */
export default function ReviewCard({ review, status, meta, actions }) {
    return (
        <article className="review-item">
            <div className="review-item-top">
                <StarRating rating={review.rating} className="review-item-stars" />
                {status && <StatusPill {...status} />}
            </div>

            <p className="review-item-text">{review.text}</p>

            <div className="review-item-bottom">
                <div className="review-item-reviewer">
                    <Avatar name={review.customerName} />
                    <div className="review-item-who">
                        <p className="review-item-name">{review.customerName}</p>
                        {meta && <p className="review-item-meta">{meta}</p>}
                    </div>
                </div>
                {actions && <div className="review-item-actions">{actions}</div>}
            </div>

            {review.reason && (
                <div className="review-item-reason">
                    <p className="review-item-reason-title">Reason sent to {review.customerName}</p>
                    <p className="review-item-reason-text">“{review.reason}”</p>
                </div>
            )}
        </article>
    );
}
