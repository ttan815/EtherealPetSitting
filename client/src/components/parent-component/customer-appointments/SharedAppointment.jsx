import CustomerAppointments from "./CustomerAppointments";

/** Shared customer appointment section.
 * @param {Object} props Appointment view initialization props.
 * @param {"customer"} [props.role="customer"] Dashboard role.
 * @returns {JSX.Element} The customer appointment section.
 */
export default function SharedAppointment({ role = "customer", ...props }) {
    return <CustomerAppointments role={role} {...props} />;
}