import AdditionalTask from "./AdditionalTask";

/** Shared customer additional-tasks section.
 * @param {Object} props Props forwarded to the tasks section.
 * @param {"customer"} [props.role="customer"] Dashboard role.
 * @returns {JSX.Element} The additional-tasks section.
 */
export default function SharedTasks({ role = "customer", ...props }) {
    return <AdditionalTask role={role} {...props} />;
}