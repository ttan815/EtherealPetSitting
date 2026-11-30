import CustomerPets from "./CustomerPets";

/** Shared customer pet-management section.
 * @param {Object} props Props forwarded to pet management.
 * @param {"customer"} [props.role="customer"] Dashboard role.
 * @returns {JSX.Element} The customer pet-management section.
 */
export default function SharedPets({ role = "customer", ...props }) {
    return <CustomerPets role={role} {...props} />;
}