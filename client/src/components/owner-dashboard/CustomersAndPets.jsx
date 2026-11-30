import SharedCustomersAndPets from "../parent-component/customers-and-pets/CustomersAndPets";

/** Renders the owner customers and pets section.
 * @param {Object} props Props forwarded to the shared section.
 * @returns {JSX.Element} The owner customers and pets section.
 */
export default function CustomersAndPets(props) {
    return <SharedCustomersAndPets role="owner" {...props} />;
}