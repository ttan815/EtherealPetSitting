import SharedCustomersAndPets from "../parent-component/customers-and-pets/CustomersAndPets";

/** Renders the employee customers and pets section.
 * @param {Object} props Props forwarded to the shared section.
 * @returns {JSX.Element} The employee customers and pets section.
 */
export default function CustomersAndPets(props) {
    return <SharedCustomersAndPets role="employee" {...props} />;
}