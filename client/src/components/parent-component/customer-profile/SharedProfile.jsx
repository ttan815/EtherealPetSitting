import CustomerProfile from "./CustomerProfile";

/** Shared customer personal-information section.
 * @param {Object} props Props forwarded to profile management.
 * @param {"customer"} [props.role="customer"] Dashboard role.
 * @returns {JSX.Element} The customer profile section.
 */
export default function SharedProfile({ role = "customer", ...props }) {
    return <CustomerProfile role={role} {...props} />;
}