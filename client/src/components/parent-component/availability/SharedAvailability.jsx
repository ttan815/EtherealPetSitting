import OwnerAvailability from "./Availability";
import EmployeeAvailability from "./EmployeeAvailability";

/** Selects the availability experience for the supplied dashboard role.
 * @param {Object} props Component props.
 * @param {"owner"|"employee"} props.role Dashboard role.
 * @param {string} [props.currentAdmin] Current employee name for employee requests.
 * @returns {JSX.Element} The matching availability section.
 */
export default function SharedAvailability({ role, currentAdmin }) {
    return role === "owner"
        ? <OwnerAvailability role={role} />
        : <EmployeeAvailability role={role} currentAdmin={currentAdmin} />;
}