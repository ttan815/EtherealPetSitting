// admin calendar page, swapped in by the employee dashboard (no route of its own)
import SharedCalender from "../../owner-dashboard/calender/Calender";

/**
 * Renders the admin calendar by reusing the owner calendar with owner only details hidden.
 * @returns {JSX.Element} The admin calendar page.
 */
export default function Calender() {
    // default sitter stays "all" to match the figma; pass defaultSitterId="me" to start on "You"
    return <SharedCalender role="admin" defaultSitterId="all" />;
}
