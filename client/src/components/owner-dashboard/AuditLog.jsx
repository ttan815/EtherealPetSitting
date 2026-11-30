import SharedAuditLog from "../parent-component/audit-log/AuditLog";

/** Renders the owner audit log section.
 * @param {Object} props Props forwarded to the shared audit log section.
 * @returns {JSX.Element} The owner audit log section.
 */
export default function AuditLog(props) {
    return <SharedAuditLog role="owner" {...props} />;
}