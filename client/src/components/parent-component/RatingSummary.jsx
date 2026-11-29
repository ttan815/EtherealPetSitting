// Renders the average rating card shared by the Owner and Admin Reviews pages.
import StarRating from "./StarRating";
import { REVIEW_STAR_LEVELS } from "../../constants/reviews/reviews";
import "../../styles/parent-component/RatingSummary.css";

/**
 * Renders the average rating, its stars, the review count and a bar for each star level.
 * @param {number} average Average star rating, e.g. 4.8.
 * @param {number} count Total number of reviews the average is based on.
 * @param {Object<number, number>} distribution Review count for each star level, keyed 5 to 1.
 * @param {import("react").ReactNode} children Extra rows shown under the bars (e.g. pending count).
 * @returns {JSX.Element} The rating summary card.
 */
export default function RatingSummary({ average, count, distribution, children }) {
    return (
        <section className="rating-summary" aria-labelledby="rating-summary-title">
            <h2 id="rating-summary-title" className="rating-summary-title">Average rating</h2>

            <div className="rating-summary-score">
                <p className="rating-summary-average">{average.toFixed(1)}</p>
                <div>
                    <StarRating rating={Math.round(average)} className="rating-summary-stars" />
                    <p className="rating-summary-count">From {count} {count === 1 ? "review" : "reviews"}</p>
                </div>
            </div>

            <ul className="rating-summary-bars">
                {REVIEW_STAR_LEVELS.map((stars) => {
                    const levelCount = distribution[stars] ?? 0;
                    return (
                        <li key={stars} className="rating-summary-bar-row">
                            <span className="rating-summary-bar-label">{stars} ★</span>
                            <span
                                className="rating-summary-track"
                                role="img"
                                aria-label={`${levelCount} reviews with ${stars} stars`}
                            >
                                <span
                                    className="rating-summary-fill"
                                    style={{ width: count === 0 ? "0%" : `${(levelCount / count) * 100}%` }}
                                />
                            </span>
                            <span className="rating-summary-bar-count">{levelCount}</span>
                        </li>
                    );
                })}
            </ul>

            {children}
        </section>
    );
}
