import Dashboard from "./Dashboard";

/** Shared role-aware dashboard overview.
 * @param {Object} props Props forwarded to the dashboard overview.
 * @param {"owner"|"employee"} [props.role="owner"] Dashboard role.
 * @returns {JSX.Element} The dashboard overview for the specified role.
 */
export default function SharedMain({ role = "owner", ...props }) {
    return <Dashboard role={role} {...props} />;
}