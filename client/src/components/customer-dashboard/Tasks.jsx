import SharedCustomerTasks from "../parent-component/customer-tasks/SharedTasks";

/** Renders the customer's additional-task section.
 * @param {Object} props Props forwarded to the shared tasks section.
 * @returns {JSX.Element} The additional-tasks section.
 */
export default function Tasks(props) {
    return <SharedCustomerTasks role="customer" {...props} />;
}