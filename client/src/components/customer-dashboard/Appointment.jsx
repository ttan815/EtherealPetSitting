import SharedCustomerAppointments from "../parent-component/customer-appointments/SharedAppointment";

/** Renders the customer's appointments section.
 * @param {Object} props Initial view and appointment selection props.
 * @returns {JSX.Element} The customer appointments section.
 */
export default function Appointment(props) {
    return <SharedCustomerAppointments role="customer" {...props} />;
}