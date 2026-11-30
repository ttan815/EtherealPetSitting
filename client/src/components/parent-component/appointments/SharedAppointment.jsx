import Appointments from "./Appointments";

/** Shared role-aware appointments section.
 * @param {Object} props Component props forwarded to the appointments section.
 * @param {"owner"|"employee"} [props.role="owner"] Viewer role.
 * @returns {JSX.Element} The appointments section for the specified role.
 */
export default function SharedAppointment({ role = "owner", ...props }) {
    return <Appointments role={role} {...props} />;
}