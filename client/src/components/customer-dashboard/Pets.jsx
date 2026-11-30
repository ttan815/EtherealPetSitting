import SharedCustomerPets from "../parent-component/customer-pets/SharedPets";

/** Renders the customer's pet-management section.
 * @param {Object} props Props forwarded to the shared pet-management section.
 * @returns {JSX.Element} The customer pet-management section.
 */
export default function Pets(props) {
    return <SharedCustomerPets role="customer" {...props} />;
}