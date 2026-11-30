import SharedCalender from "../parent-component/calender/SharedCalender";

/** Renders the owner calendar section.
 * @param {Object} props Props forwarded to the shared calendar section.
 * @returns {JSX.Element} The owner calendar section.
 */
export default function Calender(props) {
    return <SharedCalender role="owner" {...props} />;
}