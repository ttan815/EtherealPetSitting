import Calender from "./Calender";

/** Shared role-aware calendar section.
 * @param {Object} props Calendar props forwarded to the calendar component.
 * @param {"owner"|"employee"} [props.role="owner"] Viewer role.
 * @returns {JSX.Element} The calendar section.
 */
export default function SharedCalender({ role = "owner", ...props }) {
    return <Calender role={role} {...props} />;
}