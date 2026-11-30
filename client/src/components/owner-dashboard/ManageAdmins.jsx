import SharedManageAdmins from "../parent-component/manage-admins/ManageAdmins";

/** Renders owner admin management.
 * @param {Object} props Props forwarded to the shared admin-management section.
 * @returns {JSX.Element} The owner admin-management section.
 */
export default function ManageAdmins(props) {
    return <SharedManageAdmins role="owner" {...props} />;
}