import SharedCustomerProfile from "../parent-component/customer-profile/SharedProfile";

/** Renders the customer's personal-information section.
 * @param {Object} props Props forwarded to the shared profile section.
 * @returns {JSX.Element} The customer profile section.
 */
export default function Profile(props) {
    return <SharedCustomerProfile role="customer" {...props} />;
}