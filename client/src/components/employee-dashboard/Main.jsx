import SharedMain from "../parent-component/main/SharedMain";

/** Renders the employee dashboard overview.
 * @param {Object} props Dashboard props, including the section navigation callback.
 * @param {Function} props.onNavigate Navigates to another employee dashboard section.
 * @returns {JSX.Element} The employee dashboard overview.
 */
export default function Main({ onNavigate }) {
    return <SharedMain role="employee" onNavigate={onNavigate} />;
}