import SharedAvailability from "../parent-component/availability/SharedAvailability";

/** Renders the owner availability section.
 * @param {Object} props Props forwarded to the shared availability section.
 * @returns {JSX.Element} The owner availability section.
 */
export default function Availability(props) {
    return <SharedAvailability role="owner" {...props} />;
}