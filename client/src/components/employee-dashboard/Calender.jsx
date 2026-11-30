import SharedCalender from "../parent-component/calender/SharedCalender";

/** Renders the employee calendar section.
 * @param {Object} props Props forwarded to the shared calendar section.
 * @returns {JSX.Element} The employee calendar section.
 */
export default function Calender(props) {
    return <SharedCalender role="employee" defaultSitterId="all" {...props} />;
}