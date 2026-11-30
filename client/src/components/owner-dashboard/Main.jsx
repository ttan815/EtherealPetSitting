import SharedMain from "../parent-component/main/SharedMain";

/** Renders the owner dashboard overview.
 * @param {Object} props Dashboard props, including the section navigation callback.
 * @param {Function} props.onNavigate Navigates to another owner dashboard section.
 * @returns {JSX.Element} The owner dashboard overview.
 */
export default function Main({ onNavigate }) {
    return <SharedMain role="owner" onNavigate={onNavigate} />;
}