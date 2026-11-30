import SharedAppointment from "../parent-component/appointments/SharedAppointment";

/** Renders the owner appointments section through the shared role-aware component.
 * @param {Object} props Props forwarded to the shared appointments section.
 * @returns {JSX.Element} The owner appointments section.
 */
export default function Appointment(props) {
    return <SharedAppointment role="owner" {...props} />;
}