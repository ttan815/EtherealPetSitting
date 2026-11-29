import SharedDashboard from "../../owner-dashboard/main/Dashboard";

/**
 * Renders the employee dashboard by reusing the owner dashboard.
 *
 * Owner-specific sections are automatically hidden through
 * the employee role prop.
 *
 * @param {Function} onNavigate Navigates to an employee dashboard section.
 * @returns {JSX.Element} The employee dashboard.
 */
export default function Dashboard({ onNavigate }) {
    return (
        <SharedDashboard
            role="employee"
            onNavigate={onNavigate}
        />
    );
}
