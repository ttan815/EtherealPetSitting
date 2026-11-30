import SharedRevenue from "../parent-component/revenue/Revenue";

/** Renders the owner revenue section.
 * @param {Object} props Props forwarded to the shared revenue section.
 * @returns {JSX.Element} The owner revenue section.
 */
export default function Revenue(props) {
    return <SharedRevenue role="owner" {...props} />;
}