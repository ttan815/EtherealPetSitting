import SharedAppointment from "../parent-component/appointments/SharedAppointment";

/** Renders the employee appointments section.
 * @param {Object} props Props forwarded to the shared appointments section.
 * @returns {JSX.Element} The employee appointments section.
 */
export default function Appointment(props) {
    return <SharedAppointment role="employee" {...props} />;
}