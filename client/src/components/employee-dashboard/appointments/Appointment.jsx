// admin appointments page, swapped in by the employee dashboard (no route of its own)
import SharedAppointments from "../../owner-dashboard/appointments/Appointments";

/**
 * Renders the admin appointments page by reusing the owner page: status tabs with counts, search,
 * sitter and service filters, table, row actions and New Appointment, with owner only data hidden.
 * @param {Function} onRequestCountChange Called with the number of booking requests so the sidebar badge stays in sync.
 * @returns {JSX.Element} The admin appointments page.
 */
export default function Appointment({ onRequestCountChange }) {
    return <SharedAppointments role="admin" onRequestCountChange={onRequestCountChange} />;
}
